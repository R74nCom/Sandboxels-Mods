// Sandboxels Multiplayer v3 (prototype)
// - Rooms: "Play Online" claims the room's fixed PeerJS ID (host) or joins it (guest).
// - Host-authoritative simulation, host migration when the host leaves.
// - Live brush cursors for every player.
// - Chat + slash commands, owner/admin/user roles, kick/ban/mute.
// - Accounts: an ECDSA keypair stored in your browser. Joining a room proves you own the
//   account by signing a challenge, so nobody can fake your name. No server needed.
//   Back up your account with Export; losing it (and the backup) loses the account.

(function () {
  const PEER_SRC = "https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js";
  const FONT_HREF = "https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;700&display=swap";
  const ID_PREFIX = "sbx-mp-v3-";
  const SYNC_MS = 150, KEYFRAME_MS = 5000, CURSOR_MS = 100, AUTH_TIMEOUT = 8000;
  const FONT = '"Pixelify Sans", "Press Start 2P", monospace';

  // ---------- state ----------
  let peer = null, role = null, conns = [], timers = [];
  let last = new Map(), mirror = new Map(), synced = false;
  let busy = false, wantOnline = false, currentRoom = "public";
  let rd = null;                       // room data (owner, admins, bans, registry...)
  let account = null;                  // {name, uid, pub, priv}
  let me = { id: "", name: "", role: "user" };
  let players = [], chatHist = [];
  let cursors = new Map(), cursorsDirty = false;
  const myCursor = { x: -1, y: -1, sent: "" };

  const store = {
    get(k, d) { try { const v = localStorage.getItem("sbxmp_" + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("sbxmp_" + k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem("sbxmp_" + k); } catch (e) {} },
  };

  const enc = new TextEncoder();
  const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  const unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
  const key = (x, y) => x * 4096 + y;
  const unkey = (k) => [k >> 12, k & 4095];
  const cleanRoom = (r) => (r || "public").toLowerCase().replace(/[^a-z0-9_-]/g, "-").slice(0, 32) || "public";
  const cleanName = (n) => String(n || "").replace(/[^A-Za-z0-9_]/g, "").slice(0, 16);
  const RANK = { user: 1, admin: 2, owner: 3 };

  // ============================================================
  // Accounts (signed identity, no server)
  // ============================================================
  async function uidFromPub(pub) {
    const d = await crypto.subtle.digest("SHA-256", enc.encode(pub.x + "|" + pub.y));
    return hex(d).slice(0, 16);
  }

  function loadAccount() {
    try {
      const a = JSON.parse(store.get("account", "null"));
      if (a && a.name && a.uid && a.pub && a.priv) return a;
    } catch (e) {}
    return null;
  }

  async function createAccount(name) {
    const kp = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
    const pj = await crypto.subtle.exportKey("jwk", kp.publicKey);
    const priv = await crypto.subtle.exportKey("jwk", kp.privateKey);
    const pub = { kty: pj.kty, crv: pj.crv, x: pj.x, y: pj.y };
    account = { name, pub, priv, uid: await uidFromPub(pub) };
    store.set("account", JSON.stringify(account));
  }

  async function signText(text) {
    const k = await crypto.subtle.importKey("jwk", account.priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    return hex(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, enc.encode(text)));
  }

  async function verifySig(pub, sigHex, text) {
    try {
      const k = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: pub.x, y: pub.y, ext: true },
        { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
      return await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, k, unhex(sigHex), enc.encode(text));
    } catch (e) { return false; }
  }

  async function importAccount(json) {
    const a = JSON.parse(json);
    if (!a || !/^[A-Za-z0-9_]{3,16}$/.test(a.name || "") || !a.pub || !a.priv) throw new Error("Bad backup");
    if ((await uidFromPub(a.pub)) !== a.uid) throw new Error("Backup is corrupted");
    const prev = account;
    account = a;
    try {
      const sig = await signText("test");
      if (!(await verifySig(a.pub, sig, "test"))) throw new Error("Keys do not match");
    } catch (e) { account = prev; throw e; }
    store.set("account", JSON.stringify(a));
  }

  // ============================================================
  // Room data (roles, bans, registry), replicated to every member
  // ============================================================
  const defaultRD = () => ({ owner: null, admins: [], bans: [], banNames: {}, muted: [], requireAccount: false, registry: {} });
  // The "public" room has no owner, no admins, no bans and no mutes. Nobody holds power there.
  const isPublic = () => currentRoom === "public";
  function stripAdmin(d) {
    d.owner = null; d.admins = []; d.bans = []; d.banNames = {}; d.muted = []; d.requireAccount = false;
    return d;
  }
  function loadRD(room) {
    let d;
    try { d = Object.assign(defaultRD(), JSON.parse(store.get("room_" + room, "null")) || {}); } catch (e) { d = defaultRD(); }
    return room === "public" ? stripAdmin(d) : d;
  }
  const saveRD = () => store.set("room_" + currentRoom, JSON.stringify(rd));
  const rankOf = (id) => (isPublic() ? 1 : rd && id === rd.owner ? 3 : rd && rd.admins.includes(id) ? 2 : 1);
  const roleName = (r) => (r >= 3 ? "owner" : r === 2 ? "admin" : "user");
  const myRank = () => (isPublic() ? 1 : role === "host" ? Math.max(rankOf(me.id), 2) : RANK[me.role] || 1);

  // ============================================================
  // UI (blocky pixel look; tweak the CSS below to taste)
  // ============================================================
  let dotEl, statusEl, mainBtn, playersEl, bodyEl, titleEl, acctEl, roomInput, autoBox, chatLog, chatInput, overlay;

  function el(tag, css, text) {
    const e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function btn(text, cls, fn) {
    const b = el("button", "", text);
    b.className = "sbxmp-btn " + (cls || "");
    b.onclick = fn;
    return b;
  }
  function field(placeholder, value, max) {
    const i = el("input");
    i.className = "sbxmp-in";
    i.placeholder = placeholder || "";
    i.value = value || "";
    if (max) i.maxLength = max;
    return i;
  }

  function setState(state, msg) {
    const c = { offline: "#ff4d4d", connecting: "#ffc233", online: "#4dff7a" }[state];
    dotEl.style.background = c;
    statusEl.textContent = msg;
    if (state === "offline") {
      mainBtn.textContent = "PLAY ONLINE";
      mainBtn.className = "sbxmp-btn go big pulse";
      playersEl.textContent = "";
      titleEl.textContent = "MULTIPLAYER";
    } else {
      mainBtn.textContent = state === "connecting" ? "CANCEL" : "LEAVE";
      mainBtn.className = "sbxmp-btn stop big";
    }
  }

  function addChat(name, text, kind) {
    if (!chatLog) return;
    const row = el("div", "margin:2px 0;word-break:break-word;");
    if (name) {
      const col = kind === "owner" ? "#ffd84a" : kind === "admin" ? "#6cf" : "#9f9";
      row.appendChild(el("span", "color:" + col + ";", name + ": "));
    }
    row.appendChild(el("span", kind === "sys" ? "color:#aaa;" : "", text));
    chatLog.appendChild(row);
    while (chatLog.childNodes.length > 100) chatLog.removeChild(chatLog.firstChild);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function updatePlayers(list) {
    players = list;
    const mine = list.find((p) => p.id === me.id);
    if (mine && role === "guest") me.role = mine.role;
    playersEl.textContent = "";
    titleEl.textContent = "MULTIPLAYER (" + list.length + ")";
    list.forEach((p) => {
      const row = el("div", "display:flex;align-items:center;gap:4px;padding:2px 0;flex-wrap:wrap;");
      const tag = p.host ? "HOST" : p.role === "owner" ? "OWNER" : p.role === "admin" ? "ADMIN" : "";
      const tagCol = p.role === "owner" ? "#ffd84a" : p.role === "admin" ? "#6cf" : "#ccc";
      if (tag) row.appendChild(el("span", "background:#000;color:" + tagCol + ";padding:0 4px;font-size:11px;", tag));
      row.appendChild(el("span", "flex:1;" + (p.muted ? "text-decoration:line-through;" : ""), p.name));
      const targetRank = RANK[p.role] || 1;
      if (myRank() >= 2 && p.id !== me.id && !p.host && targetRank < myRank()) {
        const small = (t, cmd, cls) => { const b = btn(t, "small " + (cls || ""), () => sendLine(cmd + " " + p.name)); row.appendChild(b); };
        small("KICK", "/kick");
        small(p.muted ? "UNMUTE" : "MUTE", p.muted ? "/unmute" : "/mute");
        if (!String(p.id).startsWith("g:") && !String(p.id).startsWith("host-")) small("BAN", "/ban", "stop");
        if (myRank() >= 3 && !String(p.id).startsWith("g:"))
          small(p.role === "admin" ? "DEMOTE" : "PROMOTE", p.role === "admin" ? "/demote" : "/promote");
      }
      playersEl.appendChild(row);
    });
  }

  function refreshAccountUI() {
    acctEl.textContent = "";
    if (account) {
      acctEl.appendChild(el("div", "", "Account: " + account.name));
      acctEl.appendChild(el("div", "font-size:11px;color:#aaa;", "ID " + account.uid));
      const r = el("div", "display:flex;gap:4px;margin-top:4px;");
      r.append(
        btn("EXPORT", "small", exportAccount),
        btn("IMPORT", "small", doImport),
        btn("DELETE", "small stop", () => {
          if (wantOnline) return flash("Leave the room first");
          if (confirm("Delete this account from this browser? Export a backup first!")) {
            account = null; store.del("account"); refreshAccountUI();
          }
        })
      );
      acctEl.appendChild(r);
    } else {
      acctEl.appendChild(el("div", "color:#aaa;font-size:12px;", "Not logged in. Create an account to keep your name and get verified."));
      const nameIn = field("Username (3-16: a-z 0-9 _)", "", 16);
      const gIn = field("Guest name (no account)", store.get("gname", ""), 16);
      gIn.onchange = () => store.set("gname", cleanName(gIn.value));
      const r = el("div", "display:flex;gap:4px;margin:4px 0;");
      r.append(
        btn("CREATE ACCOUNT", "small go", async () => {
          if (wantOnline) return flash("Leave the room first");
          const n = nameIn.value.trim();
          if (!/^[A-Za-z0-9_]{3,16}$/.test(n)) return flash("Username must be 3-16 letters, numbers or _");
          if (!window.crypto || !crypto.subtle) return flash("Accounts need a secure (https) page");
          try { await createAccount(n); refreshAccountUI(); flash("Account created. Press EXPORT to back it up!"); }
          catch (e) { flash("Could not create account: " + e.message); }
        }),
        btn("IMPORT", "small", doImport)
      );
      acctEl.append(nameIn, r, gIn);
    }
  }

  function flash(msg) { statusEl.textContent = msg; }

  function exportAccount() {
    const json = JSON.stringify(account);
    try { navigator.clipboard.writeText(json); flash("Backup copied. Keep it SECRET and safe."); }
    catch (e) { prompt("Copy your account backup (keep it secret):", json); }
  }

  async function doImport() {
    if (wantOnline) return flash("Leave the room first");
    const t = prompt("Paste your account backup:");
    if (!t) return;
    try { await importAccount(t); refreshAccountUI(); flash("Account imported: " + account.name); }
    catch (e) { flash("Import failed: " + e.message); }
  }

  function buildUI() {
    const link = document.createElement("link");
    link.rel = "stylesheet"; link.href = FONT_HREF;
    document.head.appendChild(link);

    const style = document.createElement("style");
    style.textContent =
      "@keyframes sbxmpPulse{0%,100%{filter:brightness(1)}50%{filter:brightness(1.35)}}" +
      "#sbxmp{position:fixed;left:8px;bottom:8px;z-index:99999;width:330px;max-height:88vh;display:flex;flex-direction:column;" +
      "background:#262626;color:#fff;font:600 13px/1.3 " + FONT + ";border:3px solid #000;" +
      "box-shadow:inset 0 0 0 2px #5a5a5a,5px 5px 0 rgba(0,0,0,.55);}" +
      "#sbxmp *{box-sizing:border-box;font-family:inherit;}" +
      "#sbxmp .head{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#3b3b3b;border-bottom:3px solid #000;cursor:pointer;font-size:15px;font-weight:700;letter-spacing:1px;}" +
      "#sbxmp .dot{width:12px;height:12px;border:2px solid #000;background:#ff4d4d;flex:none;}" +
      "#sbxmp .sbxmp-btn{background:#4a4a4a;color:#fff;border:2px solid #000;box-shadow:inset 2px 2px 0 #7a7a7a,inset -2px -2px 0 #2a2a2a;padding:5px 8px;cursor:pointer;font-weight:700;font-size:13px;}" +
      "#sbxmp .sbxmp-btn:hover{background:#5e5e5e;}" +
      "#sbxmp .sbxmp-btn:active{box-shadow:inset -2px -2px 0 #7a7a7a,inset 2px 2px 0 #2a2a2a;}" +
      "#sbxmp .sbxmp-btn.go{background:#2f9a3f;} #sbxmp .sbxmp-btn.go:hover{background:#3cb84f;}" +
      "#sbxmp .sbxmp-btn.stop{background:#a83232;} #sbxmp .sbxmp-btn.stop:hover{background:#c44;}" +
      "#sbxmp .sbxmp-btn.big{padding:10px;font-size:16px;letter-spacing:1px;}" +
      "#sbxmp .sbxmp-btn.small{padding:1px 5px;font-size:11px;}" +
      "#sbxmp .pulse{animation:sbxmpPulse 1.4s infinite;}" +
      "#sbxmp .sbxmp-in{width:100%;background:#111;color:#fff;border:2px solid #000;box-shadow:inset 2px 2px 0 #000,0 0 0 1px #5a5a5a;padding:5px;font-size:13px;font-weight:600;}" +
      "#sbxmp label{font-size:11px;color:#aaa;text-transform:uppercase;letter-spacing:1px;}" +
      "#sbxmp .box{background:#1a1a1a;border:2px solid #000;box-shadow:inset 0 0 0 1px #444;padding:6px;}";
    document.head.appendChild(style);

    const box = el("div");
    box.id = "sbxmp";
    // keep Sandboxels hotkeys and drawing from reacting to the panel
    ["keydown", "keyup", "keypress", "mousedown", "mouseup", "pointerdown", "touchstart", "wheel"].forEach((ev) =>
      box.addEventListener(ev, (e) => e.stopPropagation()));

    const head = el("div"); head.className = "head";
    dotEl = el("span"); dotEl.className = "dot";
    titleEl = el("span", "flex:1;", "MULTIPLAYER");
    const arrow = el("span", "", "v");
    head.append(dotEl, titleEl, arrow);
    head.onclick = () => {
      const hide = bodyEl.style.display !== "none";
      bodyEl.style.display = hide ? "none" : "flex";
      arrow.textContent = hide ? ">" : "v";
    };

    bodyEl = el("div", "display:flex;flex-direction:column;gap:6px;padding:8px;overflow:auto;");
    statusEl = el("div", "color:#ddd;min-height:16px;", "Not connected");

    acctEl = el("div"); acctEl.className = "box";

    const roomLabel = el("label", "", "Room (share this name with friends)");
    roomInput = field("public", store.get("room", "public"), 32);
    roomInput.onchange = () => store.set("room", cleanRoom(roomInput.value));

    mainBtn = btn("PLAY ONLINE", "go big pulse", () => {
      if (wantOnline) return leave();
      const room = cleanRoom(roomInput.value);
      roomInput.value = room; store.set("room", room);
      wantOnline = true;
      joinRoom(room);
    });

    const autoWrap = el("label", "display:flex;gap:6px;align-items:center;text-transform:none;letter-spacing:0;");
    autoBox = el("input"); autoBox.type = "checkbox";
    autoBox.checked = store.get("auto", "0") === "1";
    autoBox.onchange = () => store.set("auto", autoBox.checked ? "1" : "0");
    autoWrap.append(autoBox, document.createTextNode("Auto-join on startup"));

    playersEl = el("div"); playersEl.className = "box";
    playersEl.style.maxHeight = "110px"; playersEl.style.overflow = "auto";

    chatLog = el("div", "height:130px;overflow:auto;"); chatLog.className = "box";
    chatLog.style.height = "130px"; chatLog.style.overflow = "auto";
    chatInput = field("Type a message or /help", "", 200);
    chatInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && chatInput.value.trim()) { sendLine(chatInput.value); chatInput.value = ""; }
    });

    bodyEl.append(statusEl, acctEl, roomLabel, roomInput, mainBtn, autoWrap, playersEl, chatLog, chatInput);
    box.append(head, bodyEl);
    document.body.appendChild(box);

    overlay = el("canvas", "position:fixed;pointer-events:none;z-index:99990;display:none;");
    document.body.appendChild(overlay);

    refreshAccountUI();
    setState("offline", "Not connected");
    addChat("", "Welcome! Press PLAY ONLINE to join a room.", "sys");
    requestAnimationFrame(drawOverlay);
  }

  // ============================================================
  // Brushes: other players' cursors
  // ============================================================
  const gameCanvas = () => document.getElementById("game") || document.querySelector("canvas:not(#sbxmp canvas)");

  function hookPointer() {
    const c = gameCanvas();
    if (!c || c._sbxmpHooked) return;
    c._sbxmpHooked = true;
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      myCursor.x = Math.floor(((e.clientX - r.left) / r.width) * width);
      myCursor.y = Math.floor(((e.clientY - r.top) / r.height) * height);
    });
    c.addEventListener("pointerleave", () => { myCursor.x = -1; });
  }

  function elementColor(name) {
    try {
      let c = elements[name].color;
      if (Array.isArray(c)) c = c[0];
      if (typeof c === "string") return c;
    } catch (e) {}
    return null;
  }

  function hueOf(s) { let h = 0; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; }

  function cursorTick() {
    const s = typeof mouseSize === "number" ? mouseSize : 1;
    const e = typeof currentElement === "string" ? currentElement : "";
    const pkt = myCursor.x + "," + myCursor.y + "," + s + "," + e;
    if (role === "guest") {
      if (pkt !== myCursor.sent && me.id && conns[0] && conns[0].open) {
        conns[0].send({ t: "c", x: myCursor.x, y: myCursor.y, s, e });
        myCursor.sent = pkt;
      }
    } else if (role === "host") {
      if (pkt !== myCursor.sent) {
        cursors.set(me.id, { name: me.name, x: myCursor.x, y: myCursor.y, s, e });
        cursorsDirty = true;
        myCursor.sent = pkt;
      }
      if (cursorsDirty) {
        cursorsDirty = false;
        broadcast({ t: "cur", list: [...cursors].map(([id, c]) => [id, c.name, c.x, c.y, c.s, c.e]) });
      }
    }
  }

  function drawOverlay() {
    requestAnimationFrame(drawOverlay);
    const gc = gameCanvas();
    if (!gc || !role) { overlay.style.display = "none"; return; }
    const r = gc.getBoundingClientRect();
    overlay.style.display = "block";
    overlay.style.left = r.left + "px";
    overlay.style.top = r.top + "px";
    const w = Math.round(r.width), h = Math.round(r.height);
    if (overlay.width !== w || overlay.height !== h) { overlay.width = w; overlay.height = h; }
    const ctx = overlay.getContext("2d");
    ctx.clearRect(0, 0, w, h);
    const sc = r.width / width;
    ctx.font = "700 12px " + FONT;
    ctx.textBaseline = "alphabetic";
    for (const [id, c] of cursors) {
      if (id === me.id || c.x < 0 || c.y < 0) continue;
      const col = elementColor(c.e) || "hsl(" + hueOf(c.name) + ",90%,60%)";
      const half = Math.floor(c.s / 2);
      const x0 = (c.x - half) * sc, y0 = (c.y - half) * sc;
      const sz = Math.max(c.s * sc, 4);
      ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.strokeRect(x0, y0, sz, sz);
      ctx.lineWidth = 1.5; ctx.strokeStyle = col; ctx.strokeRect(x0, y0, sz, sz);
      const label = c.name + (c.e ? " [" + c.e + "]" : "");
      const tw = ctx.measureText(label).width;
      const ly = Math.max(y0 - 4, 14);
      ctx.fillStyle = "#000"; ctx.fillRect(x0 - 1, ly - 11, tw + 6, 14);
      ctx.fillStyle = "#fff"; ctx.fillText(label, x0 + 2, ly);
    }
  }

  // ============================================================
  // World helpers
  // ============================================================
  function setCell(x, y, name, temp) {
    if (!Number.isInteger(x) || !Number.isInteger(y)) return;
    if (!pixelMap[x] || y < 0 || y >= height) return;
    const p = pixelMap[x][y];
    if (name === null) { if (p) deletePixel(x, y); return; }
    if (typeof name !== "string" || !elements[name]) return;
    if (!Number.isFinite(temp)) temp = 20;
    if (p) {
      if (p.element === name) { p.temp = temp; return; }
      deletePixel(x, y);
    }
    createPixel(name, x, y);
    const np = pixelMap[x] && pixelMap[x][y];
    if (np) np.temp = temp;
  }

  function encode(cells) {
    const names = [], idx = {}, flat = [];
    for (const [x, y, name, temp] of cells) {
      let i = -1;
      if (name !== null) {
        if (idx[name] === undefined) { idx[name] = names.length; names.push(name); }
        i = idx[name];
      }
      flat.push(x, y, i, temp);
    }
    return { n: names, c: flat };
  }

  function decode(msg) {
    const cells = [];
    if (!msg || !Array.isArray(msg.c) || !Array.isArray(msg.n)) return cells;
    for (let i = 0; i + 3 < msg.c.length; i += 4) {
      const ni = msg.c[i + 2];
      cells.push([msg.c[i], msg.c[i + 1], ni < 0 ? null : msg.n[ni], msg.c[i + 3]]);
    }
    return cells;
  }

  function wipeWorld() { for (const p of [...currentPixels]) deletePixel(p.x, p.y); }

  // ============================================================
  // Connection flow
  // ============================================================
  function loadPeerJS(cb) {
    if (window.Peer) return cb();
    const s = document.createElement("script");
    s.src = PEER_SRC; s.onload = cb;
    s.onerror = () => fail("Could not load networking library");
    document.head.appendChild(s);
  }

  function joinRoom(room) {
    if (busy || role) return;
    busy = true; currentRoom = room;
    setState("connecting", "Connecting to room \u201C" + room + "\u201D...");
    loadPeerJS(() => tryHost(room, 0));
  }

  function tryHost(room, attempt) {
    if (!wantOnline) return;
    const p = new Peer(ID_PREFIX + room);
    peer = p;
    let opened = false;
    p.on("open", () => { opened = true; becomeHost(p); });
    p.on("error", (e) => {
      if (peer !== p) return;
      if (e.type === "unavailable-id" && !opened) { p.destroy(); peer = null; tryGuest(room, attempt); }
      else if (opened) console.warn("[multiplayer] host error", e.type);
      else fail("Connection error: " + e.type);
    });
  }

  function tryGuest(room, attempt) {
    if (!wantOnline) return;
    const p = new Peer();
    peer = p;
    let opened = false;
    const timeout = setTimeout(() => { if (!opened && peer === p) fail("Could not reach the host"); }, 12000);
    p.on("open", () => {
      const conn = p.connect(ID_PREFIX + room, { reliable: true });
      conn.on("open", () => { opened = true; clearTimeout(timeout); becomeGuest(conn); });
      conn.on("data", onGuestData);
      conn.on("close", () => {
        if (role !== "guest") return;
        cleanup();
        if (wantOnline) {
          setState("connecting", "Host left. Taking over...");
          setTimeout(() => joinRoom(currentRoom), 400 + Math.random() * 1200);
        } else setState("offline", "Not connected");
      });
    });
    p.on("error", (e) => {
      if (peer !== p) return;
      clearTimeout(timeout);
      if (e.type === "peer-unavailable" && !opened) {
        p.destroy(); peer = null;
        if (attempt < 3) setTimeout(() => tryHost(room, attempt + 1), 300 + Math.random() * 700);
        else fail("Could not find or create the room");
      } else if (!opened) fail("Connection error: " + e.type);
    });
  }

  function fail(msg) { wantOnline = false; cleanup(); setState("offline", msg); }
  function leave() { wantOnline = false; cleanup(); setState("offline", "Not connected"); }

  function cleanup() {
    const wasGuest = role === "guest";
    role = null; busy = false; synced = false;
    timers.forEach(clearInterval); timers = [];
    const cs = conns; conns = [];
    cs.forEach((c) => { clearTimeout(c.authTimer); try { c.close(); } catch (e) {} });
    if (peer) { try { peer.destroy(); } catch (e) {} peer = null; }
    if (wasGuest) paused = false;
    last = new Map(); mirror = new Map(); cursors = new Map(); cursorsDirty = false;
    me.id = ""; myCursor.sent = "";
  }

  // ============================================================
  // Host
  // ============================================================
  function hostState() {
    const m = new Map();
    for (const p of currentPixels) { if (!p.del) m.set(key(p.x, p.y), p.element + "|" + Math.round(p.temp)); }
    return m;
  }
  function broadcast(msg) { for (const c of conns) if (c.open && c.authed) c.send(msg); }

  function hostPlayers() {
    const list = [{ id: me.id, name: me.name, role: roleName(rankOf(me.id)), host: true, muted: rd.muted.includes(me.id) }];
    for (const c of conns) if (c.authed) list.push({ id: c.pid, name: c.playerName, role: roleName(rankOf(c.pid)), muted: rd.muted.includes(c.pid) });
    return list;
  }
  function broadcastPlayers() { const l = hostPlayers(); updatePlayers(l); broadcast({ t: "p", list: l }); }
  function broadcastRD() { broadcast({ t: "rd", data: rd }); }

  function hostDelta() {
    if (!conns.some((c) => c.authed)) return;
    const cur = hostState(), cells = [];
    for (const [k, v] of cur) {
      if (last.get(k) !== v) { const [x, y] = unkey(k); const [n, t] = v.split("|"); cells.push([x, y, n, +t]); }
    }
    for (const k of last.keys()) if (!cur.has(k)) { const [x, y] = unkey(k); cells.push([x, y, null, 0]); }
    last = cur;
    if (cells.length) broadcast({ t: "d", ...encode(cells) });
  }

  function hostKeyframe(target) {
    const cur = hostState(), cells = [];
    for (const [k, v] of cur) { const [x, y] = unkey(k); const [n, t] = v.split("|"); cells.push([x, y, n, +t]); }
    last = cur;
    const msg = { t: "f", w: width, h: height, ...encode(cells) };
    if (target) target.send(msg); else broadcast(msg);
  }

  function becomeHost(p) {
    rd = loadRD(currentRoom);
    // identity of the host machine
    let nameOk = true;
    if (account) {
      const low = account.name.toLowerCase();
      nameOk = !Object.entries(rd.registry).some(([id, n]) => id !== account.uid && n.toLowerCase() === low);
    }
    if (account && nameOk) {
      me.id = account.uid; me.name = account.name;
      rd.registry[account.uid] = account.name;
      if (!rd.owner && !isPublic()) rd.owner = account.uid;
    } else {
      me.id = "host-" + Math.random().toString(36).slice(2, 8);
      me.name = "~" + (account ? account.name : cleanName(store.get("gname", "")) || "Host");
    }
    saveRD();
    role = "host"; busy = false;
    setState("online", "Hosting \u201C" + currentRoom + "\u201D as " + me.name);
    addChat("", "You are hosting room " + currentRoom + ". Type /help for commands.", "sys");
    if (isPublic()) addChat("", "The public room has no admins. Use a private room name for moderation.", "sys");
    updatePlayers(hostPlayers());
    timers.push(setInterval(hostDelta, SYNC_MS));
    timers.push(setInterval(() => hostKeyframe(), KEYFRAME_MS));
    timers.push(setInterval(cursorTick, CURSOR_MS));

    p.on("connection", (conn) => {
      conn.on("open", () => {
        conn.authed = false;
        conn.nonce = hex(crypto.getRandomValues(new Uint8Array(16)));
        conns.push(conn);
        conn.send({ t: "challenge", nonce: conn.nonce, room: currentRoom });
        conn.authTimer = setTimeout(() => { if (!conn.authed) { try { conn.close(); } catch (e) {} } }, AUTH_TIMEOUT);
      });
      conn.on("data", (msg) => hostOnData(conn, msg));
      conn.on("close", () => {
        clearTimeout(conn.authTimer);
        conns = conns.filter((c) => c !== conn);
        if (conn.authed && role === "host") {
          cursors.delete(conn.pid); cursorsDirty = true;
          sysAll(conn.playerName + " left");
          broadcastPlayers();
        }
      });
    });
  }

  function rejectConn(conn, reason) {
    try { conn.send({ t: "rejected", reason }); } catch (e) {}
    setTimeout(() => { try { conn.close(); } catch (e) {} }, 150);
  }
  function kickConn(conn, reason) {
    try { conn.send({ t: "kicked", reason }); } catch (e) {}
    setTimeout(() => { try { conn.close(); } catch (e) {} }, 150);
  }

  async function handleAuth(conn, msg) {
    if (conn.authed || conn.authing || role !== "host") return;
    conn.authing = true;
    let id, name;
    if (msg.guest) {
      if (rd.requireAccount) return rejectConn(conn, "This room requires an account.");
      id = "g:" + conn.peer;
      const base = "~" + (cleanName(msg.name) || "Guest");
      name = base;
      let n = 2;
      while (hostPlayers().some((p) => p.name === name)) name = base + n++;
    } else {
      const pub = msg.pub, nm = String(msg.name || "");
      if (!/^[A-Za-z0-9_]{3,16}$/.test(nm) || !pub || pub.kty !== "EC" || pub.crv !== "P-256" ||
          typeof pub.x !== "string" || typeof pub.y !== "string" || pub.x.length > 100 || pub.y.length > 100 ||
          typeof msg.sig !== "string") return rejectConn(conn, "Invalid account data.");
      if (!(await verifySig(pub, msg.sig, conn.nonce + "|" + currentRoom + "|" + nm))) return rejectConn(conn, "Account verification failed.");
      id = await uidFromPub(pub);
      if (rd.bans.includes(id)) return rejectConn(conn, "You are banned from this room.");
      if (id === me.id || conns.some((c) => c.authed && c.pid === id)) return rejectConn(conn, "This account is already connected.");
      if (rd.registry[id]) name = rd.registry[id];
      else {
        const low = nm.toLowerCase();
        if (Object.values(rd.registry).some((n) => n.toLowerCase() === low)) return rejectConn(conn, "That username is taken in this room.");
        rd.registry[id] = nm; name = nm;
      }
    }
    if (role !== "host" || !conn.open) return;
    clearTimeout(conn.authTimer);
    conn.authed = true; conn.pid = id; conn.playerName = name;
    saveRD();
    conn.send({ t: "welcome", id, name, role: roleName(rankOf(id)) });
    conn.send({ t: "hist", list: chatHist });
    hostKeyframe(conn);
    broadcastRD();
    sysAll(name + " joined");
    broadcastPlayers();
  }

  function hostOnData(conn, msg) {
    if (!msg || typeof msg !== "object") return;
    if (msg.t === "auth") return handleAuth(conn, msg);
    if (!conn.authed) return;
    if (msg.t === "e") {
      if (Array.isArray(msg.c) && msg.c.length <= 800000) for (const [x, y, n, t] of decode(msg)) setCell(x, y, n, t);
    } else if (msg.t === "chat") {
      const nowMs = Date.now();
      if (conn.lastChat && nowMs - conn.lastChat < 600) return;
      conn.lastChat = nowMs;
      handleChat({ id: conn.pid, name: conn.playerName, rank: rankOf(conn.pid), conn }, msg.text);
    } else if (msg.t === "c") {
      if (!Number.isFinite(msg.x) || !Number.isFinite(msg.y)) return;
      cursors.set(conn.pid, { name: conn.playerName, x: msg.x | 0, y: msg.y | 0, s: Math.min(Math.max(msg.s | 0, 1), 200), e: String(msg.e || "").slice(0, 40) });
      cursorsDirty = true;
    }
  }

  // ---------- chat & commands (host side) ----------
  function sysAll(text) { addChat("", text, "sys"); broadcast({ t: "sys", text }); }
  function reply(actor, text) { if (actor.conn) actor.conn.send({ t: "sys", text }); else addChat("", text, "sys"); }

  function handleChat(actor, text) {
    text = String(text || "").slice(0, 200).trim();
    if (!text) return;
    if (text[0] === "/") return runCommand(actor, text);
    if (rd.muted.includes(actor.id)) return reply(actor, "You are muted.");
    const kind = roleName(actor.rank);
    addChat(actor.name, text, kind);
    broadcast({ t: "chat", name: actor.name, kind, text });
    chatHist.push({ name: actor.name, kind, text });
    if (chatHist.length > 30) chatHist.shift();
  }

  function norm(s) { return String(s || "").toLowerCase().replace(/^~/, ""); }
  function findOnline(arg) {
    const a = arg.toLowerCase();
    const all = hostPlayers();
    let m = all.find((p) => p.name.toLowerCase() === a) || all.find((p) => norm(p.name) === norm(arg));
    if (!m) return null;
    return { id: m.id, name: m.name, host: !!m.host, conn: conns.find((c) => c.authed && c.pid === m.id) };
  }
  function findAny(arg) {
    const on = findOnline(arg);
    if (on) return on;
    for (const [id, n] of Object.entries(rd.registry)) if (norm(n) === norm(arg)) return { id, name: n, offline: true };
    return null;
  }
  const canAct = (actor, t) => !t.host && actor.rank > rankOf(t.id);

  function changed() { saveRD(); broadcastRD(); broadcastPlayers(); }

  function runCommand(actor, text) {
    const parts = text.slice(1).trim().split(/\s+/);
    const cmd = (parts.shift() || "").toLowerCase();
    const arg = parts.join(" ");
    const say = (m) => reply(actor, m);
    if (isPublic() && cmd !== "help") return say("The public room has no admins, so moderation commands are disabled.");
    const needAdmin = () => (actor.rank >= 2 ? true : (say("You need to be an admin."), false));
    const needOwner = () => (actor.rank >= 3 ? true : (say("Only the room owner can do that."), false));

    switch (cmd) {
      case "help":
        if (isPublic()) { say("/help  (the public room has no admins or moderation commands)"); break; }
        say("/help" + (actor.rank >= 2 ? " /kick /ban /unban /mute /unmute /clear" : "") +
          (actor.rank >= 3 ? " /promote /demote /accounts on|off" : "") + "  (use player names)");
        break;
      case "kick": {
        if (!needAdmin()) break;
        const t = findOnline(arg);
        if (!t) return say("No such player online.");
        if (!canAct(actor, t)) return say("You can't do that to them.");
        kickConn(t.conn, "Kicked by " + actor.name);
        sysAll(t.name + " was kicked by " + actor.name);
        break;
      }
      case "ban": {
        if (!needAdmin()) break;
        const t = findAny(arg);
        if (!t) return say("No such player.");
        if (t.id.startsWith("g:") || t.id.startsWith("host-")) return say("Guests can't be banned. Use /kick, or the owner can use /accounts on.");
        if (!canAct(actor, t)) return say("You can't do that to them.");
        if (!rd.bans.includes(t.id)) rd.bans.push(t.id);
        rd.banNames[t.id] = t.name;
        if (t.conn) kickConn(t.conn, "Banned by " + actor.name);
        sysAll(t.name + " was banned by " + actor.name);
        changed();
        break;
      }
      case "unban": {
        if (!needAdmin()) break;
        const id = Object.keys(rd.banNames).find((i) => norm(rd.banNames[i]) === norm(arg));
        if (!id) return say("No banned player with that name.");
        rd.bans = rd.bans.filter((b) => b !== id); delete rd.banNames[id];
        sysAll(arg + " was unbanned by " + actor.name);
        changed();
        break;
      }
      case "mute": case "unmute": {
        if (!needAdmin()) break;
        const t = findOnline(arg);
        if (!t) return say("No such player online.");
        if (!canAct(actor, t)) return say("You can't do that to them.");
        if (cmd === "mute") { if (!rd.muted.includes(t.id)) rd.muted.push(t.id); }
        else rd.muted = rd.muted.filter((m) => m !== t.id);
        sysAll(t.name + " was " + cmd + "d by " + actor.name);
        changed();
        break;
      }
      case "promote": case "demote": {
        if (!needOwner()) break;
        const t = findAny(arg);
        if (!t) return say("No such player.");
        if (t.id.startsWith("g:") || t.id.startsWith("host-")) return say("Only accounts can be admins.");
        if (t.id === rd.owner) return say("That is the owner.");
        if (cmd === "promote") { if (!rd.admins.includes(t.id)) rd.admins.push(t.id); }
        else rd.admins = rd.admins.filter((a) => a !== t.id);
        sysAll(t.name + " was " + (cmd === "promote" ? "made an admin" : "removed as admin") + " by " + actor.name);
        changed();
        break;
      }
      case "accounts": {
        if (!needOwner()) break;
        rd.requireAccount = arg.toLowerCase() === "on";
        sysAll("Accounts are now " + (rd.requireAccount ? "required" : "optional") + " in this room.");
        changed();
        break;
      }
      case "clear":
        if (!needAdmin()) break;
        wipeWorld();
        sysAll(actor.name + " cleared the world");
        break;
      default:
        say("Unknown command. Try /help");
    }
  }

  // ---------- sending chat from this client ----------
  function sendLine(text) {
    if (role === "host") handleChat({ id: me.id, name: me.name, rank: myRank() }, text);
    else if (role === "guest" && conns[0] && conns[0].open) conns[0].send({ t: "chat", text: String(text).slice(0, 200) });
    else addChat("", "Join a room to chat.", "sys");
  }

  // ============================================================
  // Guest
  // ============================================================
  function becomeGuest(conn) {
    role = "guest"; busy = false; conns = [conn];
    paused = true;
    setState("connecting", "Verifying...");
    timers.push(setInterval(() => { paused = true; }, 250));
    timers.push(setInterval(guestScan, SYNC_MS));
    timers.push(setInterval(cursorTick, CURSOR_MS));
  }

  async function answerChallenge(msg) {
    const conn = conns[0];
    if (!conn) return;
    try {
      if (account && window.crypto && crypto.subtle) {
        const sig = await signText(msg.nonce + "|" + msg.room + "|" + account.name);
        conn.send({ t: "auth", name: account.name, pub: account.pub, sig });
      } else {
        conn.send({ t: "auth", guest: true, name: store.get("gname", "") });
      }
    } catch (e) { fail("Could not sign in: " + e.message); }
  }

  function onGuestData(msg) {
    if (!msg || role !== "guest") return;
    switch (msg.t) {
      case "challenge": answerChallenge(msg); break;
      case "welcome":
        me.id = msg.id; me.name = msg.name; me.role = msg.role;
        setState("online", "In room \u201C" + currentRoom + "\u201D as " + me.name);
        if (isPublic()) addChat("", "The public room has no admins. Use a private room name for moderation.", "sys");
        break;
      case "rejected": case "kicked":
        wantOnline = false; cleanup(); setState("offline", msg.reason || "Disconnected");
        addChat("", msg.reason || "Disconnected", "sys");
        break;
      case "f":
        if (msg.w !== width || msg.h !== height) flash("Warning: grid size differs from host (" + msg.w + "x" + msg.h + ")");
        guestApply(decode(msg), true);
        synced = true;
        break;
      case "d": guestApply(decode(msg), false); break;
      case "p": if (Array.isArray(msg.list)) updatePlayers(msg.list); break;
      case "cur":
        if (Array.isArray(msg.list)) cursors = new Map(msg.list.map((a) => [a[0], { name: a[1], x: a[2], y: a[3], s: a[4], e: a[5] }]));
        break;
      case "chat": addChat(msg.name, msg.text, msg.kind); break;
      case "sys": addChat("", msg.text, "sys"); break;
      case "hist": if (Array.isArray(msg.list)) msg.list.forEach((m) => addChat(m.name, m.text, m.kind)); break;
      case "rd": {
        // keep a local copy so we can take over as host later; the owner can never be swapped
        const local = loadRD(currentRoom);
        if (!local.owner || !msg.data || msg.data.owner === local.owner) {
          rd = Object.assign(defaultRD(), msg.data);
          if (isPublic()) stripAdmin(rd);
          store.set("room_" + currentRoom, JSON.stringify(rd));
        }
        break;
      }
    }
  }

  function guestApply(cells, full) {
    const seen = full ? new Set() : null;
    for (const [x, y, name, t] of cells) {
      setCell(x, y, name, t);
      const k = key(x, y);
      if (name === null) mirror.delete(k);
      else { mirror.set(k, name); if (full) seen.add(k); }
    }
    if (full) {
      for (const k of [...mirror.keys()]) if (!seen.has(k)) mirror.delete(k);
      for (const p of [...currentPixels]) if (!seen.has(key(p.x, p.y))) setCell(p.x, p.y, null, 0);
    }
  }

  // Anything in the local world that differs from the host mirror is a player edit.
  function guestScan() {
    if (!synced || !conns[0] || !conns[0].open) return; // never diff before the first full snapshot
    const cur = new Map(), edits = [];
    for (const p of currentPixels) {
      if (p.del) continue;
      const k = key(p.x, p.y);
      cur.set(k, p.element);
      if (mirror.get(k) !== p.element) edits.push([p.x, p.y, p.element, Math.round(p.temp)]);
    }
    for (const k of mirror.keys()) if (!cur.has(k)) { const [x, y] = unkey(k); edits.push([x, y, null, 0]); }
    if (edits.length) { conns[0].send({ t: "e", ...encode(edits) }); mirror = cur; }
  }

  // ============================================================
  // Start
  // ============================================================
  runAfterLoad(() => {
    account = loadAccount();
    buildUI();
    hookPointer();
    setInterval(hookPointer, 2000);
    if (store.get("auto", "0") === "1") { wantOnline = true; joinRoom(cleanRoom(roomInput.value)); }
  });
})();

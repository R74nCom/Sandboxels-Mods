// == Sandboxels Mod: Cyberpunk 2077 Menu Theme (slim copy: no notes, same code) ==
 // Version: 2.5.3
// Pick this in Sandboxels Settings -> Theme. Menu-only: no new elements, no gameplay changes.

 (function () {
   "use strict";

   var MOD_ID = "cyberpunk2077-menu-theme-style";
   var FONT_ID = "cyberpunk2077-menu-theme-fonts";
   var SCOPE_CLASS = "cp2077-on";
   var VERSION = "2.5.3";
   var THEME_VALUE = "cyberpunk2077";
   var THEME_LABEL = "Cyberpunk 2077";
   var OPTION_ID = "setting-theme-cyberpunk2077";
   var FLAG_KEY = "cyberpunk2077-theme-selected";
   var FONT_HREF = "https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap";

   var CSS = [
     "html.cp2077-on{",
     "  --theme:#FCEE0A;",
     "  --theme-dark:#6E6704;",
     "  --theme-darker:#101010;",
     "  --theme-darker-opac85:rgba(8,8,6,0.93);",
     "  --theme-darkest:#060606;",
     "  --theme-darkest2:#000000;",
     "  --theme-opac85:rgba(252,238,10,0.85);",
     "  --theme-opac75:rgba(252,238,10,0.75);",
     "  --theme-opac50:rgba(252,238,10,0.5);",
     "  --theme-opac25:rgba(252,238,10,0.25);",
     "  --theme-opac10:rgba(252,238,10,0.10);",
     "  --cp-yellow:#FCEE0A;",
     "  --cp-yellow-hot:#FFF663;",
     "  --cp-cyan:#00F0FF;",
     "  --cp-red:#FF003C;",
     "  --cp-magenta:#FF2A6D;",
     "  --cp-bg0:#060606;",
     "  --cp-bg1:#0D0D0F;",
     "  --cp-bg2:#141418;",
     "  --cp-line:#2B2B30;",
     "  --cp-text:#F5F5F0;",
     "  --cp-muted:#A6A69A;",
     "  --cp-cut:polygon(14px 0,100% 0,100% calc(100% - 14px),calc(100% - 14px) 100%,0 100%,0 14px);",
     "  --cp-cut-sm:polygon(8px 0,100% 0,100% calc(100% - 8px),calc(100% - 8px) 100%,0 100%,0 8px);",
     "}",
     "html.cp2077-on body{",
     "  background-color:var(--cp-bg0);",
     "  background-image:linear-gradient(rgba(0,240,255,0.055) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.055) 1px,transparent 1px),radial-gradient(1200px 480px at 12% -6%,rgba(0,240,255,0.10),transparent 60%),radial-gradient(1000px 480px at 92% -2%,rgba(255,0,60,0.10),transparent 60%),radial-gradient(800px 400px at 50% 110%,rgba(252,238,10,0.06),transparent 60%),linear-gradient(#0B0B0D,#060606);",
     "  background-size:44px 44px,44px 44px,auto,auto,auto,auto;",
     "  color:var(--cp-text);",
     "  font-family:'Rajdhani','Arial Narrow',Arial,sans-serif;",
     "  caret-color:var(--cp-cyan);",
     "}",
     "html.cp2077-on ::selection{background-color:var(--cp-yellow);color:#000;}",
     "html.cp2077-on ::-moz-selection{background-color:var(--cp-yellow);color:#000;}",
     "html.cp2077-on a,html.cp2077-on .saveOption{color:var(--cp-cyan);text-decoration:none;}",
     "html.cp2077-on a:hover,html.cp2077-on .saveOption:hover{color:var(--cp-yellow);filter:none;text-shadow:0 0 10px rgba(252,238,10,0.6);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px;}",
     "html.cp2077-on #gameDiv{border:2px solid var(--cp-yellow);box-shadow:0 0 0 1px #000,0 0 26px rgba(252,238,10,0.16),0 0 60px rgba(0,240,255,0.08);}",
     "html.cp2077-on #canvasDiv{background-color:#000;}",
     "html.cp2077-on #stats{background:#000;border-bottom:1px solid var(--cp-line);border-top:1px solid rgba(0,240,255,0.35);font-family:'Share Tech Mono',monospace;font-size:0.85em;letter-spacing:0.5px;color:var(--cp-cyan);text-shadow:0 0 8px rgba(0,240,255,0.5);}",
     "html.cp2077-on #stats span{background:transparent;}",
     "html.cp2077-on #stats::before{content:'▮ NIGHT_CITY_OS // ';color:var(--cp-yellow);text-shadow:0 0 8px rgba(252,238,10,0.6);letter-spacing:1px;}",
     "html.cp2077-on #stats::after{content:'█';color:var(--cp-yellow);margin-left:8px;animation:cp2077-blink-block 1.1s steps(1) infinite;}",
     "html.cp2077-on #underDiv{background-color:var(--cp-bg1);background-image:linear-gradient(rgba(0,240,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.05) 1px,transparent 1px);background-size:28px 28px;}",
     "html.cp2077-on #underDiv::before{content:'';display:block;height:7px;background:repeating-linear-gradient(-45deg,var(--cp-yellow) 0 12px,#0A0A0A 12px 24px);border-bottom:1px solid #000;box-shadow:0 1px 0 rgba(252,238,10,0.4),0 2px 12px rgba(252,238,10,0.25);animation:cp2077-hazard-slide 1.6s linear infinite;}",
     "html.cp2077-on #controls{padding:2px 0 4px 0;}",
     "html.cp2077-on #controls #toolControls .controlButton,html.cp2077-on #controls #category-tools .controlButton{",
     "  background:#101014;color:var(--cp-text);border-radius:0;",
     "  clip-path:var(--cp-cut-sm);",
     "  font-family:'Rajdhani',Arial,sans-serif;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;font-size:1.05em;",
     "  border:1px solid var(--cp-line) !important;margin:2px;text-shadow:none;",
     "  position:relative;",
     "}",
     "html.cp2077-on #controls .controlButton:hover{color:var(--cp-yellow);border-color:var(--cp-yellow) !important;filter:none;background-image:repeating-linear-gradient(-55deg,rgba(252,238,10,0.14) 0 8px,transparent 8px 16px);box-shadow:0 0 12px rgba(252,238,10,0.35),inset 0 0 12px rgba(252,238,10,0.08);transform:translateY(-1px);}",
     "html.cp2077-on #controls .controlButton:active{transform:translateY(0) skewX(-4deg);}",
     "html.cp2077-on #controls #toolControls .controlButton[on='true'],html.cp2077-on #controls #category-tools .controlButton[on='true'],html.cp2077-on #controls button[on='true']{border-color:var(--cp-yellow) !important;color:#000 !important;background-color:var(--cp-yellow) !important;background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.10) 0 8px,transparent 8px 16px);box-shadow:0 0 14px rgba(252,238,10,0.55),0 0 34px rgba(252,238,10,0.22);text-shadow:none;}",
     "html.cp2077-on #controls button[on='true']::after{background-color:var(--cp-yellow);}",
     "html.cp2077-on #categoryControls{background:#000;border-top:1px solid rgba(0,240,255,0.35);border-bottom:2px solid var(--cp-yellow);box-shadow:0 2px 14px rgba(252,238,10,0.18);gap:2px;padding:2px;}",
     "html.cp2077-on #categoryControls button{",
     "  background:#101014;color:var(--cp-text);border-radius:0;",
     "  clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);",
     "  font-family:'Rajdhani',Arial,sans-serif;font-weight:700;font-size:1.05em;text-transform:uppercase;letter-spacing:2px;",
     "  border-bottom:none;padding:9px 10px 8px 10px;text-shadow:none;",
     "}",
     "html.cp2077-on #categoryControls button:hover{color:var(--cp-yellow);background:#1C1C10;background-image:repeating-linear-gradient(-55deg,rgba(252,238,10,0.12) 0 8px,transparent 8px 16px);filter:none;text-shadow:0 0 10px rgba(252,238,10,0.5);}",
     "html.cp2077-on #categoryControls button[current='true']{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.10) 0 8px,transparent 8px 16px);color:#000;border-bottom:none;font-weight:700;text-shadow:none;box-shadow:0 0 18px rgba(252,238,10,0.5);animation:cp2077-flicker 4s infinite;}",
     "html.cp2077-on .categoryName{color:var(--cp-muted);font-family:'Rajdhani',Arial,sans-serif;font-weight:600;letter-spacing:2px;}",
     "html.cp2077-on #elementControls{background-color:var(--cp-bg1);background-image:linear-gradient(rgba(0,240,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.04) 1px,transparent 1px);background-size:28px 28px;}",
     "html.cp2077-on #controls .elementButton{",
     "  border-radius:0;clip-path:var(--cp-cut-sm);",
     "  font-family:'Rajdhani',Arial,sans-serif;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;",
     "  text-shadow:1px 1px 0 #000,-1px 1px 0 #000,1px -1px 0 #000,-1px -1px 0 #000;",
     "}",
     "html.cp2077-on #controls .elementButton:hover{filter:brightness(125%);box-shadow:0 0 0 1px #000,0 0 12px rgba(0,240,255,0.6),0 0 26px rgba(0,240,255,0.25);}",
     "html.cp2077-on #controls .elementButton[current='true']{border-color:var(--cp-yellow) !important;box-shadow:0 0 0 1px #000,0 0 16px rgba(252,238,10,0.65),0 0 34px rgba(252,238,10,0.25);animation:cp2077-blink 2.4s infinite;}",
     "html.cp2077-on #controls .elementButton[current='true']::after{background-color:var(--cp-yellow);box-shadow:0 0 8px rgba(252,238,10,0.8);}",
     "html.cp2077-on #controls .elementButton[modified='true']::after{background-color:var(--cp-cyan);box-shadow:0 0 8px rgba(0,240,255,0.8);}",
     "html.cp2077-on #controls .controlButton[modified='true']::after{background-color:var(--cp-cyan);box-shadow:0 0 8px rgba(0,240,255,0.8);}",
     "html.cp2077-on body .menuParent{background-color:rgba(11,11,13,0.97);background-image:linear-gradient(rgba(0,240,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.035) 1px,transparent 1px);background-size:28px 28px;border:2px solid var(--cp-yellow) !important;clip-path:var(--cp-cut) !important;box-shadow:0 0 0 1px #000,0 0 44px rgba(252,238,10,0.14),0 0 90px rgba(0,240,255,0.07),0 24px 60px rgba(0,0,0,0.7);animation:cp2077-boot 0.2s steps(2,end);}",
     "html.cp2077-on .menuParent::before{content:'';position:absolute;inset:0;pointer-events:none;z-index:5;background:repeating-linear-gradient(0deg,rgba(255,255,255,0.035) 0 1px,transparent 1px 3px);}",
     "html.cp2077-on .menuParent::after{content:'';display:block !important;position:absolute;left:0;right:0;top:0;height:22%;pointer-events:none;z-index:30;background-color:transparent;background-image:linear-gradient(to bottom,transparent,rgba(0,240,255,0.10) 55%,rgba(252,238,10,0.16) 85%,rgba(252,238,10,0.30));animation:cp2077-scan-sweep 7s linear infinite;}",
     "html.cp2077-on .menuTitle{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 10px,transparent 10px 20px);color:#000 !important;font-family:'Rajdhani',Arial,sans-serif;font-weight:700;font-size:1.6em;letter-spacing:3px;text-transform:uppercase;border-bottom:2px solid #000;box-shadow:inset 10px 0 0 #000,0 2px 18px rgba(252,238,10,0.35);padding-left:22px;text-shadow:1px 0 0 rgba(255,0,60,0.55),-1px 0 0 rgba(0,240,255,0.55);animation:cp2077-title-glitch 7s infinite;}",
     "html.cp2077-on .menuText{font-family:'Rajdhani',Arial,sans-serif;font-size:1.15em;line-height:1.45;}",
     "html.cp2077-on .menuText::before{content:'// INTERFACE_UPLINK_ACTIVE';display:block;font-family:'Share Tech Mono',monospace;font-size:11px;letter-spacing:2px;color:var(--cp-cyan);opacity:0.85;margin-bottom:8px;text-shadow:0 0 8px rgba(0,240,255,0.5);}",
     "html.cp2077-on .XButton{background-color:var(--cp-red);background-image:repeating-linear-gradient(-45deg,rgba(0,0,0,0.22) 0 6px,transparent 6px 12px);border-left:2px solid var(--cp-yellow);border-bottom:2px solid var(--cp-yellow);clip-path:none;border-radius:0;box-shadow:-2px 2px 14px rgba(255,0,60,0.5);}",
     "html.cp2077-on .XButton:hover{background:#FF4D6E;box-shadow:-2px 2px 20px rgba(255,0,60,0.8);}",
     "html.cp2077-on .menuBottomButton{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 10px,transparent 10px 20px);color:#000;font-family:'Rajdhani',Arial,sans-serif;font-weight:700;letter-spacing:3px;text-transform:uppercase;border-top:2px solid #000;clip-path:none;box-shadow:0 -2px 18px rgba(252,238,10,0.35);}",
     "html.cp2077-on .menuBottomButton:hover{background-color:var(--cp-yellow-hot);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.14) 0 10px,rgba(255,255,255,0.18) 10px 20px);box-shadow:0 -2px 26px rgba(252,238,10,0.55);}",
     "html.cp2077-on .menuTabs{border-bottom:2px solid var(--cp-yellow);box-shadow:0 2px 12px rgba(252,238,10,0.2);}",
     "html.cp2077-on button.menuTab{background:#000;color:var(--cp-yellow);border:2px solid var(--cp-yellow);border-bottom:none;font-family:'Rajdhani',Arial,sans-serif;font-weight:700;letter-spacing:2px;text-transform:uppercase;clip-path:polygon(10px 0,100% 0,calc(100% - 10px) 100%,0 100%);text-shadow:0 0 8px rgba(252,238,10,0.4);}",
     "html.cp2077-on button.menuTab:hover{background:rgba(252,238,10,0.14);}",
     "html.cp2077-on button.menuTab.selected{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 8px,transparent 8px 16px);color:#000;filter:none;text-shadow:none;box-shadow:0 0 16px rgba(252,238,10,0.5);}",
     "html.cp2077-on .menuInput{background:#000;color:var(--cp-text);border-top:2px solid var(--cp-yellow);font-family:'Share Tech Mono',monospace;font-weight:400;letter-spacing:1px;caret-color:var(--cp-yellow);}",
     "html.cp2077-on .menuInput::placeholder{color:var(--cp-muted);opacity:0.7;}",
     "html.cp2077-on .settingsButton,html.cp2077-on select.settingsInput,html.cp2077-on .toggleInput,html.cp2077-on .settingsInput,html.cp2077-on .menuFormInput,html.cp2077-on .button{",
     "  background:#000;color:var(--cp-text);",
     "  border:2px solid var(--cp-line);border-radius:0;clip-path:var(--cp-cut-sm);",
     "  font-family:'Rajdhani',Arial,sans-serif;font-weight:600;letter-spacing:1px;text-transform:uppercase;",
     "}",
     "html.cp2077-on .toggleInput[state='1']{color:var(--cp-yellow);border-color:var(--cp-yellow);background:rgba(252,238,10,0.10);box-shadow:0 0 10px rgba(252,238,10,0.25);}",
     "html.cp2077-on .toggleInput[state='1']::after{background-color:var(--cp-yellow);box-shadow:0 0 8px rgba(252,238,10,0.8);}",
     "html.cp2077-on .toggleInput[state='0']{color:var(--cp-muted);}",
     "html.cp2077-on .settingsButton{color:#FF6B7A;border-color:rgba(255,0,60,0.5);background-color:rgba(255,0,60,0.08);background-image:repeating-linear-gradient(-45deg,rgba(255,0,60,0.14) 0 8px,transparent 8px 16px);}",
     "html.cp2077-on .settingsButton:hover{background-color:rgba(255,0,60,0.20);border-color:var(--cp-red);box-shadow:0 0 16px rgba(255,0,60,0.45);transform:none;}",
     "html.cp2077-on select.settingsInput:focus,html.cp2077-on .settingsInput:focus,html.cp2077-on .menuInput:focus{border-color:var(--cp-yellow);box-shadow:0 0 0 1px var(--cp-yellow),0 0 16px rgba(252,238,10,0.35);outline:none;}",
     "html.cp2077-on #settingsMenu .setting-span > span:first-child{color:var(--cp-muted);font-family:'Rajdhani',Arial,sans-serif;font-weight:600;letter-spacing:1px;text-transform:uppercase;}",
     "html.cp2077-on #settingsMenu .setting-span > span:first-child::before{content:'▸ ';color:var(--cp-yellow);}",
     "html.cp2077-on .settings-section{background:rgba(252,238,10,0.03);background-image:linear-gradient(rgba(0,240,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.04) 1px,transparent 1px);background-size:22px 22px;border:1px solid var(--cp-line);border-left:3px solid var(--cp-yellow);clip-path:var(--cp-cut-sm);}",
     "html.cp2077-on .settings-section-title{color:var(--cp-yellow);font-family:'Rajdhani',Arial,sans-serif;font-weight:700;letter-spacing:3px;text-transform:uppercase;text-shadow:0 0 10px rgba(252,238,10,0.45);}",
     "html.cp2077-on kbd{background:#000;color:var(--cp-yellow);border:1px solid var(--cp-yellow);border-radius:0;box-shadow:0 0 10px rgba(252,238,10,0.3),inset 0 0 8px rgba(252,238,10,0.12);font-family:'Share Tech Mono',monospace;text-shadow:0 0 8px rgba(252,238,10,0.5);}",
     "html.cp2077-on table{background:#000;}",
     "html.cp2077-on th,html.cp2077-on td{border:1px solid var(--cp-line);}",
     "html.cp2077-on th{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 8px,transparent 8px 16px);color:#000;font-family:'Rajdhani',Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;}",
     "html.cp2077-on .infoLink{color:var(--cp-cyan);}",
     "html.cp2077-on .infoGrid .infoLink{background:rgba(0,240,255,0.08);border:1px solid rgba(0,240,255,0.4);clip-path:var(--cp-cut-sm);box-shadow:inset 0 0 12px rgba(0,240,255,0.08);}",
     "html.cp2077-on .infoGrid .infoLink:hover{color:#000;background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 8px,transparent 8px 16px);border-color:var(--cp-yellow);text-shadow:none;box-shadow:0 0 14px rgba(252,238,10,0.45);}",
      "html.cp2077-on #infoScreen::before{content:'SECURE LINE // NIGHT CITY DATATERM';display:block;font-family:'Share Tech Mono',monospace;font-size:11px;letter-spacing:2px;color:var(--cp-cyan);opacity:0.9;margin:0 0 10px 0;text-shadow:0 0 8px rgba(0,240,255,0.5);}",
      "html.cp2077-on #infoScreen .menuTitle{background-color:transparent;color:var(--cp-yellow) !important;border-bottom:2px solid var(--cp-yellow);box-shadow:none;text-shadow:1px 0 0 rgba(255,0,60,0.55),-1px 0 0 rgba(0,240,255,0.55);}",
      "html.cp2077-on #infoScreen #infoSubtitle{color:var(--cp-cyan) !important;opacity:0.9;text-shadow:0 0 8px rgba(0,240,255,0.4);}",
      "html.cp2077-on #infoTitle::before{content:'» ';color:var(--cp-cyan);}",
      "html.cp2077-on #infoText{background:rgba(0,240,255,0.04);background-image:linear-gradient(rgba(0,240,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,240,255,0.04) 1px,transparent 1px);background-size:22px 22px;border:1px solid var(--cp-line);border-left:3px solid var(--cp-cyan);padding:12px 14px 2em;}",
      "html.cp2077-on #infoText::before{content:none;}",
      "html.cp2077-on #infoParent.cp2077-call{left:2%;right:auto;transform:none;top:8%;width:min(350px,92%);max-width:350px;height:auto;min-height:40%;max-height:84%;}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle{display:flex;flex-direction:column;align-items:stretch;gap:0;}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle > span:first-child{display:flex;align-items:center;gap:8px;background:#000;color:var(--cp-cyan) !important;font-size:0.85em;letter-spacing:2px;padding:6px 10px;border:1px solid rgba(255,0,60,0.65);border-bottom:none;text-shadow:0 0 8px rgba(0,240,255,0.6);}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle > span:first-child::before{content:'';flex:none;width:12px;height:12px;border-radius:50%;background:var(--cp-red);box-shadow:0 0 10px rgba(255,0,60,0.8);}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle > span:nth-child(2){color:var(--cp-muted);font-size:0.6em;letter-spacing:2px;padding:2px 10px 6px 30px;background:#000;border:1px solid rgba(255,0,60,0.65);border-top:none;border-bottom:none;}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle > span:last-child{order:3;flex:none;display:block;position:relative;width:100%;height:180px;padding:0;border:2px solid var(--cp-red) !important;box-shadow:0 0 0 1px #000,0 0 22px rgba(255,0,60,0.35),0 0 60px rgba(0,240,255,0.10);clip-path:var(--cp-cut-sm);}",
      "html.cp2077-on #infoParent.cp2077-call #infoTitle > span:last-child::after{content:attr(data-initials);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Rajdhani',Arial,sans-serif;font-weight:700;font-size:52px;letter-spacing:2px;color:#fff;text-shadow:1px 1px 0 #000,-1px 1px 0 #000,1px -1px 0 #000,-1px -1px 0 #000,0 0 12px rgba(0,0,0,0.9);pointer-events:none;}",
      "html.cp2077-on #infoParent.cp2077-call #infoSubtitle{color:var(--cp-yellow) !important;text-shadow:0 0 8px rgba(252,238,10,0.45);}",
     "html.cp2077-on .saveSlot{border-bottom:1px solid var(--cp-line);border-left:2px solid transparent;}",
     "html.cp2077-on .saveSlot:hover{background:rgba(252,238,10,0.06);border-left-color:var(--cp-yellow);}",
     "html.cp2077-on .saveSlotName{color:var(--cp-text);font-family:'Share Tech Mono',monospace;letter-spacing:1px;}",
     "html.cp2077-on .saveSlotSub{color:var(--cp-yellow);text-shadow:0 0 8px rgba(252,238,10,0.4);}",
     "html.cp2077-on .promptChoice{background:#000;border-top:1px solid var(--cp-line);font-family:'Rajdhani',Arial,sans-serif;font-weight:700;letter-spacing:2px;text-transform:uppercase;}",
     "html.cp2077-on .promptChoice:hover{color:#000;background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.08) 0 8px,transparent 8px 16px);text-shadow:none;}",
     "html.cp2077-on .controlsScrollbar{scrollbar-color:var(--cp-yellow) #000;}",
     "html.cp2077-on .controlsScrollbar::-webkit-scrollbar-thumb{background-color:var(--cp-yellow);background-image:repeating-linear-gradient(-55deg,rgba(0,0,0,0.18) 0 4px,transparent 4px 8px);border-radius:0;}",
     "html.cp2077-on .controlsScrollbar::-webkit-scrollbar-track{background-color:#000;box-shadow:inset 0 0 5px rgba(252,238,10,0.2);border-radius:0;}",
     "html.cp2077-on body{scrollbar-color:var(--cp-yellow) #000;}",
     "html.cp2077-on .categoryButton.notify{background-color:rgba(255,0,60,0.38) !important;box-shadow:0 0 16px rgba(255,0,60,0.6);animation:cp2077-blink 1.2s infinite;}",
     "html.cp2077-on .elementButton.notify{box-shadow:0 0 0 1px #000,0 0 15px 5px var(--cp-red),0 0 30px rgba(255,0,60,0.5);animation:cp2077-blink 1.2s infinite;}",
     "html.cp2077-on :focus-visible{outline:2px dashed var(--cp-cyan);outline-offset:2px;box-shadow:0 0 12px rgba(0,240,255,0.4);}",
     "html.cp2077-on .footer{font-family:'Rajdhani',Arial,sans-serif;letter-spacing:1px;}",
     "html.cp2077-on .footer-title:hover{color:var(--cp-yellow);text-shadow:0 0 10px rgba(252,238,10,0.6);}",
     "@keyframes cp2077-blink{0%,100%{opacity:1;}50%{opacity:0.8;}}",
     "@keyframes cp2077-blink-block{0%,49%{opacity:1;}50%,100%{opacity:0;}}",
     "@keyframes cp2077-flicker{0%,100%{opacity:1;}92%{opacity:1;}93%{opacity:0.72;}94%{opacity:1;}96%{opacity:0.84;}97%{opacity:1;}}",
     "@keyframes cp2077-hazard-slide{to{background-position:24px 0;}}",
     "@keyframes cp2077-scan-sweep{0%{transform:translateY(-110%);opacity:0;}8%{opacity:1;}92%{opacity:1;}100%{transform:translateY(560%);opacity:0;}}",
     "@keyframes cp2077-boot{0%{opacity:0;}50%{opacity:0.45;}100%{opacity:1;}}",
     "@keyframes cp2077-title-glitch{0%,91%,94%,98%,100%{text-shadow:1px 0 0 rgba(255,0,60,0.55),-1px 0 0 rgba(0,240,255,0.55);transform:none;}92%{text-shadow:3px 0 0 rgba(255,0,60,0.8),-3px 0 0 rgba(0,240,255,0.8);transform:translateX(-1px) skewX(-3deg);}93%{text-shadow:-2px 0 0 rgba(255,0,60,0.8),2px 0 0 rgba(0,240,255,0.8);transform:translateX(1px);}96%{text-shadow:2px 0 0 rgba(255,0,60,0.7),-2px 0 0 rgba(0,240,255,0.7);transform:skewX(2deg);}}",
     "@media (prefers-reduced-motion:reduce){html.cp2077-on *,html.cp2077-on *::before,html.cp2077-on *::after{animation:none !important;transition:none !important;}}"
   ].join("\n");

   function hostNode() {
     return document.body || document.head || document.documentElement;
   }

   function injectFonts() {
     if (document.getElementById(FONT_ID)) { return; }
     var link = document.createElement("link");
     link.id = FONT_ID;
     link.rel = "stylesheet";
     link.type = "text/css";
     link.href = FONT_HREF;
     (document.head || document.documentElement).appendChild(link);
     try {
       var pre = document.createElement("link");
       pre.rel = "preconnect";
       pre.href = "https://fonts.gstatic.com";
       pre.crossOrigin = "anonymous";
       (document.head || document.documentElement).appendChild(pre);
     } catch (e) {  }
   }

   function injectCSS() {
     var el = document.getElementById(MOD_ID);
     if (!el) {
       el = document.createElement("style");
       el.id = MOD_ID;
       el.setAttribute("data-mod", "cyberpunk2077-menu-theme");
       el.textContent = CSS;
       hostNode().appendChild(el);
     } else if (el.textContent !== CSS) {
       el.textContent = CSS;
     }
     return el;
   }

   var orderObserver = null;
   function keepLast() {
     try {
       var el = document.getElementById(MOD_ID);
       if (el) {
         var theme = document.getElementById("themeStyle");
         if (theme && theme.parentNode === document.body && typeof Node !== "undefined") {
           if (el !== theme && (el.compareDocumentPosition(theme) & Node.DOCUMENT_POSITION_FOLLOWING)) {
             theme.parentNode.insertBefore(el, theme.nextSibling);
           } else if (el.parentNode !== document.body) {
             document.body.appendChild(el);
           }
         } else {
           var parent = hostNode();
           if (el.parentNode !== parent || parent.lastChild !== el) { parent.appendChild(el); }
         }
       }
       ensureOption();
     } catch (e) {  }
   }
   function watchOrder() {
     if (orderObserver || !("MutationObserver" in window)) { return; }
     var target = document.body || document.documentElement;
     if (!target) { return; }
     orderObserver = new MutationObserver(function () { keepLast(); });
     try {
       orderObserver.observe(target, { childList: true });
       if (document.head) { orderObserver.observe(document.head, { childList: true }); }
     } catch (e) {  }
   }
    function unwatchOrder() {
      if (orderObserver) {
        try { orderObserver.disconnect(); } catch (e) {}
        orderObserver = null;
      }
    }

    var infoObserver = null;
    function initialsFor(name) {
      try {
        var parts = String(name || "").toUpperCase().replace(/_/g, " ").split(/[\s\-/]+/).filter(function (p) { return p; });
        return parts.map(function (p) { return p.charAt(0); }).join("").slice(0, 2).replace(/[^A-Z0-9]/g, "");
      } catch (e) { return ""; }
    }
    function syncInfoAvatar() {
      try {
        var t = document.getElementById("infoTitle");
        if (!t) { return; }
        var p = document.getElementById("infoParent");
        var kids = t.children;
        var sw = kids.length ? kids[kids.length - 1] : null;
        var nameEl = kids.length ? kids[0] : null;
        var ok = sw && nameEl && kids.length >= 3 && sw.style && sw.style.background;
        if (p) {
          if (ok) { if (!p.classList.contains("cp2077-call")) { p.classList.add("cp2077-call"); } }
          else { p.classList.remove("cp2077-call"); }
        }
        if (!ok) {
          try {
            var stale = t.querySelector("span[data-initials]");
            if (stale) { stale.removeAttribute("data-initials"); }
          } catch (e2) {}
          return;
        }
        var ini = initialsFor(nameEl.textContent);
        if (!ini) {
          try { sw.removeAttribute("data-initials"); } catch (e3) {}
          return;
        }
        if (sw.getAttribute("data-initials") !== ini) { sw.setAttribute("data-initials", ini); }
      } catch (e) {}
    }
    function watchInfo() {
      if (infoObserver || !("MutationObserver" in window)) { return; }
      var target = document.body || document.documentElement;
      if (!target) { return; }
      infoObserver = new MutationObserver(function (list) {
        try {
          var t = document.getElementById("infoTitle");
          if (!t) { return; }
          for (var i = 0; i < list.length; i++) {
            var tg = list[i].target;
            if (tg === t || (tg && t.contains && t.contains(tg))) { syncInfoAvatar(); break; }
          }
        } catch (e) {}
      });
      try {
        infoObserver.observe(target, { childList: true, subtree: true, characterData: true });
      } catch (e) {  }
    }

    function isActive() {
      try { return document.documentElement.classList.contains(SCOPE_CLASS); }
      catch (e) { return false; }
    }

    function applyVisuals() {
      try {
        injectFonts();
        injectCSS();
        if (document.documentElement) {
          document.documentElement.classList.add(SCOPE_CLASS);
        }
        keepLast();
        watchOrder();
        watchInfo();
        syncInfoAvatar();
        if (typeof console !== "undefined" && console.log) {
          console.log("%c[Cyberpunk 2077 Menu Theme v" + VERSION + "] Night City chrome active. Menu only — no elements touched.",
            "color:#FCEE0A;background:#000;padding:2px 6px;font-weight:bold;");
        }
      } catch (e) {
        if (typeof console !== "undefined" && console.error) {
          console.error("[Cyberpunk 2077 Menu Theme] failed to apply:", e);
        }
      }
    }

   function removeVisuals() {
     try {
       try {
         var ip = document.getElementById("infoParent");
         if (ip) {
           ip.classList.remove("cp2077-call");
           var gone = ip.querySelector("span[data-initials]");
           if (gone) { gone.removeAttribute("data-initials"); }
         }
       } catch (e0) {}
       var el = document.getElementById(MOD_ID);
       if (el && el.parentNode) { el.parentNode.removeChild(el); }
       var f = document.getElementById(FONT_ID);
       if (f && f.parentNode) { f.parentNode.removeChild(f); }
       if (document.documentElement) {
         document.documentElement.classList.remove(SCOPE_CLASS);
       }
       unwatchOrder();
       if (typeof console !== "undefined" && console.log) {
         console.log("[Cyberpunk 2077 Menu Theme] disabled, stock theme restored.");
       }
     } catch (e) {}
   }

   function findSelect() {
     try { return document.querySelector('span[setting="theme"] select'); }
     catch (e) { return null; }
   }
   function ensureOption() {
     var sel = findSelect();
     if (!sel) { return null; }
     try {
       if (!sel.querySelector('option[value="' + THEME_VALUE + '"]')) {
         var o = document.createElement("option");
         o.value = THEME_VALUE;
         o.id = OPTION_ID;
         o.textContent = THEME_LABEL;
         sel.appendChild(o);
       }
       if (isActive() && sel.value !== THEME_VALUE) { sel.value = THEME_VALUE; }
     } catch (e) {}
     return sel;
   }
   function readFlag() {
     try { return window.localStorage.getItem(FLAG_KEY) === "1"; }
     catch (e) { return false; }
   }
   function writeFlag(on) {
     try {
       if (on) { window.localStorage.setItem(FLAG_KEY, "1"); }
       else { window.localStorage.removeItem(FLAG_KEY); }
     } catch (e) {}
   }
   function persistSafe() {
     try { if (typeof setSetting === "function") { setSetting("theme", ""); } }
     catch (e) {}
   }
   function hookThemeFn() {
     try {
       if (typeof window.setThemeElement !== "function") { return false; }
       if (window.setThemeElement.__cp2077) { return true; }
       var orig = window.setThemeElement;
       var wrapped = function (el) {
         if (el === THEME_VALUE) {
           applyVisuals();
           writeFlag(true);
           persistSafe();
           return;
         }
         if (isActive()) { removeVisuals(); }
         writeFlag(false);
         return orig.apply(this, arguments);
       };
       wrapped.__cp2077 = true;
       window.setThemeElement = wrapped;
       return true;
     } catch (e) { return false; }
   }
   function syncFromUI() {
     var sel = ensureOption();
     var hooked = hookThemeFn();
     if (sel) {
       var v = null;
       try { v = sel.value; } catch (e) {}
       if (v === THEME_VALUE && !isActive()) { applyVisuals(); }
       else if (isActive() && v !== THEME_VALUE) {
         try { sel.value = THEME_VALUE; } catch (e) {}
       } else if (!isActive() && readFlag()) {
         try { sel.value = THEME_VALUE; } catch (e) {}
         applyVisuals();
       }
     }
     return hooked && !!sel;
   }

   function auditText() {
     var bad = [];
     try {
       var d = document;
       var w = window;
       var lum = function (rgb) {
         var f = function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
         return 0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]);
       };
       var parse = function (s) {
         var m = String(s).match(/[\d.]+/g);
         if (!m) { return null; }
         return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]];
       };
       var effBg = function (el) {
         var n = el;
         while (n && n !== d.documentElement) {
           var c = parse(w.getComputedStyle(n).backgroundColor);
           if (c && c[3] >= 0.99) { return c.slice(0, 3); }
           n = n.parentElement;
         }
         return [0, 0, 0];
       };
       var els = d.querySelectorAll("#controls button,.menuTitle,.menuBottomButton,button.menuTab,.toggleInput,.settingsButton,.settingsInput,.menuInput,.infoLink,.saveSlotName,.saveSlotSub,.promptChoice,kbd,#stats span,.saveOption");
       for (var i = 0; i < els.length; i++) {
         var el = els[i];
         var txt = (el.innerText || el.textContent || "").trim();
         if (!txt) { continue; }
         var cs = w.getComputedStyle(el);
         if (cs.display === "none" || cs.visibility === "hidden") { continue; }
         var fg = parse(cs.color);
         if (!fg || fg[3] <= 0.01) {
           bad.push(el.className + " :: '" + txt.slice(0, 24) + "' TRANSPARENT-TEXT");
           continue;
         }
         var bg = effBg(el);
         var a = lum(fg.slice(0, 3)), b = lum(bg);
         var cr = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
         if (cr < 3) { bad.push(el.className + " :: '" + txt.slice(0, 24) + "' cr=" + cr.toFixed(2)); }
       }
       var cover = [];
       for (var j = 0; j < els.length; j++) {
         var e2 = els[j];
         try {
           var ps = w.getComputedStyle(e2, "::after");
           var content = ps.content;
           var bgc = parse(ps.backgroundColor);
           var cp = ps.clipPath;
           if (content && content !== "none" && bgc && bgc[3] > 0.5 && cp && cp !== "none" && cp.indexOf("50%") === -1) {
             cover.push(e2.className + " has solid ::after cover");
           }
         } catch (e2err) {}
       }
       bad = bad.concat(cover);
     } catch (e) { return ["audit failed: " + e]; }
     if (typeof console !== "undefined" && console.log) {
       console.log("[Cyberpunk 2077 Menu Theme] text audit: " + (bad.length ? bad.length + " issue(s)" : "all clear"), bad);
     }
     return bad;
   }

   if (typeof window !== "undefined") {
     window.cyberpunk2077Theme = {
       version: VERSION,
       enable: function () {
         var sel = ensureOption();
         if (sel) { try { sel.value = THEME_VALUE; } catch (e) {} }
         try {
           if (typeof window.setThemeElement === "function") { window.setThemeElement(THEME_VALUE); }
           else { applyVisuals(); writeFlag(true); }
         } catch (e) { applyVisuals(); }
       },
       disable: function () {
         removeVisuals();
         writeFlag(false);
         var sel = findSelect();
         if (sel) { try { sel.value = ""; } catch (e) {} }
       },
       audit: auditText
     };
   }

    var tries = 0;
    function boot() {
      var ok = false;
      try { ok = syncFromUI(); } catch (e) {}
      try { watchInfo(); syncInfoAvatar(); } catch (e2) {}
      tries++;
      if (!ok && tries < 40) { setTimeout(boot, 500); }
    }
   if (typeof document !== "undefined") {
     if (document.readyState === "loading") {
       document.addEventListener("DOMContentLoaded", boot);
     } else {
       boot();
     }
   }
 })();


/*
========================================
 HYPERCLAW SURVIVAL Ω∞
 SANDBOXELS EDITION
========================================
*/

(function () {
"use strict";

if (typeof elements === "undefined") return;

const HC = {
    version: "1.0.0",
    coins: 0,
    xp: 0,
    level: 1,

    inventory: {
        wall: 999,
        dirt: 999,
        sapling: 1,
        seed: 5,
        cloner: 1,
        ice: 25
    },

    unlocked: ["wall", "dirt", "ice"],

    settings: {
        theme: "cyber",
        survival: true,
        animations: true,
        autosave: true
    },

    recipes: {
        glass: { sand: 4 },
        brick: { dirt: 5 },
        energy: { plasma: 2 }
    }
};

window.HYPERCLAW = HC;

// ======================================
// CUSTOM ELEMENTS
// ======================================

function addElement(name, color, behavior, category, extra = {}) {
    if (elements[name]) return;

    elements[name] = {
        color,
        behavior,
        category,
        state: "solid",
        ...extra
    };
}

addElement(
    "hc_star_matter",
    ["#fff4a3", "#ffd34e", "#fffbe0"],
    behaviors.POWDER,
    "HYPERCLAW"
);

addElement(
    "hc_dark_matter",
    ["#17102d", "#30204c", "#090611"],
    behaviors.POWDER,
    "HYPERCLAW",
    { density: 8000 }
);

addElement(
    "hc_infinity_crystal",
    ["#c66bff", "#f2c8ff", "#7734c9"],
    behaviors.WALL,
    "HYPERCLAW",
    { hardness: 1 }
);

addElement(
    "hc_liquid_energy",
    ["#38f5ff", "#9bffff", "#168bd6"],
    behaviors.LIQUID,
    "HYPERCLAW",
    { state: "liquid", density: 1400 }
);

addElement(
    "hc_chaos_fluid",
    ["#ff3b8d", "#8d35ff", "#ff8a35"],
    behaviors.LIQUID,
    "HYPERCLAW",
    { state: "liquid", density: 1600 }
);

// ======================================
// ELEMENT REACTIONS
// ======================================

elements.hc_star_matter.reactions = {
    water: {
        elem1: "plasma",
        elem2: "steam"
    }
};

elements.hc_infinity_crystal.reactions = {
    lava: {
        elem1: "hc_infinity_crystal",
        elem2: "plasma"
    }
};

// ======================================
// SURVIVAL ECONOMY
// ======================================

HC.sell = function (item, amount) {
    amount = Math.floor(amount);

    if (!Number.isFinite(amount) || amount < 1) return false;

    if (!HC.inventory[item] ||
        HC.inventory[item] < amount) return false;

    const prices = {
        dirt: 1,
        wall: 2,
        ice: 3,
        sapling: 10,
        seed: 5,
        cloner: 30,
        hc_star_matter: 100,
        hc_infinity_crystal: 500
    };

    const price = prices[item];

    if (!price) return false;

    HC.inventory[item] -= amount;
    HC.coins += price * amount;

    HC.save();

    return true;
};

HC.buy = function (item, amount) {
    amount = Math.floor(amount);

    if (!Number.isFinite(amount) || amount < 1) return false;

    const prices = {
        dirt: 2,
        wall: 4,
        ice: 5,
        sapling: 20,
        seed: 10,
        cloner: 60,
        hc_star_matter: 200,
        hc_infinity_crystal: 1000
    };

    const price = prices[item];

    if (!price || HC.coins < price * amount) {
        return false;
    }

    HC.coins -= price * amount;

    HC.inventory[item] =
        (HC.inventory[item] || 0) + amount;

    HC.save();

    return true;
};

// ======================================
// XP AND LEVELING
// ======================================

HC.addXP = function (amount) {
    if (!Number.isFinite(amount) || amount < 0) return;

    HC.xp += amount;

    while (HC.xp >= HC.level * 100) {
        HC.xp -= HC.level * 100;
        HC.level++;
        HC.coins += 50;
    }

    HC.save();
};

// ======================================
// CRAFTING SYSTEM
// ======================================

HC.craft = function (recipe) {
    const requirements = HC.recipes[recipe];

    if (!requirements) return false;

    for (const item in requirements) {
        if ((HC.inventory[item] || 0) < requirements[item]) {
            return false;
        }
    }

    for (const item in requirements) {
        HC.inventory[item] -= requirements[item];
    }

    HC.inventory[recipe] =
        (HC.inventory[recipe] || 0) + 1;

    HC.addXP(10);
    HC.save();

    return true;
};

// ======================================
// SAVE SYSTEM
// ======================================

HC.save = function () {
    if (!HC.settings.autosave) return;

    try {
        localStorage.setItem(
            "hyperclaw_survival_save",
            JSON.stringify(HC)
        );
    } catch (error) {
        console.warn("HYPERCLAW save failed:", error);
    }
};

HC.load = function () {
    try {
        const saved = localStorage.getItem(
            "hyperclaw_survival_save"
        );

        if (!saved) return;

        const data = JSON.parse(saved);

        if (!data || typeof data !== "object") return;

        HC.coins = Number(data.coins) || 0;
        HC.xp = Number(data.xp) || 0;
        HC.level = Math.max(1, Number(data.level) || 1);

        if (data.inventory) {
            HC.inventory = {
                ...HC.inventory,
                ...data.inventory
            };
        }

        if (data.settings) {
            HC.settings = {
                ...HC.settings,
                ...data.settings
            };
        }

    } catch (error) {
        console.warn("HYPERCLAW load failed:", error);
    }
};

HC.load();

// ======================================
// SURVIVAL MENU
// ======================================

HC.openMenu = function () {
    let menu = document.getElementById("hyperclaw-menu");

    if (menu) {
        menu.hidden = !menu.hidden;
        return;
    }

    menu = document.createElement("div");
    menu.id = "hyperclaw-menu";

    Object.assign(menu.style, {
        position: "fixed",
        inset: "8% 5%",
        zIndex: "99999",
        background: "#101426",
        color: "#ffffff",
        border: "2px solid #35dfff",
        borderRadius: "15px",
        padding: "15px",
        overflow: "auto",
        fontFamily: "Arial, sans-serif",
        boxShadow: "0 0 25px #35dfff"
    });

    menu.innerHTML = `
        <h2 style="color:#35dfff">
            HYPERCLAW Ω∞
        </h2>

        <p>OMNIVERSE SURVIVAL</p>

        <h3>PLAYER</h3>
        <p id="hc-stats"></p>

        <h3>INVENTORY</h3>
        <p id="hc-inventory"></p>

        <h3>SHOP</h3>
        <div id="hc-shop"></div>

        <h3>CRAFTING</h3>
        <div id="hc-crafting"></div>

        <h3>SETTINGS</h3>
        <button id="hc-theme">Change Theme</button>

        <button id="hc-close">Close Menu</button>
    `;

    document.body.appendChild(menu);

    menu.querySelector("#hc-close").onclick = () => {
        menu.hidden = true;
    };

    menu.querySelector("#hc-theme").onclick = () => {
        HC.settings.theme =
            HC.settings.theme === "cyber"
            ? "hacker"
            : "cyber";

        menu.style.background =
            HC.settings.theme === "cyber"
            ? "#101426"
            : "#001b0b";

        HC.save();
    };

    menu.querySelector("#hc-stats").textContent =
        `Level: ${HC.level} | XP: ${HC.xp} | Coins: ${HC.coins}`;

    menu.querySelector("#hc-inventory").textContent =
        Object.entries(HC.inventory)
        .map(([item, amount]) => `${item}: ${amount}`)
        .join(" | ");

    const shop = menu.querySelector("#hc-shop");

    ["dirt", "wall", "ice", "seed", "sapling"].forEach(item => {
        const button = document.createElement("button");

        button.textContent = "Buy " + item;

        button.onclick = () => {
            HC.buy(item, 1);
            menu.remove();
            HC.openMenu();
        };

        shop.appendChild(button);
    });

    const crafting = menu.querySelector("#hc-crafting");

    Object.keys(HC.recipes).forEach(recipe => {
        const button = document.createElement("button");

        button.textContent = "Craft " + recipe;

        button.onclick = () => {
            HC.craft(recipe);
            menu.remove();
            HC.openMenu();
        };

        crafting.appendChild(button);
    });
};

// ======================================
// DEDICATED SURVIVAL TAB
// ======================================

HC.installTab = function () {
    if (document.getElementById("hc-survival-tab")) return;

    const tab = document.createElement("button");

    tab.id = "hc-survival-tab";
    tab.textContent = "HYPERCLAW Ω∞";

    Object.assign(tab.style, {
        position: "fixed",
        bottom: "12px",
        right: "12px",
        zIndex: "99998",
        padding: "12px",
        background: "#101426",
        color: "#35dfff",
        border: "2px solid #35dfff",
        borderRadius: "10px",
        fontWeight: "bold"
    });

    tab.onclick = HC.openMenu;

    document.body.appendChild(tab);
};

// ======================================
// STARTUP
// ======================================

HC.installTab();

console.log(
    "HYPERCLAW SURVIVAL Ω∞ loaded!"
);

})();
  

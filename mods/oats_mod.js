// oats_mod.js
// Creator: p3arlesc3ntang3l
// Description: Adds oats, oat milk, oatmeal, roasted oats, and oat flour with full milk-substitute reactions.
// Version: 1.0.0
elements.oat_milk = {
    color: ["#f4efe6", "#eae2d3"],
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",
    density: 1030,
    viscosity: 2,
    tempHigh: 100,
    stateHigh: "steam",
    tempLow: 0,
    stateLow: "ice",
    stain: 0.05,
    isFood: true,
    reactions: {}
};

elements.oatmeal = {
    color: ["#d8c6a8", "#cbb694", "#e3d4ba"],
    behavior: behaviors.STURDYPOWDER,
    category: "food",
    state: "solid",
    density: 1080,
    tempHigh: 150,
    stateHigh: "ash",
    burn: 20,
    burnTime: 200,
    burnInto: "ash",
    isFood: true
};

elements.oat_flour = {
    color: ["#efe6d5", "#e6dac3", "#f5efe4"],
    behavior: behaviors.POWDER,
    category: "food",
    state: "solid",
    density: 500,
    burn: 60,
    burnTime: 100,
    burnInto: "ash",
    tempHigh: 180,
    stateHigh: "ash",
    isFood: true,
    reactions: {
        "water": { elem1: "dough", elem2: null, chance: 0.1 }
    }
};

elements.roasted_oats = {
    color: ["#b58954", "#9e7340", "#c79c67"],
    behavior: behaviors.POWDER,
    category: "food",
    state: "solid",
    density: 390,
    burn: 45,
    burnTime: 140,
    burnInto: "ash",
    tempHigh: 220,
    stateHigh: "ash",
    smashInto: "oat_flour",
    isFood: true,
    reactions: {
        "water": { elem1: null, elem2: "oat_milk", chance: 0.08 },
        "hot_water": { elem1: "oatmeal", elem2: "oatmeal", chance: 0.15 }
    }
};

elements.oats = {
    color: ["#d9c3a3", "#cbb08a", "#e6d5b8"],
    behavior: behaviors.POWDER,
    category: "food",
    state: "solid",
    density: 410,
    burn: 40,
    burnTime: 150,
    burnInto: "ash",
    tempHigh: 120,
    stateHigh: "roasted_oats",
    smashInto: "oat_flour",
    isFood: true,
    reactions: {
        "water": { elem1: null, elem2: "oat_milk", chance: 0.05 },
        "hot_water": { elem1: "oatmeal", elem2: "oatmeal", chance: 0.1 }
    }
};

// Automatically copy all reactions from milk, nut_milk, and coconut_milk to oat_milk
runAfterLoad(function() {
    const milkTypes = ["milk", "nut_milk", "coconut_milk"];
    
    function copyReaction(reaction, sourceType) {
        const copied = Object.assign({}, reaction);
        if (copied.elem1 === sourceType) copied.elem1 = "oat_milk";
        if (copied.elem2 === sourceType) copied.elem2 = "oat_milk";
        return copied;
    }

    function hasOwn(object, key) {
        return Object.prototype.hasOwnProperty.call(object, key);
    }

    milkTypes.forEach(function(mType) {
        if (!elements[mType]) return;

        // 1. Copy reactions defined ON the milk element itself
        if (elements[mType].reactions) {
            for (let target in elements[mType].reactions) {
                if (!hasOwn(elements[mType].reactions, target)) continue;
                if (hasOwn(elements.oat_milk.reactions, target)) continue;
                elements.oat_milk.reactions[target] =
                    copyReaction(elements[mType].reactions[target], mType);
            }
        }

        // 2. Copy reactions defined on OTHER elements (like coffee, flour, chocolate, human, etc.)
        for (let elemName in elements) {
            if (!hasOwn(elements, elemName)) continue;
            if (elemName === "oat_milk") continue;
            let el = elements[elemName];
            if (!el.reactions || !hasOwn(el.reactions, mType)) continue;
            if (hasOwn(el.reactions, "oat_milk")) continue;
            el.reactions["oat_milk"] =
                copyReaction(el.reactions[mType], mType);
        }
    });
});

const baseMetals = ["iron", "copper", "gold", "silver", "tin", "lead", "mercury", "titanium", "zinc", "nickel", "aluminium", "tungsten", "gallium"];

elements.transmuter = {
    color: "#bf8040",
    behavior: behaviors.POWDER,
    category: "land",
    state: "solid",
    density: 2000,
    hardness: 0.5,
    breakInto: ["iron", "copper", "gold", "silver", "tin", "lead", "mercury", "titanium", "zinc", "nickel", "aluminium", "tungsten", "gallium"],
    tick: function(pixel) {
        const target = baseMetals[Math.floor(Math.random() * baseMetals.length)];
        changePixel(pixel, target);
    }
};

// RUINS
elements.ruin_bricks = {
    color: "#9a16a7",
	buttonColor: ["#c91ab1","#9a16a7","#7a106c"],
	colorPattern: textures.BRICK,
	colorKey: {
		"l": "#c91ab1",
		"r": "#9a16a7",
		"d": "#7a106c",
		"w": "#210225"},
    behavior: behaviors.WALL,
    category: "undertale",
    breakInto: "brick_rubble",
    breakIntoColorMultiplier: [0.7, 0.7, 0.7],
    stateHigh: "molten_brick",
    tempHigh: 1540,
    density: 1650,
}
elements.fallen_leaves = {
    color: ["#d43108", "#e2451e"],
    category: "undertale",
    behavior: [
        "XX|XX|XX",
        "XX|XX|XX",
        "M1%20|M1%20|M1%20",
    ],
	tempHigh: 200,
	stateHigh: "fire",
	burn:85,
	burnTime:45,
    density: 100,
    desc: "You could say they've... Fallen Down...",
}
// SNOWDIN

// WATERFALL
elements.wetslate = {
    color: ["#311c7c", "#311c7c", "#503b9c"],
    category: "undertale",
    behavior: behaviors.WALL,
    tempHigh: 700,
    stateHigh: ["magma", "steam"],
    breakInto: "rock",
    breakIntoColorMultiplier: [0.6, 0.6, 0.8],
    temp: 15,
    density: 2650,
}

//thanks to alice for this color code
function _lerp(start,end,whereBetween) {
	return (start * (1 - whereBetween)) + (end * whereBetween)
}

elements.labradorite = {
	color: "#050505",
    buttonColor: ["#000000", "#00ffff"],
	properties: {
		offset: null,
        twinkles: null
	},
	tick: function(pixel) {
        pixel.twinkles ??= Math.random()
        if(pixel.twinkles < 0.05){
            pixel.offset ??= Math.floor(Math.random() * 200) 
		let value = Math.sin((pixelTicks + pixel.offset) * Math.PI / 100); 
		value = (value + 1) / 2;
		
		let colorPart = Math.max(0, 
						Math.min(255, 
						Math.round(_lerp(0,255,value)))) 
		pixel.color = "#00" + colorPart.toString(16).padStart(2,"0").repeat(2)
        }
	},
	behavior: behaviors.WALL,
	density: 2660,
    tempHigh: 700,
    stateHigh: ["magma", "steam"],
    breakInto: ["gravel", "steam"],
    temp: 15,
    category: "undertale",
}
elements.echo_seed = {
    color: ["#55ddd6"],
    behavior: [
		"XX|M2%1.5|XX",
		"XX|L2:echo_flower AND C2:echo_pistil%30|XX",
		"XX|M1|XX"
	],
	tick: behaviors.SEEDRISE,
	tempHigh: 100,
	stateHigh: "dead_plant",
	burn:50,
	burnTime:20,
	breakInto: null,
	category: "undertale",
	density: 1400,
	seed: true,
    cooldown: defaultCooldown
}
elements.echo_flower = {
    color: "#00ffff",
    behavior: behaviors.WALL,
    category: "undertale",
    breakInto: "dead_plant",
    tempHigh: 100,
	stateHigh: "dead_plant",
    burn: 15,
	burnTime: 60,
	burnInto: "dead_plant",
    density: 1000,
}
elements.echo_pistil = {
    color: "#076b6b",
    behavior: [
        "CR:pulse%0.05|CR:echo_flower|CR:pulse%0.05",
        "CR:echo_flower|XX|CR:echo_flower",
        "XX|CR:echo_flower|XX",
    ],
    category: "undertale",
    tempHigh: 100,
	stateHigh: "dead_plant",
	burn: 50,
	burnTime: 20,
    hidden: true,
    movable: false,
    density: 1000,
}
// HOTLANDS
elements.red_quartzite = {
    color: ["#bd2c00", "#922301", "#bd2c00", "#922301", "#e95d00"],
    category: "undertale",
    behavior: behaviors.WALL,
    tempHigh: 2000,
    stateHigh: "magma",
    breakInto: "basalt",
    breakIntoColorMultiplier: [0.3, 0.3, 0.3],
    temp: 35,
    density: 2600,
}
// CORE

// MISC
elements.golden_flower = {
    color: ["#f5c118", "#fce410"],
    behavior: [
        "XX|XX|XX",
        "XX|XX|XX",
        "M1%30|M1%30|M1%30",
    ],
    category: "undertale",
    tempHigh: 200,
	stateHigh: "fire",
	burn: 55,
	burnTime: 45,
    density: 100,
    breakInto: "dead_plant",
    desc: "Great for breaking your falls",
}
elements.temmie_flakes = {
    color: ["#ff0000", "#c57b36", "#fc902b", "#f1f131", "#61c5e4"],
    category: "undertale",
    behavior: behaviors.POWDER,
    density: 300,
    temp: 20,
    breakInto: null,
    tempHigh: 500,
    stateHigh: ["ash", "fire", "smoke"],
    isFood: true,
    burn: 15,
	burnTime: 30,
	burnInto: "smoke",
}
elements.butterscotch_pie = {
    color: ["#9c5a1d", "#d1903b"],
    category: "undertale",
    behavior: behaviors.POWDER,
    density: 600,
    temp: 25,
    breakInto: null,
    tempHigh: 800,
    stateHigh: ["ash", "fire", "smoke", "ash"],
    isFood: true,
    burn: 15,
	burnTime: 60,
	burnInto: "ash",
}
elements.determination = {
    color: "#912d2d",
    category: "undertale",
    behavior: behaviors.LIQUID,
    density: 1717,
    viscosity: 1000,
    reactions: {
        "monster": { elem1:null, chance:0.1 },
        "molten_monster": { elem1:null, chance: 0.5},
    },
}
elements.dog = {
    color: "#efefef",
    category: "undertale",
    behavior: [
        "XX|XX|XX",
        "M2%10|XX|M2%10",
        "M2|M1|M2",
    ],
    density: 6666666,
    breakInto: ["blood", "blood", "meat"],
}
elements.artifact = {
    color: "#f30000",
    category: "undertale",
    behavior: [
        "XX|XX|XX",
        "CR:dog%1|XX|CR:dog%1",
        "XX|M1|XX",
    ],
    density: 77777,
    reactions: {
        "dog": { elem1:null, chance:30 },
    },
}
elements.monster = {
    color: "#ffffff",
    category: "undertale",
    behavior: behaviors.WALL,
    density: 6666,
    reactions: {
        "determination": { elem1:"molten_monster", chance:0.1 },
    },
    breakInto: "dust",
    breakIntoColorMultiplier: [0.8, 0.8, 0.8],
}
elements.molten_monster = {
    color: "#f0f0f0",
    category: "undertale",
    behavior: behaviors.LIQUID,
    density: 7000,
    viscosity: 5000,
    breakInto: "dust",
    breakIntoColorMultiplier: [0.8, 0.8, 0.8],
    hidden: true,
}
elements.barrier = {
    color: ["#ffffff"],
    buttonColor: ["#ffffff", "#888888", "#000000"],
    tick: function(pixel) {
        let value = Math.sin(pixelTicks * Math.PI / 100); 
		value = (value + 1) / 2;
		
		let colorPart = Math.max(0, 
						Math.min(255, 
						Math.round(_lerp(0,255,value)))) 
		pixel.color = "#" + colorPart.toString(16).padStart(2,"0").repeat(3)
        },
    behavior: behaviors.WALL,
    category: "undertale",
    insulate: true,
	hardness: 1,
    density: 777777777,
}
// SOULS
elements.determination_soul = {
    color: "#ff0000",
    category: "undertale",
    behavior: [
        "M2%10|M1%10|M2%10",
        "M1%10|XX|M1%10",
        "M2%10|M1%10|M2%10",
    ],
    state: "gas",
    density: 6666,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.bravery_soul = {
    color: "#ff7b00",
    category: "undertale",
    behavior: [
        "M2|M1|M2",
        "M1|XX|M1",
        "M2|M1|M2",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.justice_soul = {
    color: "#ffff00",
    category: "undertale",
    behavior: [
        "M2%0.25|M1%10|M2%0.25",
        "M1%50|XX|M1%50",
        "M2%0.25|CR:bullet%2 AND M1%10|M2%0.25",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.kindness_soul = {
    color: "#00ff00",
    category: "undertale",
    behavior: [
        "M2%10 AND CR:bless%1|M1%50|M2%10 AND CR:bless%1",
        "M1%50|XX|M1%50",
        "M2%10 AND CR:bless%1|M1%50|M2%10 AND CR:bless%1",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.patience_soul = {
    color: "#00ffff",
    category: "undertale",
    behavior: [
        "XX|M1%5|XX",
        "M1%5|XX|M1%5",
        "XX|M1%5|XX",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.integrity_soul = {
    color: "#0000ff",
    category: "undertale",
    behavior: [
        "M2%10 AND M1%1|M2%10 AND M1%5|M2%10 AND M1%1",
        "M2%20 AND M1%5|XX|M2%20 AND M1%5",
        "M1%60|M1%60|M1%60",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.perseverance_soul = {
    color: "#d400ff",
    category: "undertale",
    behavior: [
        "XX|M2|XX",
        "M1%80|XX|M1%80",
        "XX|M2|XX",
    ],
    state: "gas",
    density: 6500,
    cooldown: defaultCooldown,
    maxSize: 1,
}
elements.bullet = {
    color: "#ffff00",
    category: "undertale",
    tick: function(pixel) {
		for (var i=0; i<3; i++) {
			if (!tryMove(pixel, pixel.x, pixel.y+1)) {
				if (!isEmpty(pixel.x, pixel.y+1,true)) {
					var newPixel = pixelMap[pixel.x][pixel.y+1];
					if (newPixel.element === "bullet") { break; }
					if (elements[newPixel.element].state == "solid" || !elements[newPixel.element].state) {
						if (Math.random() > (elements[newPixel.element].hardness || 0)) {
							if (isBreakable(newPixel)) {
								breakPixel(newPixel);
							}
							else {
								deletePixel(newPixel.x, newPixel.y);
							}}}}
				deletePixel(pixel.x,pixel.y);
				break;
			}}
		doHeat(pixel)},
    density: 666666,
    hidden: true,
}
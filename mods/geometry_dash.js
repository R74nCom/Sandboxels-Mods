/* THANKS FOR PLAYING!!!!! */
elements.mana_orbs = {
    color:["#34b4eb","#005cb3"],
    behavior: behaviors.POWDER,
    category: "geometryDash",
    state: "solid",
    stateHigh: "molten_gold",
    tempHigh: 1064,
};
elements.cube = {
    color:["#ffc800","#00a6ff"],
    category: "geometryDash",
    behavior: [
        "M2%1|XX|M2%1",
        "M2%10|XX|M2%10",
        "XX|M1|XX",
    ],
    breakInto: "blood",
    reactions: {
		"wave_portal": { elem1: "wave" },
        "ball_portal": {elem1: "gdball"}
	},
    stateHigh: "ash",
    tempHigh: 250,
};
elements.spike = {
    color:["#2d3133"],
    category: "geometryDash",
    behavior: behaviors.POWDER,
    alias:"the destroyer of worlds",
     reactions: {
		"cube": { elem1: "pop", elem2: "blood" },
		"gdball": { elem1: "pop", elem2: "blood" } ,
		"wave": { elem1: "pop", elem2: "blood" }
     },
};
elements.wave_portal = {
    color:["#03a5fc"],
    category:"geometryDash",
};
elements.wave={
    color:["#ffc800","#00a6ff"],
    behavior: behaviors.FLY,
    hidden: true,
    category:"geometryDash",
    breakInto: "blood",
    desc: "EVERYONE'S MOST FAVOURITE GAMEMODE!!! literally, 70% of gd players are wave carried",
    reactions: {
		"cube_portal": { elem1: "cube" },
        "ball_portal": { elem1: "gdball"}
	},
    stateHigh: "ash",
    tempHigh: 250,
};
elements.cube_portal = {
    color:["#00f518"],
    category:"geometryDash",
};
elements.gdball = {
    color:["#ffc800","#00a6ff"],
    category:"geometryDash",
    behavior:[
    ["XX","XX","XX"],
    ["XX","XX","XX"],
    ["XX","M1 AND BO","XX"],    
],
    desc: "this is my favorite gamemode in gd, im built different >:D",
    breakInto: "blood",
    hidden: true,
     reactions: {
		"cube_portal": { elem1: "cube" },
        "wave_portal": { elem1: "wave"}
	},
    stateHigh: "ash",
    tempHigh: 250,
};
elements.ball_portal={
    color:["#ff230a"],
    category:"geometryDash",
};
elements.nerf={
    color:["#d61c0f"],
    behavior: behaviors.DGAS,
    category:"geometryDash",
    state: "gas",
};
elements.buff={
    color:["#62ff59"],
    behavior: behaviors.DGAS,
    category:"geometryDash",
    state: "gas",
};
elements.unrated = {
    color:["#808080"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
 reactions: {
		"rate": { elem1: "insane" },
	},
    stateHigh: "ash",
    tempHigh: 2013
};
elements.rate={
    color:["#ffd52f"],
    behavior: behaviors.DGAS,
    alias:"Robtop's almighty superpower",
    category: "geometryDash",
    state: "gas"
};

elements.extreme_demon={
    color:["#6a0000"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "silent_demon" },
        "nerf": { elem1: "insane_demon" },
        "blood": { elem1: "bloodbath" },
        "mindcap": {elem1: "orbit"}
	},
    desc:"bloodbath is easy, i dare you to beat it in 10 attempts",
    hidden:true,
    stateHigh: "TON618",
    tempHigh: 618
};

elements.bloodbath={
    color:["#420000"],
    state:"liquid",
    behavior:behaviors.LIQUID,
    desc:"AURORA AURORA I BEAT BLOODBATH LETS GOO GGGGGGG!!!",
    category:"geometryDash",
    viscosity:2000,
    stain:0.02,
    density:1000,
    burning:true,
    burn:0.000001,
    burnTime:50000000,
    temp:500,
    hidden:true
    // bloodbath burns because it's a hell themed legacy extreme
}
elements.insane_demon={
    color:["#aa0000"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "extreme_demon" },
        "nerf": { elem1: "demon" },
        "wave": {elem1: "denouement"}
	},
    hidden:true
};

elements.demon={
    color:["#c71b1b"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "insane_demon" },
        "nerf": { elem1: "medium_demon" },
	},
    hidden:true
};
elements.medium_demon={
    color:["#e400c2"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "demon" },
        "nerf": { elem1: "easy_demon" },
	},
    hidden:true
};

elements.easy_demon={
    color:["#6d22d6"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "medium_demon" },
        "nerf": { elem1: "insane" },
	},
    hidden:true
};

elements.insane={
    color:["#f200ff"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "easy_demon" },
        "nerf": { elem1: "harder" },
	},
    hidden:true
};
elements.harder={
    color:["#ff0800"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "insane" },
        "nerf": { elem1: "hard" },
	},
    hidden:true
};
elements.hard={
    color:["#fff200"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "harder" },
        "nerf": { elem1: "normal" },
	},
    hidden:true
};
elements.normal={
    color:["#00e30b"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "hard" },
        "nerf": { elem1: "easy" },
	},
    hidden:true,
    stateHigh:"fire",
    tempHigh:2013,
    desc:"FIRE IN THE HOLEEEEE!!!"
};
elements.easy={
    color:["#0088ff"],
    behavior: behaviors.STURDYPOWDER,
    category: "geometryDash",
    reactions: {
		"buff": { elem1: "normal" },
	},
    hidden:true,
    desc:"WATER ON THE HILLLLLL!!",
    stateHigh:"steam",
};

elements.silent_demon={
    color:["#1f1f1f","#de1616"],
    desc:"You sure you wanna beat TON 618???? There's no going back now so you cant nerf it.",
    alias:"impossible demons",
    category:"geometryDash",
    behavior:behaviors.POWDER,
    hidden:true,
    reactions: {
		"bone": { elem1: "death_corridor" },
},
};

elements.mindcap={
    color:["#87601e"],
    desc:"doesn't do anything. he's just a pyramid who likes orbit and every end",
    behavior:behaviors.POWDER,
    stateHigh:"molten_brick",
    tempHigh:1540,
    category:"geometryDash",
};
elements.orbit={
    color:["#fff200","#58e9ff","#fe20dc","#00e30b","#ff0800","#232323"],
    behavior:behaviors.POWDER,
    alias:"ORBS",
    stateHigh:"explosion",
    tempHigh:500,
    category:"geometryDash",
    hidden:true
};
elements.TON618={
    color:["#57636e"],
    behavior: behaviors.DELETE,
    category:"geometryDash",
    stateHigh: "void",
    tempHigh: 1236,
};
elements.denouement={
    color:["#58458d","#6944cf"],
    behavior: behaviors.POWDER,
    category:"geometryDash",
    desc:"those wave frame perfects are there to make this a demon",
    reactions: {
		"easy": { elem1: "retray" },
},
    stateHigh: "ash",
    tempHigh: "2024"
};
elements.dual_portal={
    color: ["#ff772e"],
    behavior: [
    "XX|XX|XX",
    "XX|XX|XX",
    "XX|CF:cube,gdball,wave%50|XX",
],
    alias:"Mulpan's arch-enemy",
    category:"geometryDash"
};
elements.retray={ //retray's colors are similar to cell
    color: ["#33ff00","#aaff00","#eaff00"],
    behavior: behaviors.STURDYPOWDER,
    stateHigh: "ash",
    tempHigh: "2016.5",
    category:"geometryDash",
    desc:"this level is ez than stereo madness"
}
elements.death_corridor={
    color: ["#868686"],
    behavior: behaviors.SUPPORT,
    category:"geometryDash",
    desc: "my favourite level in the whole game",
    hidden:true,
    stateHigh: "magma",
    tempHigh: "5000"
}
//this is my first time making a mod so i don't know how to make other gamemodes and speed portals//
//also i made this mod bcz i thought a gd mod would be cool and nobody's talked bout it//

//created by cyan//
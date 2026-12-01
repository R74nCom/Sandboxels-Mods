/* The b's amazing general mod (bAGM)
Ver. 1.01
(EN) Notes: 
    - Comment language is inconsistent (sometimes English, sometimes Polish)
    - Math elements, due to overusing the renderer, are horribly optimized
    - Is music module doing the same thing as note_block.js and note_block_advanced.js?
    - I need someone that could challenge himself to make some music in this
(PL) Notki: 
    - Język komentarzy jest niespójny (czasami angielski, czasami polski)
    - Elementy z działu matematyki są okropnie niezoptymalizowane poprzez nadużywanie renderera
    - Czy moduł muzyczny robi to samo, co note_block.js i note_block_advanced.js?
    - Potrzebowałbym kogoś, kto chciałby spróbować zrobić w tym jakąś melodię
*/
// config
func_prec = 1, // wielkość funkcji względem osi Y | DEAFULT: 3, but 1 is the most accurate
mmodule_volume = 0.03 // volume
funcs = ["sine", "cosine", "sqrt", "cbrt", "x"] // holder for remove all funcs tool
categories = ["b_general_mod-math", "b_general_mod-magical", "b_general_mod-music"] // modules
songs = { // thank god the IDE allows me to collapse this thing
    "test01": function() {
        play(notes.E, 0.1)
        // pause 0.1
        play(notes.E, 0.1, 0.2)
        play(notes.C, 0.2, 0.3)
        // pause 0.1
        play(notes.E, 0.2, 0.6)
        play(notes.E, 0.2, 0.8)
        play(notes.C, 0.2, 1)
        // pause 0.1
        play(notes.E, 0.1, 1.3)
        // pause 0.1
        play(notes.E, 0.1, 1.5)
        play(notes.C, 0.2, 1.7)
        // pause 0.1
        play(notes.F, 0.1, 2)
        // pause 0.1
        play(notes.E, 0.2, 2.2)
        play(notes.E, 0.2, 2.4)
        play(notes.C, 0.2, 2.6)
    },
    "test02": function() {
        play(notes.C, 0.2, 0)
        play(notes.D, 0.2, 0.2)
        play(notes.E, 0.2, 0.4)
        play(notes.F, 0.2, 0.6)
        play(notes.G, 0.2, 0.8)
        play(notes.A, 0.2, 1)
        play(notes.H, 0.2, 1.2)
        play(notes.C2, 0.2, 1.4)
    }
}
// the math part
renders = {
    sine: function(pixel) {
        let a = 0
        for (let c = 1; c < width*2; c++) {
            let b = func_prec * Math.sin(a / func_prec)
            drawSquare(ctx, pixel.color, a, b+pixel.y)
            a += 0.5
        }
    },
    cosine: function(pixel) {
        let a = 0
        for (let c = 1; c < width*2; c++) {
            let b = func_prec * Math.cos(a / func_prec)
            drawSquare(ctx, pixel.color, a, b+pixel.y)
            a += 0.5
        }
    },
    square_root: function(pixel) {
        let a = 0
        for (let c = 1; c < width*2; c++) {
            let b = -func_prec * Math.sqrt(a / func_prec)
            drawSquare(ctx, pixel.color, a, b+pixel.y)
            a += 0.5
        }
    },
    cube_root: function(pixel) {
        let a = 0
        for (let c = 1; c < width*2; c++) {
            let b = -func_prec*(Math.cbrt(a))
            drawSquare(ctx, pixel.color, a, b+pixel.y)
            a += 0.5
        }
    },
    x: function(pixel) {
        let a = 0
        for (let c = 1; c < width*2; c++) {
            drawSquare(ctx, pixel.color, a+pixel.x, height-a)
            a += 0.5
        }
    },
}
elements.remove_funcs = {
    color: ["#af0000", "#000000","#af0000", "#000000","#af0000", "#000000",],
    category: "edit",
    name: "Remove All Functions",
    desc: "Removes all functions from the canvas",
    tool: function() { // copied from delete_all_of_element.js; modified slightly for this specific use
		for (var i = 0; i <= width; i++) {
			for (var j = 0; j <= height; j++) {
				if (!isEmpty(i,j,true)) {
				    if(funcs.includes(pixelMap[i][j].element)) {
				    	deletePixel(i,j)
				    }
				}
			}
		}
	},
}
elements.sine = {
    color: "#af0000",
    state: "solid",
    category: categories[0],
    behavior: behaviors.WALL,
    customColor: true,
    forceSaveColor: true,
    maxSize: 1,
    grain: 0,
    name: "sin(x)", // 3sin(x) in reality; standalone sine has too small of a difference between values
    renderer: renders.sine,
    desc: "Draws out a sine on the canvas.",
}
elements.cosine = {
    color: "#af0000",
    state: "solid",
    category: categories[0],
    behavior: behaviors.WALL,
    maxSize: 1,
    customColor: true,
    forceSaveColor: true,
    name: "cos(x)",
    renderer: renders.cosine,
    desc: "Draws out a cosine on the canvas."
}
elements.sqrt = {
    color: "#af0000",
    state: "solid",
    category: categories[0],
    behavior: behaviors.WALL,
    customColor: true,
    forceSaveColor: true,
    maxSize: 1,
    name: "√x",
    renderer: renders.square_root,
    desc: "Draws out √x on the canvas."
}
elements.cbrt = {
    color: "#af0000",
    state: "solid",
    category: categories[0],
    behavior: behaviors.WALL,
    customColor: true,
    forceSaveColor: true,
    name: "∛x",
    maxSize: 1,
    renderer: renders.cube_root,
    desc: "Draws out ∛x on the canvas."
}
elements.x = {
    color: "#af0000",
    state: "solid",
    category: categories[0],
    behavior: behaviors.WALL,
    customColor: true,
    forceSaveColor: true,
    maxSize: 1,
    name: "x",
    renderer: renders.x,
    desc: "Draws out f(x) on the canvas."
}
// the normal part
elements.diode = {
    color: "#ff0000",
    behavior: behaviors.WALL,
    category: "machines",
    state: "solid",
    glow: true,
    conduct: 1,
    breakInto: "glass_shard",
    grain: 0,
    tick: function(pixel) {
        if (pixelTicks % 60 <= 30) { // tick 0-29 zapalone, 30-59 zgaszone
            pixel.color = "#ff0000"
            pixel.glow = true
        } else {
            pixel.color = "#303030"
            pixel.glow = false
        }
    },
}
elements.dirt_bomb = {
    color: "#674b28",
    category: "weapons",
    behavior: [
        ["XX","XX","XX"],
        ["XX","XX","XX"],
        ["XX","M1 AND EX:10>dirt","XX"]
    ],
    state: "solid",
    desc: "Dirty! Creates dirt upon exploding."
}
elements.powdered_water = {
    color: "#37e6f6",
    category: "powders",
    behavior: behaviors.POWDER,
    state: "solid",
    reactions: {
        "water": {elem1:"water", elem2: "water"},
        "salt_water": {elem1:"salt_water", elem2: "salt_water"},
        "sugar_water": {elem1:"sugar_water", elem2: "sugar_water"},
        "seltzer": {elem1:"foam", elem2: "water"},
        "dirty_water": {elem1:"dirty_water", elem2: "water"},
        "pool_water": {elem1:"pool_water", elem2: "pool_water"},
    },
    desc: "Powdered water! Just add water!"
}
// magic module
magical_reactions = { // 110 line behemoth containing all of the mana powder and mana water reactions
    // land category
    "water": {elem1: null, elem2: "b_mana_water", chance:0.05},
    "salt_water": {elem1: null, elem2: "b_mana_water",chance:0.05},
    "sugar_water": {elem1: null, elem2: "b_mana_water",chance:0.05},
    "seltzer": {elem1: null, elem2: "b_mana_water",chance:0.05},
    "dirty_water": {elem1: null, elem2: "water"},
    "pool_water": {elem1: null, elem2: "b_mana_water",chance:0.05},
    "mud": {elem1: null, elem2: "dirt"},
    "wet_sand": {elem1: null, elem2: "sand"},
    "rock": {elem1: null, elem2: "b_magical_stone"},
    "rock_wall": {elem1: null, elem2: "b_magical_stone"},
    "mudstone": {elem1: "mud", elem2: "rock"},
    "packed_sand": {elem1: null, elem2: "sand", chance: 0.10},
    "packed_snow": {elem1: null, elem2: "snow", attr2: {temp: -40}},
    "mycelium": {elem1: "mushroom_spore"},
    "sand": {elem1: null, elem2: "color_sand"},
    // liquids category
    "slush": {elem1: null, elem2: "snow"},
    "magma": {elem1: null, elem2: "basalt"},
    "lamp_oil": {elem1: null, elem2: "oil"},
    "foam": {elem1: "explosion", elem2: "explosion"},
    "acid": {elem1: null, elem2:"neutral_acid"},
    "neutral_acid": {elem1: "b_wasted_mana_powder", elem2: "b_wasted_mana_water"},
    "soda": {elem1: "mana_water", elem2: "foam"},
    "melted_wax": {elem1: null, elem2: "wax"},
    "juice": {elem1: "b_mana_water", elem2: "grape"},
    "chocolate_milk": {elem1: null, elem2: "milk"},
    "cream": {elem1: null, elem2: "ice_cream"},
    "nut_milk": {elem1: null, elem2: "nut_oil"},
    "dye": {elem1: null},
    "blood": {elem1:"n_explosion"},
    "tea": {elem1: null, elem2: "coffee"},
    "coffee": {elem1: null, elem2: "tea"},
    "caramel": {elem1: "caramel", elem2: "caramel"},
    "ketchup": {elem1: null, elem2: "mayo"},
    "mayo": {elem1: null, elem2: "ketchup"},
    // powders category
    "charcoal": {elem1: null, elem2: "diamond"},
    "sawdust": {elem1: null, elem2: "plant"},
    "copper_sulfate": {elem1: "copper", elem2: "sulfur"},
    "uranium": {elem1: null, elem2: "radiation"},
    "gold_coin": {elem1: null, elem2: "molten_gold"},
    "oxidized_copper": {elem1: null, elem2: "copper"},
    "glass_shard": {elem1: null, elem2: "glass"},
    "brick_rubble": {elem1: null, elem2: "brick"},
    "baked_clay": {elem1: null, elem2: "brick"},
    "clay_shard": {elem1: null, elem2: "baked_clay"},
    "porcelain_shard": {elem1: null, elem2: "porcelain"},
    "color_sand": {elem1:null, elem2:"sand"},
    // solids category
    "rad_glass": {elem1:null, elem2: "glass"},
    "stained_glass": {elem1:null, elem2: "glass"},
    "glass": {elem1:null, elem2: "stained_glass"},
    "ruins": {elem1: null, elem2: "rock_wall"},
    "gold": {elem1:null, elem2: "gold_coin"},
    "steel": {elem1:null, elem2:"galvanized_steel"}, // Galvanized Square Steel With Eco-friendly Wood Veneers And Screws Borrowed From Aunt™
    "rose_gold": {elem1: "purple_gold", elem2: "blue_gold"},
    "purple_gold": {elem1: "blue_gold", elem2: "rose_gold"},
    "blue_gold": {elem1: "rose_gold", elem2: "purple_gold"},
    "dry_ice": {elem1: null, elem2: "ice"},
    "ice": {elem1: null, elem2: "dry_ice"},
    "lead": {elem1: null, elem2: "b_mana_metal"},
    "tin": {elem1: null, elem2: "b_mana_metal"},
    "nickel": {elem1: null, elem2: "b_mana_metal"},
    "iron": {elem1: null, elem2: "b_mana_metal"},
    "aluminum": {elem1: null, elem2: "b_mana_metal"},
    "tungsten": {elem1: null, elem2: "b_mana_metal"},
    "electrum": {elem1: null, elem2: "b_mana_metal"},
    // weapons
    "c4": {elem1: "fire"},
    // gases
    "bubble": {elem1: null, elem2: "water"},
    "steam": {elem1: null, elem2: "water"},
    "acid_gas": {elem1: null, elem2: "acid"},
    "poison_gas": {elem1: null, elem2: "poison"},
    "cyanide_gas": {elem1: null, elem2: "cyanide"},
    "rain_cloud": {elem1: null, elem2: "cloud"},
    "snow_cloud": {elem1: null, elem2: "cloud"},
    "hail_cloud": {elem1: null, elem2: "cloud"},
    "thunder_cloud": {elem1: null, elem2: "cloud"},
    "acid_cloud": {elem1: null, elem2: "cloud"},
    "sandstorm": {elem1: "sand", elem2: "cloud"},
    "pyrocumulus": {elem1: null, elem2: "cloud"},
    "rad_cloud": {elem1: null, elem2: "cloud"},
    "rad_steam": {elem1: null, elem2: "radiation"},
    "cloud": {elem1: "water", elem2: "water"},
    // food
    "meat": {elem1: null, elem2: "cooked_meat"},
    "rotten_meat": {elem1: null, elem2: "meat"},
    "cured_meat": {elem1: null, elem2: "meat"},
    "cooked_meat": {elem1: "steam", elem2: "meat"},
    "frozen_meat": {elem1: null, elem2: "meat"},
    "salt": {elem1: null, elem2: "sugar"},
    "sugar": {elem1: null, elem2: "salt"},
    "egg": {elem1: null, elem2: "bird"},
    "yolk": {elem1: null, elem2: "egg"},
    "hard_yolk": {elem1: null, elem2: "yolk"},
    "butter": {elem1: null, elem2: "milk"},
    "cheese": {elem1: null, elem2: "milk"},
    "rotten_cheese": {elem1: null, elem2: "cheese"},
    "cheese_powder": {elem1: null, elem2: "cheese"},
    "chocolate_powder": {elem1: null, elem2: "chocolate"},
    "herb": {elem1: null, elem2: "lettuce", chance:0.2},
    "tomato": {elem1: null, elem2: "ketchup"},
    "sauce": {elem1: "explosion", elem2: "explosion"},
    "corn": {elem1: null, elem2: "popcorn"},
    "potato": {elem1: null, elem2: "baked_potato"},
    "baked_potato": {elem1: null, elem2: "potato"},
    "mashed_potato": {elem1: null, elem2: "potato"},
    "yeast": {elem1: null, elem2: "bread"},
    "crumb": {elem1: null, elem2: "bread"},
    "coffee_bean": {elem1: null, elem2: "coffee"},
    "coffee_ground": {elem1: null, elem2: "coffee"},
    "nut": {elem1: null, elem2: "b_magical_nut"},
    "frozen_yogurt": {elem1: null, elem2: "ice_cream"},
    "ice_cream": {elem1: null, elem2: "icing"},
    "grape": {elem1: null, elem2: "b_mana_fruit"},
}
elements.b_mana_powder = { // playing too much minecraft Manametal Mod recently
    color: "#9cf7f2",
    category: categories[1],
    state: "solid",
    behavior: behaviors.POWDER,
    desc: "A magical powder. Nothing more.",
    name: "Mana Powder",
    grain: 5,
    fireColor: "#3da9ce",
    reactions: magical_reactions
}
elements.b_mana_water = {
    color: "#9cf7f2",
    category: categories[1],
    state: "liquid",
    behavior: behaviors.LIQUID,
    name: "Mana Water",
    desc: "Mana Powder, but liquid.",
    hidden: true,
    reactions: magical_reactions,
}
// mana water specifics
elements.b_mana_water.reactions["water"] = {elem1: "b_mana_water", elem2: "b_mana_water",chance:0.01}
elements.b_mana_water.reactions["salt_water"] = {elem1: "b_mana_water", elem2: "b_mana_water",chance:0.01}
elements.b_mana_water.reactions["sugar_water"] = {elem1: "b_mana_water", elem2: "b_mana_water",chance:0.01}
elements.b_mana_water.reactions["seltzer"] = {elem1: "b_mana_water", elem2: "b_mana_water",chance:0.01}
elements.b_mana_water.reactions["pool_water"] = {elem1: "b_mana_water", elem2: "b_mana_water",chance:0.01}
elements.b_wasted_mana_powder = {
    color: "#74b5b1",
    category: categories[1],
    state: "solid",
    behavior: behaviors.POWDER,
    desc: "Used up or lost all of its magical power.",
    name: "Wasted Mana Powder",
    grain: 5,
}
elements.b_wasted_mana_water = {
    color: "#74b5b1",
    category: categories[1],
    state: "liquid",
    behavior: behaviors.LIQUID,
    name: "Wasted Mana Water",
    desc: "Used up or lost all of its magical power.",
    hidden: true,
}
elements.b_magical_stone = {
    color: "#4f6766",
    category: categories[1],
    state: "solid",
    behavior: behaviors.WALL,
    hidden: true,
    name: "Magical Rock",
    breakInto: "b_mana_powder",
    reactions: {},
}
elements.b_magical_nut = {
    color: ["#65d674","#57c979","#47b56f","#388f4f"],
	behavior: behaviors.POWDER,
	tempHigh: 600,
	stateHigh: "light",
	burn: 25,
	burnInto: ["light","liquid_light"],
	breakInto: ["b_mana_fruit",null,"b_mana_powder"],
	category: categories[1],
	state: "solid",
	density: 500,
	isFood: true,
    name: "Magic Nut",
    hidden: true,
}
elements.b_mana_fruit = {
    color: "#1a70da",
    name: "Aneumoniy",
    behavior: behaviors.POWDER,
    category: categories[1],
    breakInto: "b_mana_water",
    state: "solid",
    isFood: true,
    hidden: true
}
elements.b_mana_metal = {
    color: "#3ea4cc",
    buttonColor: ["#3ea4cc", "#ffffff", "#3ea4cc", "#ffffff", "#3ea4cc"],
    state: "solid",
    category: categories[1],
    name: "Mana Metal",
    behavior: behaviors.WALL,
    behaviorOn: [
        "XX|CR:light|XX",
        "CR:light|XX|CR:light",
        "XX|CR:light|XX"
    ],
    conduct: 1,
    tempHigh: 1200,
    stateHighName: "Molten Mana Metal",
    stateHighColor: "#eac25c",
}
// musical
var context = new (window.AudioContext || window.webkitAudioContext)()
beh_del_itself = [["XX","XX","XX"],["XX","DL","XX"],["XX","XX","XX"]]
notes = {
    "C": 523.25,
    "Cb": 554.37,
    "D": 587.33,
    "Db": 622.25,
    "E": 659.26,
    "F": 698.46,
    "Fb": 739.99,
    "G": 783.99,
    "Gb": 830.61,
    "A": 880,
    "Ab": 932.33,
    "H": 987.77,
    "C2": 1046.5,
}
async function play(freq, length, offset=0, vol_add=0, type="sine") {
    let osc = context.createOscillator()
    let volume = context.createGain()

    volume.gain.value = mmodule_volume + vol_add // 0 do 1, chociaż dopiero wartości poniżej 0.1 są znośne
    osc.connect(volume)
    volume.connect(context.destination)

    osc.type = type; // sine, square, sawtooth, triangle
    osc.frequency.value = freq;
    osc.connect(context.destination)

    osc.start(context.currentTime + offset) // "+ offset)" why? because it is going to all play simultaneously
    osc.stop(context.currentTime + length + offset) // czas
}
elements.bm_C = {
    color: "#ff0000",
    category: categories[2],
    behavior: beh_del_itself,
    name: "C",
    onSelect: function(pixel) {
        play(notes.C, 0.5)
        selectElement("sand")
    }
}
elements.bm_Cb = {
    color: "#ff8800",
    category: categories[2],
    behavior: beh_del_itself,
    name: "C#",
    onSelect: function(pixel) {
        play(notes.Cb, 0.5)
        selectElement("sand")
    }
}
elements.bm_D = {
    color: "#ffff00",
    category: categories[2],
    behavior: beh_del_itself,
    name: "D",
    onSelect: function(pixel) {
        play(notes.D, 0.5)
        selectElement("sand")
    }
}
elements.bm_Db = {
    color: "#00ff00",
    category: categories[2],
    behavior: beh_del_itself,
    name: "D#",
    onSelect: function(pixel) {
        play(notes.Db, 0.5)
        selectElement("sand")
    }
}
elements.bm_E = {
    color: "#00ff88",
    category: categories[2],
    behavior: beh_del_itself,
    name: "E",
    onSelect: function(pixel) {
        play(notes.E, 0.5)
        selectElement("sand")
    }
}
elements.bm_F = {
    color: "#00ffff",
    category: categories[2],
    behavior: beh_del_itself,
    name: "F",
    onSelect: function(pixel) {
        play(notes.F, 0.5)
        selectElement("sand")
    }
}
elements.bm_Fb = {
    color: "#0000ff",
    category: categories[2],
    behavior: beh_del_itself,
    name: "F#",
    onSelect: function(pixel) {
        play(notes.Fb, 0.5)
        selectElement("sand")
    }
}
elements.bm_G = {
    color: "#8800ff",
    category: categories[2],
    behavior: beh_del_itself,
    name: "G",
    onSelect: function(pixel) {
        play(notes.G, 0.5)
        selectElement("sand")
    }
}
elements.bm_Gb = {
    color: "#ff00ff",
    category: categories[2],
    behavior: beh_del_itself,
    name: "G#",
    onSelect: function(pixel) {
        play(notes.Gb, 0.5)
        selectElement("sand")
    }
}
elements.bm_A = {
    color: "#ff0000",
    category: categories[2],
    behavior: beh_del_itself,
    name: "A",
    onSelect: function(pixel) {
        play(notes.A, 0.5)
        selectElement("sand")
    }
}
elements.bm_Ab = {
    color: "#ff8800",
    category: categories[2],
    behavior: beh_del_itself,
    name: "A#",
    onSelect: function(pixel) {
        play(notes.Ab, 0.5)
        selectElement("sand")
    }
}
elements.bm_H = {
    color: "#ffff00",
    category: categories[2],
    behavior: beh_del_itself,
    name: "H",
    onSelect: function(pixel) {
        play(notes.H, 0.5)
        selectElement("sand")
    },
    alias: "B",
}
elements.bm_C2 = {
    color: "#00ff00",
    category: categories[2],
    behavior: beh_del_itself,
    name: "C2",
    onSelect: function(pixel) {
        play(notes.C2, 0.5)
        selectElement("sand")
    }
}
// music module -- songs
elements.music1 = {
    color: "#888888",
    name: "Song - test01",
    category: categories[2],
    behavior: beh_del_itself,
    onSelect: function(pixel) {
        songs.test01()
        selectElement("sand")
    }
}
elements.music2 = {
    color: "#888888",
    name: "Song - test02",
    category: categories[2],
    behavior: beh_del_itself,
    onSelect: function(pixel) {
        songs.test02()
        selectElement("sand")
    }
}
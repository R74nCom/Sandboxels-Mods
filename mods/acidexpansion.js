elements.hydrochloric_acid = {
  color: "#ffbb00",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1100,
  viscosity: 1,
  tempHigh: 110,
  stateHigh: "hcl_gas",
  reactions: {
    "iron": {
      elem1: "hydrogen_bubble",
      elem2: "iron_chloride",
      chance: 0.1,
      temp1: 20
    },
    "aluminum": {
      elem1: "hydrogen",
      elem2: null,
      chance: 0.2,
      temp1: 50
    },
    "zinc": {
      elem1: "hydrogen",
      elem2: null,
      chance: 0.15
    },
    "limestone": {
      elem1: "hydrogen_bubble",
      elem2: "calcium_chloride",
      chance: 0.15,
      temp1: 30
    },
    "baking_soda": {
      elem1: "salt_water",
      elem2: "carbon_dioxide"
    },
    "plant": {
      elem1: null,
      elem2: "dead_plant",
      chance: 0.03
    },
    "meat": {
      elem1: null,
      elem2: "rotten_meat",
      chance: 0.02
    },
    "sodium_hydroxide": {
      elem1: "salt_water",
      elem2: "water",
      func: function(pixel1) {
        changePixel(pixel1, "fire");
      },
      chance: 0.15
    },
    "sodium_hydroxide_aqueous": {
      elem1: "salt_water",
      elem2: "water",
      func: function(pixel1) {
        changePixel(pixel1, "explosion");
      },
      chance: 0.15
    },
    "acid": {
      elem1: "concentrated_hydrochloric_acid",
      elem2: null,
      chance: 0.1
    }
  },
};

// reserve
elements.concentrated_hydrochloric_acid = {
  color: "#ff9900",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1200,
};

elements.hcl_gas = {
  color: "#f2ffe6",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 1.5,
  reactions: {
    "water": {
      elem1: "hydrochloric_acid",
      elem2: null,
      chance: 0.1
    },
    "plant": {
      elem1: null,
      elem2: "dead_plant",
      chance: 0.05
    },
  },
};

elements.calcium_chloride = {
  color: "#e3e3e3",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2150,
  tempHigh: 1200,
  stateHigh: "molten_salt",
  reactions: {
    "water": {
      elem1: "salt_water",
      chance: 0.1
    },
    "fire": {
      elem1: "molten_salt",
      chance: 0.1
    },
  },
};

elements.hydrogen_bubble = {
  color: "#0070ff",
  behavior: [
    "M2|M1|M2",
    "M1|XX|M1",
    "M2|M1|M2",
  ],
  category: "gases",
  state: "gas",
  density: 1,
  reactions: {
    "fire": {
      elem1: "explosion",
      chance: 0.1,
    },
    "air": {
      elem1: "hydrogen",
      chance: 0.3
    }
  },
};

elements.iron_chloride = {
  color: "#4d3319",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
};

elements.carbonic_acid = {
  color: "#d1f2ff", 
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1010,
  viscosity: 1,
  tempHigh: 50,
  stateHigh: "carbon_dioxide",
  reactions: {
    "air": {
      elem1: "water",
      elem2: "carbon_dioxide",
      chance: 0.01
    },
    "limestone": {
      elem1: "water",
      elem2: "carbon_dioxide",
      chance: 0.05
    },
    "calcium": {
      elem1: "hydrogen_bubble",
      elem2: null,
      chance: 0.1
    }
  },
};

elements.sulfuric_acid = {
  color: "#f2e0a1",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1840,
  viscosity: 24.2,
  reactions: {
    "sugar": {
      elem1: "charcoal",
      elem2: "water",
      chance: 0.15
    },
    "zinc": {
      elem1: "zinc_sulfate",
      elem2: "hydrogen",
      chance: 0.2
    },
    "copper": {
      elem1: "copper_sulfate",
      elem2: "sulfur_dioxide",
      func: function(pixel1) {
        changePixel(pixel1, "water");
      },
      chance: 0.2
    },
    "water": {
      elem1: "explosion",
      chance: 0.2
    },
    "sodium_hydroxide_aqueous": {
      elem1: "sodium_sulfate",
      elem2: "water",
      chance: 0.2
    }
  }
};

elements.sulfurous_acid = {
  color: "#f0f8ff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1030,
  viscosity: 1,
  tempHigh: 7,
  stateHigh: ["water", "sulfur_dioxide"],
  reactions: {
    "iodine_water": {
      elem1: "sulfuric_acid",
      elem2: "hydrogen_iodide",
      chance: 0.15
    },
    "oxygen": {
      elem1: "sulfuric_acid",
      chance: 0.2
    },
  },
};

elements.zinc_sulfate = {
  color: "#cccccc",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 3800,
  tempHigh: 680,
  stateHigh: ["zinc_oxide", "sulfur_trioxide"],
  reactions: {
    "calcium_hydroxide": {
      elem1: "calcium_sulfate",
      elem2: "zinc_hydroxide",
      chance: 0.2
    }
  }
};

elements.sulfur_dioxide = {
  color: "#bbbbbb",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 2927,
  reactions: {
    "water": {
      elem1: "sulfurous_acid",
      chance: 0.1
    },
    "oxygen": {
      elem1: "sulfur_trioxide",
      chance: 0.1
    },
    "sodium_hydroxide": {
      elem1: "sodium_sulfite",
      elem2: "water",
      chance: 0.1
    },
    "chlorine": {
      elem1: "sulfuryl_chloride",
      chance: 0.1
    },
    "hydrogen_sulfide": {
      elem1: "sulfur",
      elem2: "water",
      chance: 0.2
    }
  },
};

elements.sulfur_trioxide = {
  color: "#dddddd",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 1920,
  tempHigh: 44.6,
  stateHigh: ["sulfur", "oxygen"]
};

elements.copper_sulfate = {
  color: "#0066ff",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2286,
  tempHigh: 800,
  stateHigh: ["molten_copper_sulfate", "sulfur_trioxide"],
  reactions: {
    "zinc": {
      elem1: "copper",
      elem2: "zinc_sulfate",
      chance: 0.2
    },
    "iron": {
      elem1: "iron_sulfate",
      elem2: "copper",
      chance: 0.2
    },
    "hydrochloric_acid": {
      elem1: "tetrachlorocuprate",
      chance: 0.1,
    },
    "water": {
      elem1: "copper_sulfate_water",
      chance: 0.1
    }
  }
};

elements.iodine_water = {
  color: "#b8433c",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
};

elements.hydrogen_iodide = {
  color: "#aaaaaa",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 5.66,
  tempHigh: -35.36,
};

elements.iron_sulfate = {
  color: "#6c9a7d",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  reactions: {
    "water": {
      elem1: "iron_sulfate_water",
      chance: 0.1
    }
  }
};

elements.tetrachlorocuprate = {
  color: "#64b534",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
};

elements.copper_sulfate_water = {
  color: "#00aaff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  tempHigh: 110,
  stateHigh: "copper_sulfate",
};

elements.sodium_sulfate = {
  color: "#ffffe4",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  reactions: {
    "water": {
      elem1: "sodium_sulfate_aqueous",
      chance: 0.1
    }
  }
};

elements.sodium_sulfate_aqueous = {
  color: "#111166",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 2664,
  viscosity: 1,
};

elements.fluoroantimonic_acid = {
  color: "#ff00ff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1800,
  viscosity: 1,
  tempHigh: 40,
  stateHigh: ["hydrogen_fluoride", "antimony_pentafluoride"],
  reactions: {
    "water": {
      elem1: "hydrogen_fluoride",
      elem2: "hydronium",
      func: function(pixel1) {
        changePixel(pixel1, "explosion");
      },
      func: function(pixel2) {
        changePixel(pixel2, "h_bomb");
      },
      chance: 0.1
    },
    // leaves nothing, and it protonates
    "air": {
      elem1: "fluoronium",
      elem2: null,
      chance: 0.1
    },
    "head": {
      elem1: "plasma",
      elem2: null,
      chance: 0.1
    },
    "body": {
      elem1: "plasma",
      elem2: null,
      chance: 0.1
    },
    "acid": {
      elem1: "fluoronium",
      elem2: "hcl_gas",
      func: function(pixel1) {
        changePixel(pixel1, "explosion");
      },
      chance: 0.1
    },
    "hydrochloric_acid": {
      elem1: "fluoronium",
      elem2: "hcl_gas",
      func: function(pixel1) {
        changePixel(pixel1, "explosion");
      },
      chance: 0.1
    }
  }
};

elements.helium_hydride = {
  color: "#555555",
  behavior: behaviors.GAS,
  category: "ions",
  state: "gas",
  density: 0.2235,
  reactions: {
    "water": {
      elem1: "hydronium",
      elem2: "helium",
      chance: 0.1
    },
    "air": {
      elem1: "helium",
      elem2: null,
      chance: 0.1
    },
    "hydrogen": {
      elem1: "helium",
      elem2: "trihydrogen_cation",
      chance: 0.1
    },
  }
};

elements.trihydrogen_cation = {
  color: "#ffffff",
  behavior: behaviors.GAS,
  category: "ions",
  state: "gas",
  density: 0.133,
  reactions: {
    "water": {
      elem1: "hydronium",
      elem2: "hydrogen",
      chance: 0.1
    },
  }
};

elements.hydrogen_fluoride = {
  color: "#00ffff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 950,
  viscosity: 1,
  tempHigh: 19.5,
  stateHigh: "hydrogen_fluoride_gas",
  reactions: {
    "water": {
      elem1: "hydronium",
      elem2: null,
      chance: 0.1
    },
  }
};

elements.hydrogen_fluoride_gas = {
  color: "#00ffff",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 0.9,
  reactions: {
    "water": {
      elem1: "hydronium",
      elem2: null,
      chance: 0.1
    },
  }
};

elements.antimony_pentafluoride = {
  color: "#ff99ff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 2100,
  viscosity: 1,
  tempHigh: 150,
  stateHigh: "antimony_pentafluoride_gas",
};

elements.antimony_pentafluoride_gas = {
  color: "#ffaaff",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 0.9,
};

elements.fluoronium = {
  color: "#ffffff",
  behavior: behaviors.GAS,
  category: "ions",
  state: "gas",
  density: 0.933,
  viscosity: 1,
  tempHigh: 40,
  stateHigh: ["hydrogen_fluoride", "antimony_pentafluoride"],
};

elements.hydronium = {
  color: "#ff0000",
  behavior: behaviors.GAS,
  category: "ions",
  state: "gas",
  density: 1000,
  viscosity: 1,
  tempHigh: 100,
  stateHigh: ["hydrogen", "oxygen"],
};

elements.sulfuryl_chloride = {
  color: "#ffffe0",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1670,
  viscosity: 0.595,
  tempHigh: 69,
  stateHigh: ["sulfur_dioxide", "water"],
};

elements.sodium_hydroxide = {
  color: "#999999",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2130,
  reactions: {
    "water": {
      elem1: "sodium_hydroxide_aqueous",
      chance: 0.1
    }
  }
};

elements.sodium_hydroxide_aqueous = {
  color: "#0000ff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
};

elements.calcium_hydroxide = {
  color: "#cdcdcd",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 640,
  tempHigh: 580,
  stateHigh: ["calcium_oxide", "water"]
};

elements.calcium_oxide = {
    color: "#fdfdfd",
    behavior: behaviors.POWDER,
    category: "powders",
    state: "solid",
    density: 1200,
    tempHigh: 2850,
    stateHigh: "molten_calcium_oxide",
    reactions: {
        "water": {
            elem1: "calcium_hydroxide",
            chance: 0.1
        }
    },
    tick: function(pixel) {
        if (pixel.temp >= 2000) {
            if (Math.random() < 0.1) {
                var x = pixel.x;
                var y = pixel.y;
                var offsets = [[-1,-1], [0,-1], [1,-1], [-1,0], [1,0], [-1,1], [0,1], [1,1]];
                var offset = offsets[Math.floor(Math.random() * offsets.length)];
                if (isEmpty(x + offset[0], y + offset[1])) {
                    createPixel("light", x + offset[0], y + offset[1]);
                }
            }
        }
    }
};

elements.hafnium_carbonitride = {
  color: "#a0a0a0",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 13000,
  tempHigh: 3890,
  stateHigh: "hafnium_carbonitride_gas",
  reactions: {
    "tungsten": {
      elem1: "tungsten_hafnium_carbonitride",
      elem2: null,
      chance: 0.1
    }
  }
};

elements.tungsten_hafnium_carbonitride = {
  color: "#4a4e54",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 16000,
  hardness: 0.9,
  tick: function(pixel) {
    if (pixel.temp >= 2500) {
      let depth = 0;
      for (let y = pixel.y - 1; y >= 0; y--) {
        if (!isEmpty(pixel.x, y, true)) {
          depth++;
        } else {
          break;
        }
      }
      if (depth >= 15 && Math.random() < 0.05) {
        changePixel(pixel, "w_hfcn_alloy");
      }
    }
  },
  reactions: {
    "bomb": {
      elem1: "w_hfcn_alloy",
      elem2: null,
      chance: 0.1
    },
    "explosion": {
      tempMin: 2000,
      elem1: "w_hfcn_alloy",
      elem2: null,
      chance: 0.1
    }
  }
};

elements.w_hfcn_alloy = {
  color: ["#7d8491", "#686e7a", "#8e96a3"],
  behavior: behaviors.WALL,
  category: "solids",
  state: "solid",
  density: 17500,
  tempHigh: 4150,
  stateHigh: "tungsten_hfcn_alloy_gas",
  hardness: 0.98,
};

elements.tungsten_hfcn_alloy_gas = {
  color: "#4a4e54",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 0.5,
};

elements.molten_calcium_oxide = {
  color: "#fffde3",
  behavior: behaviors.POWDER,
  category: "other",
  state: "solid",
  temp: 2860,
  tempHigh: 3090,
  stateHigh: "smoke",
  glow: true,
  tick: function(pixel) {
    pixel.temp -= 1;
  },
  tempLow: 2850,
  stateLow: "calcium_oxide",
};

elements.molten_copper_sulfate = {
  color: "#00aaff",
  behavior: behaviors.POWDER,
  category: "other",
  state: "solid",
  temp: 800,
};

elements.calcium_sulfate = {
  color: "#aaaaaa",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2960,
  tempHigh: 1450,
  stateHigh: ["calcium_oxide", "sulfur_dioxide", "oxygen"],
};

elements.zinc_hydroxide = {
  color: "#eeeeee",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 3053,
  tempHigh: 127,
  stateHigh: ["zinc_oxide", "water"]
};

elements.hydrogen_sulfide = {
  color: "#676767",
  behavior: behaviors.GAS,
  category: "gases",
  state: "gas",
  density: 1.434,
  flammability: 0.46,
  burnsInto: ["steam", "sulfur_dioxide"],
  burnTime: 10,
  fireColor: "#00ffff"
};

elements.zinc_oxide = {
  color: "#f9faff",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 5606,
  tempHigh: 1975,
  stateHigh: ["molten_zinc", "oxygen"],
};

// fun element
elements.ae_ocean_water = {
  color: "#22bbff",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1100,
  viscosity: 1,
  tempHigh: 100,
  stateHigh: ["steam", "salt", "calcium_chloride", "ocean_water_rain_cloud"],
  reactions: {
    "iron": {
      elem1: "rust",
      elem2: null,
      chance: 0.3 // because it is saltier than salt water
    },
    "steel": {
      elem1: "rust",
      elem2: null,
      chance: 0.25
    },
    "plant": {
      elem1: "dead_plant",
      chance: 0.28
    },
  },
};

elements.ocean_water_rain_cloud = {
  color: "#343434",
  behavior: [
    "M2|M1|M2",
    "M1|XX|M1",
    "CR:electric%0.5|CH:ae_ocean_water%1|M2",
  ],
  temp: 20,
  category: "gases",
  state: "gas",
  density: 0.5,
  excludeRandom: true,
  reactions: {
    "thunder_cloud": {
      elem1: "ocean_water_thunder_cloud",
      chance: 0.1
    }
  }
};




elements.ocean_water_thunder_cloud = {
  color: "#222222",
  behavior: [
    "M2|M1|M2",
    "M1|XX|M1",
    "CR:lightning%0.01|CH:ae_ocean_water%1|M2",
  ],
  temp: 20,
  category: "gases",
  state: "gas",
  density: 0.5,
  excludeRandom: true,
};

if (!elements.water.reactions) {
  elements.water.reactions = {}
}
if (!elements.salt_water.reactions) {
  elements.salt_water.reactions = {}
}

elements.water.reactions.carbon_dioxide = {
  elem1: "carbonic_acid",
  chance: 0.08
};

elements.salt_water.reactions.calcium_chloride = {
  elem1: "ae_ocean_water",
  chance: 0.15
};

elements.fluorosulfonic_acid = {
  color: "#aaaaaa",
  behavior: behaviors.LIQUID,
  category: "liquids",
  state: "liquid",
  density: 1726,
  tempHigh: 165.4,
  conduct: 0.01085,
  stateHigh: ["sulfur_trioxide", "hydrogen_fluoride"],
  reactions: {
    "water": {
      elem1: "sulfuric_acid",
      elem2: "hydrogen_fluoride",
      chance: 0.1
    },
    "sodium_hydroxide": {
      elem1: "sodium_fluorosulfonate",
      elem2: "water",
      chance: 0.1
    },
    "sodium_hydroxide_aqueous": {
      elem1: ["sodium_fluorosulfonate", "sulfuric_acid", "hydrogen_fluoride"],
      elem2: ["water", "sodium_fluoride", "sodium_sulfate"],
      chance: 0.1
    }
  }
};

elements.sodium_fluorosulfonate = {
  color: "#cccccc",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2000,
  tempHigh: 400,
  stateHigh: ["sodium_fluoride", "sulfur_trioxide"],
};

elements.sodium_fluoride = {
  color: "#ffffff",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2200,
  tempHigh: 993,
  stateHigh: "molten_sodium_fluoride",
};

elements.molten_sodium_fluoride = {
  color: "#ffffff",
  behavior: behaviors.POWDER,
  category: "powders",
  state: "solid",
  density: 2200,
};

// joke
elements.h2o = {
	color: "#2167ff",
	behavior: behaviors.LIQUID,
	tempHigh: 100,
	stateHigh: "steam",
	tempLow: 0,
	stateLow: "ice",
	category: "liquids",
	heatCapacity: 4.184,
	reactions: {
		"salt": { elem1: "salt_water", elem2: null, temp1:-20 },
		"sugar": { elem1: "sugar_water", elem2: null },
		"honey": { elem1: "sugar_water" },
		"caramel": { elem1: "sugar_water", elem2: null },
		"molasses": { elem1: "sugar_water", chance:0.05 },
		"candy": { elem1: "sugar_water", elem2:"foam", chance:0.005 },
		"dust": { elem1: "dirty_water", elem2: null },
		"ash": { elem1: "dirty_water", elem2: null },
		"cyanide": { elem1: "dirty_water", elem2: null },
		"cyanide_gas": { elem1: "dirty_water", elem2: null },
		"carbon_dioxide": { elem1: "seltzer", elem2: null, oneway:true },
		"sulfur": { elem1: "dirty_water", elem2: null },
		"rat": { elem1: "dirty_water", chance:0.005 },
		"infection": { elem1: "dirty_water", elem2: null },
		"plague": { elem1: "dirty_water", elem2: null },
		"rust": { elem1: "dirty_water", chance:0.005 },
		"lead": { elem1: "dirty_water", chance:0.005 },
		"solder": { elem1: "dirty_water", chance:0.005 },
		"fallout": { elem1: "dirty_water", chance:0.25 },
		"radiation": { elem1: "dirty_water", chance:0.25 },
		"uranium": { elem1: "dirty_water", chance:0.25 },
		"rad_steam": { elem1: "dirty_water", chance:0.02 },
		"rad_glass": { elem1: "dirty_water", chance:0.005 },
		"rad_shard": { elem1: "dirty_water", chance:0.01 },
		"rotten_meat": { elem1: "dirty_water", chance:0.25 },
		"rotten_cheese": { elem1: "dirty_water", chance:0.25 },
		"cancer": { elem1: "dirty_water", chance:0.25 },
		"oil": { elem1: "dirty_water", chance:0.005 },
		"dioxin": { elem1: "dirty_water", chance:0.1 },
		"neutron": { elem1: ["dirty_water","dirty_water","dirty_water","rad_steam"], elem2:null, chance:0.1 },
		"rock": { elem2: "wet_sand", chance: 0.00035 },
		"limestone": { elem2: "wet_sand", chance: 0.00035 },
		"tuff": { elem2: "wet_sand", color2:"#7a6b5c", chance: 0.00035 },
		"ruins": { elem2: "rock", chance: 0.00035 },
		"mudstone": { elem2: "mud", chance: 0.00035 },
		"methane": { elem1:"primordial_soup", elem2:"primordial_soup", tempMin:60, charged:true },
		"ammonia": { elem1:"primordial_soup", elem2:"primordial_soup", tempMin:60, charged:true },
		"fly": { elem2:"dead_bug", chance:0.1, oneway:true },
		"firefly": { elem2:"dead_bug", chance:0.1, oneway:true },
		"bee": { elem2:"dead_bug", chance:0.05, oneway:true },
		"stink_bug": { elem2:"dead_bug", chance:0.1, oneway:true },
		"cured_meat": { elem1:"salt_water", elem2:"meat" },
		"water": { elem2:"bubble", attr2:{"clone":"water"}, chance:0.001, tempMin:85 },
    "h2o": { elem2:"bubble", attr2:{"clone":"water"}, chance:0.001, tempMin:85 },
		// electrolysis
		"aluminum": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0025 },
		"zinc": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.015 },
		"steel": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0125 },
		"iron": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0125 },
		"tin": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.01 },
		"brass": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.001 },
		"bronze": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.001 },
		"copper": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0075 },
		"silver": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0075 },
		"gold": { elem1:["hydrogen","hydrogen","oxygen"], charged:true, chance:0.0075 }
	},
	state: "liquid",
	density: 997,
	conduct: 0.02,
	stain: -0.5,
	extinguish: true,
  desc: "What are you even guessing? IT'S WATER. DON'T EXPECT NEW REACTIONS."

  // credit R74n
};

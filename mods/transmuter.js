"transmuter": {
	color: ["#ffcc99","#cc9966","#996633","#663300"],
	behavior: [
		"M2|CH:silver,gold,iron,nickel,aluminum,tungsten,copper,zinc,gallium,tin,lead%10|M2",
	],
	behaviorOn: [
		"M2|CH:silver,gold,iron,nickel,aluminum,tungsten,copper,zinc,gallium,tin,lead%10|M2",
	],
	reactions: {
		"steel": { elem1:null, elem2:"rust", chance:0.02 }
	},
	category: "land",
	temp: 30,
	tempHigh: 1000,
	stateHigh: "steel",
	tempLow: -10,
	stateLow: "steel",
	conduct: 0.05,
	state: "solid",
	density: 955,
	stain: -0.1
},

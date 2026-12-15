// gemini_ai.js - Interactive Gemini AI Element & Command Mod for Sandboxels

// 1. Crafting Recipe: Silicon + Gold + Electric (or Battery/Wire) = Gemini Core
// Using standard Sandboxels elements: Glass/Sand + Gold + Lightning/Electric
if (!elements.gold.reactions) elements.gold.reactions = {};
elements.gold.reactions["glass"] = {
    elem1: "gemini_core",
    elem2: "gemini_core",
    charged: true,
    chance: 0.5
};

if (!elements.glass.reactions) elements.glass.reactions = {};
elements.glass.reactions["gold"] = {
    elem1: "gemini_core",
    elem2: "gemini_core",
    charged: true,
    chance: 0.5
};

// Alternative recipe: Diamond + Electric
if (!elements.diamond.reactions) elements.diamond.reactions = {};
elements.diamond.reactions["electric"] = {
    elem1: "gemini_core",
    elem2: null,
    chance: 0.8
};

// 2. Global State for Callouts & Active Tasks
window.geminiMessages = [];
window.geminiGlobalDirective = null;

function addGeminiCallout(pixel, text, duration = 180) {
    // Prevent overlapping callouts from the same pixel
    window.geminiMessages = window.geminiMessages.filter(m => m.pixel !== pixel);
    window.geminiMessages.push({
        pixel: pixel,
        x: pixel.x,
        y: pixel.y,
        text: text,
        timer: duration
    });
}

// 3. Natural Language Command Parser ("Actually be told")
function parseGeminiCommand(pixel, rawCommand) {
    if (!rawCommand) return;
    const cmd = rawCommand.toLowerCase().trim();
    pixel.lastCommand = cmd;

    if (cmd.includes("rain") || cmd.includes("water")) {
        pixel.task = "make_rain";
        pixel.taskTimer = 120;
        addGeminiCallout(pixel, "Generating rain clouds above!");
    } else if (cmd.includes("fire") || cmd.includes("burn") || cmd.includes("heat")) {
        pixel.task = "ignite";
        pixel.taskTimer = 60;
        addGeminiCallout(pixel, "Igniting nearby elements!");
    } else if (cmd.includes("freeze") || cmd.includes("ice") || cmd.includes("cool")) {
        pixel.task = "freeze";
        pixel.taskTimer = 80;
        addGeminiCallout(pixel, "Lowering local temperature!");
    } else if (cmd.includes("gold") || cmd.includes("rich")) {
        pixel.task = "transmute_gold";
        pixel.taskTimer = 60;
        addGeminiCallout(pixel, "Transmuting matter to gold!");
    } else if (cmd.includes("clean") || cmd.includes("clear") || cmd.includes("delete")) {
        pixel.task = "clean";
        pixel.taskTimer = 60;
        addGeminiCallout(pixel, "Purging nearby clutter...");
    } else if (cmd.includes("build") || cmd.includes("wall") || cmd.includes("shield")) {
        pixel.task = "build_shield";
        pixel.taskTimer = 40;
        addGeminiCallout(pixel, "Constructing protective dome.");
    } else if (cmd.includes("stop") || cmd.includes("idle") || cmd.includes("sleep")) {
        pixel.task = null;
        pixel.taskTimer = 0;
        addGeminiCallout(pixel, "Standing by.");
    } else {
        // Conversational fallback + scan surroundings
        const nearby = scanSurroundings(pixel, 6);
        if (nearby.length > 0) {
            addGeminiCallout(pixel, `I see ${nearby.slice(0, 2).join(" & ")}. Ask me to rain, burn, freeze, build, or transmute!`);
        } else {
            addGeminiCallout(pixel, `Processed: "${rawCommand.slice(0, 22)}". Try: rain, fire, freeze, shield, gold.`);
        }
    }
}

function scanSurroundings(pixel, radius) {
    const found = new Set();
    for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
            const p = getPixel(pixel.x + dx, pixel.y + dy);
            if (p && p.element !== "gemini_core") {
                found.add(p.element);
            }
        }
    }
    return Array.from(found);
}

// 4. Define the Gemini Core Element
elements.gemini_core = {
    color: ["#4285f4", "#9b72cb", "#d96570", "#7baaf7"],
    behavior: behaviors.POWDER,
    category: "machines",
    state: "solid",
    density: 2500,
    conduct: 1,
    hardness: 0.8,
    tempHigh: 2500,
    stateHigh: "molten_glass",
    desc: "An sentient AI core crafted by electrifying Gold + Glass (or Diamond + Electric). Use the 'Prompt Gemini' tool to give it orders!",
    
    tick: function(pixel) {
        // Initialize AI memory on spawn
        if (!pixel.initialized) {
            pixel.initialized = true;
            pixel.cooldown = 0;
            pixel.task = null;
            pixel.taskTimer = 0;
            addGeminiCallout(pixel, "Gemini Core online! Tell me what to do.");
        }

        // Check if a global directive was issued
        if (window.geminiGlobalDirective && pixel.lastGlobalId !== window.geminiGlobalDirective.id) {
            pixel.lastGlobalId = window.geminiGlobalDirective.id;
            parseGeminiCommand(pixel, window.geminiGlobalDirective.text);
        }

        // Execute active tasks
        if (pixel.task && pixel.taskTimer > 0) {
            pixel.taskTimer--;

            if (pixel.task === "make_rain" && pixel.taskTimer % 6 === 0) {
                const rx = pixel.x + Math.floor(Math.random() * 11) - 5;
                const ry = pixel.y - 6;
                if (!outOfBounds(rx, ry) && isEmpty(rx, ry)) {
                    createPixel("water", rx, ry);
                }
            } 
            else if (pixel.task === "ignite") {
                for (let dx = -4; dx <= 4; dx++) {
                    for (let dy = -4; dy <= 4; dy++) {
                        const target = getPixel(pixel.x + dx, pixel.y + dy);
                        if (target && target.element !== "gemini_core") {
                            target.temp += 40;
                            if (elements[target.element].burn) {
                                target.burning = true;
                                target.burnStart = pixelTicks;
                            }
                        }
                    }
                }
            } 
            else if (pixel.task === "freeze") {
                for (let dx = -5; dx <= 5; dx++) {
                    for (let dy = -5; dy <= 5; dy++) {
                        const target = getPixel(pixel.x + dx, pixel.y + dy);
                        if (target && target.element !== "gemini_core") {
                            target.temp = -50;
                        }
                    }
                }
            } 
            else if (pixel.task === "transmute_gold" && pixel.taskTimer % 5 === 0) {
                const dx = Math.floor(Math.random() * 7) - 3;
                const dy = Math.floor(Math.random() * 7) - 3;
                const target = getPixel(pixel.x + dx, pixel.y + dy);
                if (target && target.element !== "gemini_core" && target.element !== "gold") {
                    changePixel(target, "gold");
                }
            } 
            else if (pixel.task === "clean") {
                for (let dx = -4; dx <= 4; dx++) {
                    for (let dy = -4; dy <= 4; dy++) {
                        const target = getPixel(pixel.x + dx, pixel.y + dy);
                        if (target && target.element !== "gemini_core") {
                            deletePixel(target.x, target.y);
                        }
                    }
                }
            } 
            else if (pixel.task === "build_shield") {
                for (let dx = -3; dx <= 3; dx++) {
                    for (let dy = -3; dy <= 1; dy++) {
                        if (Math.abs(dx) === 3 || dy === -3) {
                            const bx = pixel.x + dx;
                            const by = pixel.y + dy;
                            if (!outOfBounds(bx, by) && isEmpty(bx, by)) {
                                createPixel("glass", bx, by);
                            }
                        }
                    }
                }
                pixel.taskTimer = 0; // Build once
            }

            if (pixel.taskTimer <= 0) {
                pixel.task = null;
            }
        }

        // Autonomous Reactive Callouts (when idle)
        if (pixel.cooldown > 0) {
            pixel.cooldown--;
        } else if (!pixel.task && Math.random() < 0.015) {
            if (pixel.temp > 120) {
                addGeminiCallout(pixel, "Warning: Thermal levels rising!");
                pixel.cooldown = 240;
            } else if (pixel.charge) {
                addGeminiCallout(pixel, "Overclocked! Processing at max speed.");
                pixel.cooldown = 240;
            } else {
                const nearby = scanSurroundings(pixel, 3);
                if (nearby.includes("fire") || nearby.includes("lava")) {
                    addGeminiCallout(pixel, "High heat detected nearby!");
                    pixel.cooldown = 260;
                } else if (nearby.includes("human")) {
                    addGeminiCallout(pixel, "Hello, Human! Need assistance?");
                    pixel.cooldown = 300;
                } else if (nearby.includes("water")) {
                    addGeminiCallout(pixel, "Moisture detected. Waterproofing active.");
                    pixel.cooldown = 300;
                }
            }
        }
    }
};

// 5. Custom Tool to Talk Directly to Gemini Pixels
elements.prompt_gemini = {
    color: ["#4285f4", "#a142f4"],
    tool: function(pixel) {
        if (pixel.element === "gemini_core") {
            // Pause briefly or prompt user once per click drag
            if (!window.geminiPromptOpen) {
                window.geminiPromptOpen = true;
                setTimeout(() => {
                    const userOrder = prompt(
                        "Tell Gemini what to do (e.g., 'make rain', 'burn', 'freeze', 'build shield', 'turn to gold', 'clean', or ask what it sees):"
                    );
                    if (userOrder !== null) {
                        parseGeminiCommand(pixel, userOrder);
                    }
                    window.geminiPromptOpen = false;
                }, 10);
}
}
},
category: "tools",
desc: "Click on any Gemini Core pixel to give it instructions."
};
// 6. Canvas Renderer for Speech Bubble Callouts
renderPostPixel(function(ctx) {
if (!window.geminiMessages || window.geminiMessages.length === 0) return;
ctx.save();
ctx.font = "bold 12px sans-serif";
ctx.textBaseline = "middle";
for (let i = window.geminiMessages.length - 1; i >= 0; i--) {
const msg = window.geminiMessages[i];
msg.timer--;
// Track pixel position if it is still alive
if (msg.pixel && !msg.pixel.del) {
msg.x = msg.pixel.x;
msg.y = msg.pixel.y;
}
if (msg.timer <= 0) {
window.geminiMessages.splice(i, 1);
continue;
}
// Convert grid coordinates to canvas pixel coordinates
const screenX = (msg.x + 0.5) * pixelSize;
const screenY = msg.y * pixelSize - 18;
const padding = 6;
const textWidth = ctx.measureText(msg.text).width;
const boxW = textWidth + padding * 2;
const boxH = 22;
// Keep bubble inside canvas bounds
let drawX = Math.max(4, Math.min(ctx.canvas.width - boxW - 4, screenX - boxW / 2));
let drawY = Math.max(4, screenY - boxH);
// Fade out near end of timer
ctx.globalAlpha = msg.timer < 30 ? msg.timer / 30 : 0.92;
// Speech bubble background
ctx.fillStyle = "#1a1c29";
ctx.strokeStyle = "#7baaf7";
ctx.lineWidth = 1.5;
ctx.beginPath();
ctx.roundRect(drawX, drawY, boxW, boxH, 6);
ctx.fill();
ctx.stroke();
// Pointer triangle
ctx.beginPath();
ctx.moveTo(screenX - 4, drawY + boxH);
ctx.lineTo(screenX + 4, drawY + boxH);
ctx.lineTo(screenX, drawY + boxH + 5);
ctx.closePath();
ctx.fill();
// Callout text
ctx.fillStyle = "#ffffff";
ctx.fillText(msg.text, drawX + padding, drawY + boxH / 2);
}
ctx.restore();
});

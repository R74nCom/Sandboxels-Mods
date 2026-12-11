if (!settings.survival) {
    settings.survival = {
        "wall": 999,
        "dirt": 999,
        "sapling": 1,
        "seeds": 5,
        "ice": 25,
        "cloner": 1,
    }
}
settings.survival.cloner = 1;
settings.unhide = 0;
// settings.survivalClone=null; settings.survival = null; saveSettings();

survivalTimeout = null;
function survivalSave() {
    if (survivalTimeout) { clearTimeout(survivalTimeout); }
    survivalTimeout = setTimeout(function(){
        saveSettings();
    },1000);
}
function survivalAdd(element,amount,skipSave) {
    if (elements[element].category === "tools") { return }
    if (settings.survival[element]) {
        settings.survival[element] += amount;
    }
    else {
        settings.survival[element] = amount;
    }
    survivalUpdate(element);
    if (!skipSave) {survivalSave()}
}
function survivalRemove(element,amount,skipSave) {
    if (elements[element].category === "tools") { return }
    if (settings.survival[element]) {
        settings.survival[element] -= amount;
        survivalUpdate(element);
    }
    if (settings.survival[element] <= 0) {
        delete settings.survival[element];
        var btn = document.getElementById("elementButton-"+element);
        if (btn) { btn.remove(); }
        selectElement("unknown");
    }
    if (!skipSave) {survivalSave()}
}
function survivalCount(element) {
    return settings.survival[element] || 0;
}
function survivalUpdate(element) {
    if (element === "gold_coin") {
        // if it is not an integer, round it to 0.1
        if (settings.survival.gold_coin % 1 !== 0) {
            settings.survival.gold_coin = Math.round(settings.survival.gold_coin*10)/10;
        }
        document.getElementById("coinCount").innerHTML = settings.survival.gold_coin||0;
    }
    var btn = document.getElementById("elementButton-"+element);
    if (elements[element] && elements[element].category === "tools") { return }
    if (btn) {
        btn.innerHTML = btn.innerHTML.split("(")[0]+"("+settings.survival[element]+")";
    }
    else if (elements[element]) {
        createElementButton(element);
        document.getElementById("elementButton-"+element).innerHTML += "("+settings.survival[element]+")";
    }
}

runAfterAutogen(function(){
    elements.erase.name = "pick_up";
    delete elements.paint.category;
    delete elements.lookup.category;
    delete elements.pick;
    delete elements.prop;
    elements.radiation.category = "tools";
    for (var element in elements) {
        if (elements[element].category !== "tools") {
            elements[element].hidden = true;
            if (!settings.survival || Object.keys(settings.survival).length < 25) {
                elements[element].category = "inventory";
            }
        }
        if (elements[element].onShiftSelect) delete elements[element].onShiftSelect;
    }
    for (var element in settings.survival) {
        if (!elements[element]) { continue; }
        if (elements[element].category === "tools") { continue; }
        if (!elements[element].colorObject) {
            elements[element].color = "#ffffff";
            elements[element].colorObject = {"r": 255,"g": 255,"b": 255};
        }
        createElementButton(element);
        document.getElementById("elementButton-"+element).innerHTML += "("+settings.survival[element]+")";
    }
});

delete elements.cloner.behavior;
elements.cloner.tick = function(pixel) {
    if (settings.survivalClone) {
        if (Math.random() < 0.025) {
            // 1 or -1
            var x = pixel.x + (Math.random() < 0.5 ? 1 : -1);
            var y = pixel.y + (Math.random() < 0.5 ? 1 : -1);
            if (isEmpty(x,y)) {
                createPixel(settings.survivalClone,x,y);
            }
        }
    }
    else {
        for (var i = 0; i < adjacentCoords.length; i++) {
            var coords = adjacentCoords[i];
            var x = pixel.x + coords[0];
            var y = pixel.y + coords[1];
            if (!isEmpty(x,y,true)) {
                if (pixelMap[x][y].clone) { pixel.clone = pixelMap[x][y].clone; break }
                var element = pixelMap[x][y].element;
                if (element === pixel.element || elements[pixel.element].ignore.indexOf(element) !== -1) { continue }
                settings.survivalClone = element;
                survivalSave();
                break;
            }
        }
    }
};
elements.cloner.ignore = elements.cloner.ignore.concat(["gold","gold_coin","molten_gold","sun","supernova","diamond"]);
elements.cloner.desc = "You can only clone one element at a time!"

elements.smash.tool = function(pixel) {
    if (elements[pixel.element].seed === true) { return }
    if (elements[pixel.element].breakInto !== undefined || (elements[pixel.element].seed !== undefined && elements[pixel.element].seed !== true)) {
        // times 0.25 if not shiftDown else 1
        if (Math.random() < (elements[pixel.element].hardness || 1) * (shiftDown ? 1 : 0.25)) {
            var breakInto = elements[pixel.element].breakInto;
            if (elements[pixel.element].seed && (!breakInto || Math.random() < 0.5)) {
                if (Math.random() < 0.2) {
                    breakInto = elements[pixel.element].seed;
                }
                else {
                    breakInto = null;
                }
            }
            // if breakInto is an array, pick one
            if (Array.isArray(breakInto)) {
                breakInto = breakInto[Math.floor(Math.random() * breakInto.length)];
            }
            if (breakInto === null) {
                deletePixel(pixel.x,pixel.y);
                return;
            }
            var oldelement = pixel.element;
            changePixel(pixel,breakInto);
            pixelTempCheck(pixel);
            if (elements[oldelement].breakIntoColor) {
                pixel.color = pixelColorPick(pixel, elements[oldelement].breakIntoColor);
            }
        }
    }
};

elementWorth = {
    "gold_coin": 1,
    "diamond": 100,
    "ketchup": 15,
    "jelly": 10,
    "soda": 10,
    "toast": 10,
    "oil": 10,
    "bread": 3,
    "glass": 5,
    "rad_glass": 6,
    "glass_shard": 2,
    "rad_shard": 3,
    "paper": 5,
    "broth": 5,
    "honey": 5,
    "caramel": 5,
    "sap": 4,
    "candy": 5,
    "popcorn": 2,
    "flour": 2,
    "lettuce": 2,
    "sauce": 2,
    "wood": 0.2,
    "tree_branch": 0.1,
    "plant": 0.1,
    "mushroom_cap": 0.1,
    "mushroom_gill": 0.3,
    "vine": 0.1,
    "cactus": 0.1,
    "cloner": 0,
    "wall": 0,
    "fire": 0,
    "smoke": 0,
    "plasma": 0,
    "light": 0,
    "laser": 0,
    "liquid_light": 0.1,
    "flash": 0,
    "radiation": 0,
    "petal": -1,
    "cell": -1,
    "cancer": -1,
    "foam": -1,
}
elements.sell = {
    color: ["#fff0b5","#ffe680","#c48821","#986a1a","#eca832","#f0bb62"],
    tool: function(pixel) {
        if (elementWorth[pixel.element] === 0) { return; }
        deletePixel(pixel.x,pixel.y);
        if (elementWorth[pixel.element] === -1) { return; }
        survivalAdd("gold_coin",elementWorth[pixel.element]||1);
    },
    toolHoverStat: function(pixel) {
        return "$"+(elementWorth[pixel.element]||1);
    },
    category: "tools",
    desc: "Exchanges pixels for their market value in Gold Coins"
}
elements.seeds.name = "seed";

/*
~Cloner
~Sell
Shop
    Cloner Reset
    ~Ammonia
    ~Dirt
    ~Water
    ~Seeds
    ~Sapling
    ~Pinecone
    ~Primordial Soup
    ~Worm
    ~Bee
    ~Human
    ~TNT
    Seller (Runs Sell tool on pixels that touch it)
    Buyer (Cloner but uses store price every time, prompt to select item on select)
Prices tab
*/
survivalShop = {
    "dirt*25": 25,
    "water*25": 250,
    "ammonia*25": 500,
    "seeds*1": 500,
    "sapling*1": 500,
    "pinecone*1": 500,
    "tnt*25": 1000,
    "worm*1": 1000,
    "bee*1": 5000,
    "primordial_soup*5": 10000,
    "human*1": 50000,
    "sun*1": 500000,
}
function survivalBuy(element) {
    var price = survivalShop[element];
    if (!price) { alert("The shop isn't selling "+element+"!"); return }
    if (!settings.survival.gold_coin || settings.survival.gold_coin < price) { alert("You can't afford that!"); return }
    survivalRemove("gold_coin",price);
    var amount = 1;
    if (element.indexOf("*") !== -1) { amount = parseInt(element.split("*")[1]); element = element.split("*")[0]; }
    survivalAdd(element,amount);
    selectElement(element);
}
function survivalResetCloner() {
    if (!settings.survival.gold_coin || settings.survival.gold_coin < 1000) { alert("You can't afford that!"); return }
    survivalRemove("gold_coin",1000);
    settings.survivalClone = null;
    survivalSave();
}

worldgentypes = {}
window.addEventListener("load",function(){
    // move to start of tools
    var erase = document.getElementById("elementButton-erase");
    var sell = document.getElementById("elementButton-sell");
    var parent = erase.parentElement;
    parent.removeChild(sell);
    parent.insertBefore(sell,parent.firstChild);
    parent.removeChild(erase);
    parent.insertBefore(erase,parent.firstChild);
    document.getElementById("replaceButton").remove();
    document.getElementById("savesButton").remove();
    document.getElementById("elemSelectButton").remove();
    doRandomEvents = function() {}
    worldGen = function() {}
    worldgentypes = {}
    loadSave = function() {}
    showSaves = function() {}
    placeImage = function() {}
    chooseElementPrompt = function() {}
    document.getElementById("toolControls").insertAdjacentHTML("beforeend",`<button class="controlButton" title="Erases all survival.js data" onclick="if (confirm('THIS WILL ERASE ALL survival.js DATA!!! ARE YOU SURE?')) {settings.survivalClone=null; settings.survival = null; saveSettings(); location.reload()}">StartOver</button>`);
    createCategoryDiv("shop");
    var shopDiv = document.getElementById("category-shop");
    shopDiv.style.display = "none";
    shopDiv.insertAdjacentHTML("beforeend",`<p>You have $<span id="coinCount">${settings.survival.gold_coin||0}</span></p>`);
    for (var element in survivalShop) {
        var price = survivalShop[element];
        var button = document.createElement("button");
        var name = element;
        var amount = 1;
        if (element.indexOf("*") !== -1) { amount = parseInt(element.split("*")[1]); name = element.split("*")[0]; }
        var elemname = name;
        name = (elements[elemname].name||name).replace(/_/g, " ").replace(".","   ").replace(/\w\S*/g, function(txt){return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();}).replace("   ",".").replace(/ /g, "");
        button.classList.add("elementButton");
        button.setAttribute("element",element);
        button.setAttribute("category","shop");
        button.setAttribute("title",amount+" "+name+" for $"+price);
        button.innerHTML = name+"<span style='font-family:Arial;font-size:1.15em'> ("+amount+" for $"+price+")</span>";
        if (elements[elemname]) {
            if (elements[elemname].color instanceof Array) {
                button.style.backgroundImage = "linear-gradient(to bottom right, "+elements[elemname].color.join(", ")+")";
                // choose the middlemost item in array
                var colorObject = elements[elemname].colorObject[Math.floor(elements[elemname].colorObject.length/2)];
                if (elements[elemname].darkText !== false && (elements[elemname].darkText || (colorObject.r+colorObject.g+colorObject.b)/3 > 200)) {
                    button.className += " bright"
                }
            }
            else {
                button.style.background = elements[elemname].color;
                var colorObject = elements[elemname].colorObject;
                if (elements[elemname].darkText !== false && (elements[elemname].darkText || (colorObject.r+colorObject.g+colorObject.b)/3 > 200)) {
                    button.className += " bright"
                }
            }
        }
        button.addEventListener("click",function(){
            survivalBuy(this.getAttribute("element"));
        });
        shopDiv.appendChild(button);
    }
    shopDiv.insertAdjacentHTML("beforeend",`<p><button style="background-color:#dddd00" class="elementButton bright" title="Resets the cloner" onclick="survivalResetCloner()">ResetCloner<span style='font-family:Arial;font-size:1.15em'> ($1000)</span></button></p>`);

    createCategoryDiv("prices");
    var pricesDiv = document.getElementById("category-prices");
    pricesDiv.style.display = "none";
    for (var element in elementWorth) {
        if (elementWorth[element] <= 0) { continue }
        var name = (elements[element].name||element).replace(/_/g, " ").replace(".","   ").replace(/\w\S*/g, function(txt){return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();}).replace("   ",".");
        // create text with the name of the element and its worth, separated by •
        var text = name+"="+elementWorth[element] + " • ";
        pricesDiv.insertAdjacentHTML("beforeend",`${text}`);
    }
    pricesDiv.innerHTML = pricesDiv.innerHTML.slice(0,-2);
    pricesDiv.innerHTML = "<p style='font-family:Arial'>"+pricesDiv.innerHTML+"</p>";
});
runAfterLoad(function(){
    checkUnlock = function(element) {
        return;
    }
    oldClearAll = clearAll;
    clearAll = function() {
        if (currentPixels && currentPixels.length > 0) {
            for (var i = 0; i < currentPixels.length; i++) {
                var pixel = currentPixels[i];
                if (pixel && pixel.element) {
                    survivalAdd(pixel.element,1);
                }
            }
        }
        oldClearAll();
    }
    mouseAction = function(e,mouseX,mouseY,startPos) {
        if (mouseType == "left") {
            mouse1Action(e,mouseX,mouseY,startPos);
        }
        else if (mouseType == "right") { mouse2Action(e,mouseX,mouseY,startPos); }
        else if (mouseType == "middle") { mouseMiddleAction(e,mouseX,mouseY); }
    }
    mouse1Action = function(e,mouseX=undefined,mouseY=undefined,startPos) {
        if (currentElement === "erase") { mouse2Action(e,mouseX,mouseY); return; }
        else if (currentElement === "pick") { mouseMiddleAction(e,mouseX,mouseY); return; }
        // If x and y are undefined, get the mouse position
        if (mouseX == undefined && mouseY == undefined) {
            // var canvas = document.getElementById("game");
            // var ctx = canvas.getContext("2d");
            lastPos = mousePos;
            mousePos = getMousePos(canvas, e);
            var mouseX = mousePos.x;
            var mouseY = mousePos.y;
        }
        var cooldowned = false;
        if ((mouseSize===1 || elements[currentElement].maxSize===1) && elements[currentElement].cooldown) {
            if (pixelTicks-lastPlace < elements[currentElement].cooldown) {
                return;
            }
            cooldowned = true;
        }
        lastPlace = pixelTicks;
        startPos = startPos || lastPos
        if (!(isMobile || (cooldowned && startPos.x===lastPos.x && startPos.y===lastPos.y) || elements[currentElement].tool || elements[currentElement].category==="tools")) {
            var coords = lineCoords(startPos.x,startPos.y,mouseX,mouseY);
        }
        else { var coords = mouseRange(mouseX,mouseY); }
        var element = elements[currentElement];
        var mixList = [];
        // For each x,y in coords
        for (var i = 0; i < coords.length; i++) {
            var x = coords[i][0];
            var y = coords[i][1];

            if (currentElement === "mix") {
                if (!isEmpty(x,y,true)) {
                    var pixel = pixelMap[x][y];
                    if (!(elements[pixel.element].movable !== true || elements[pixel.element].noMix === true) || shiftDown) {
                        mixList.push(pixel);
                    }
                }
            }
            else if (elements[currentElement].tool && !(elements[currentElement].canPlace && isEmpty(x,y))) {
                // run the tool function on the pixel
                if (!isEmpty(x,y,true)) {
                    var pixel = pixelMap[x][y];
                    // if the current element has an ignore property and the pixel's element is in the ignore property, don't do anything
                    if (elements[currentElement].ignore && elements[currentElement].ignore.indexOf(pixel.element) != -1) {
                        continue;
                    }
                    elements[currentElement].tool(pixel);
                }
            }
            else if (isEmpty(x, y)) {
                if (survivalCount(currentElement) < 1 && elements[currentElement].category !== "tools") {
                    return;
                }
                createPixel(currentElement,x,y);
                if (pixelMap[x][y] && currentElement === pixelMap[x][y].element && (elements[currentElement].customColor || elements[currentElement].singleColor)) {
                    pixelMap[x][y].color = pixelColorPick(pixelMap[x][y],currentColorMap[currentElement]);
                }
                if (elements[currentElement].category !== "tools") { survivalRemove(currentElement,1); }
            }
        }
        if (currentElement == "mix") {
            for (var i = 0; i < mixList.length; i++) {
                var pixel1 = mixList[Math.floor(Math.random()*mixList.length)];
                var pixel2 = mixList[Math.floor(Math.random()*mixList.length)];
                swapPixels(pixel1,pixel2);
                mixList.splice(mixList.indexOf(pixel1),1);
                mixList.splice(mixList.indexOf(pixel2),1);
                if (elements[pixel1.element].onMix) {
                    elements[pixel1.element].onMix(pixel1,pixel2);
                }
                if (elements[pixel2.element].onMix) {
                    elements[pixel2.element].onMix(pixel2,pixel1);
                }
            }

        }
    }
    mouse2Action = function(e,mouseX=undefined,mouseY=undefined,startPos) {
        // Erase pixel at mouse position
        if (mouseX == undefined && mouseY == undefined) {
            // var canvas = document.getElementById("game");
            // var ctx = canvas.getContext("2d");
            lastPos = mousePos;
            mousePos = getMousePos(canvas, e);
            var mouseX = mousePos.x;
            var mouseY = mousePos.y;
        }
        if (dragStart) {
            dragStart = 0;
            for (var i = 0; i < draggingPixels.length; i++) {
                var pixel = draggingPixels[i];
                delete pixel.drag;
            }
            draggingPixels = null;
        }
        // If the current element is "pick" or "lookup", coords = [mouseX,mouseY]
        if (currentElement == "pick" || currentElement == "lookup") {
            var coords = [[mouseX,mouseY]];
        }
        else if (!isMobile) {
            startPos = startPos || lastPos
            var coords = lineCoords(startPos.x,startPos.y,mouseX,mouseY);
        }
        else {
            var coords = mouseRange(mouseX,mouseY);
        }
        // For each x,y in coords
        for (var i = 0; i < coords.length; i++) {
            var x = coords[i][0];
            var y = coords[i][1];

            if (!isEmpty(x, y)) {
                if (outOfBounds(x,y)) {
                    continue
                }
                var pixel = pixelMap[x][y];
                survivalAdd(pixel.element,1);
                delete pixelMap[x][y];
                // Remove pixel from currentPixels
                for (var j = 0; j < currentPixels.length; j++) {
                    if (currentPixels[j].x == x && currentPixels[j].y == y) {
                        currentPixels.splice(j, 1);
                        break;
                    }
                }
            }
        }
    }
})

window.addEventListener("beforeunload",function(){
    clearAll();
    saveSettings();
});
















/* === Survival: Modern Civilization extension (community add-on) ===
 * Original survival.js above is from R74nCom/sandboxels.
 * This section adds an in-game Chinese recipe book and a post-supernova
 * crafting / working steam-power chain. No free starter materials are granted.
 */
(function () {
    "use strict";
    var M = "survivalModern";
    // Mirror the base game's language choice (URL > saved selection > browser).
    // Never write or override the player's language setting.
    function selectedLanguage() {
        if (typeof langCode !== "undefined" && langCode) return langCode;
        var fromUrl=new URLSearchParams(window.location.search).get("lang");
        if (fromUrl && fromUrl!=="en") return fromUrl;
        if (settings.lang !== undefined) return settings.lang || "en";
        if (window.initialData && window.initialData.langCode) return window.initialData.langCode;
        if (typeof standalone !== "undefined" && standalone) return "en";
        var browser=(navigator.languages && navigator.languages[0]) || navigator.language || "en";
        return /^zh[-_]CN$/i.test(browser) ? "zh_cn" : "en";
    }
    var uiZh = selectedLanguage()==="zh_cn";
    function tr(zh,en) { return uiZh ? zh : en; }
    if (!settings[M]) settings[M] = {seen:{}, crafted:{}, generated:false};
    if (!settings[M].seen) settings[M].seen = {};
    if (!settings[M].crafted) settings[M].crafted = {};
    var progress = settings[M];
    // Preserve the ability to craft for saves made with older releases.
    if (Object.keys(progress.crafted).length || progress.generated) progress.novaUnlocked=true;
    var nearby = [[0,-1],[1,0],[0,1],[-1,0]];
    function neighbor(p, type) {
        for (var i=0;i<nearby.length;i++) {
            var x=p.x+nearby[i][0], y=p.y+nearby[i][1];
            if (!outOfBounds(x,y) && pixelMap[x] && pixelMap[x][y] &&
                (!type || pixelMap[x][y].element===type)) return pixelMap[x][y];
        }
        return null;
    }
    function remember(id) {
        if (!progress.seen[id]) { progress.seen[id]=true; survivalSave(); }
    }
    // Hooks are additive and keep the original inventory/shop implementation.
    var originalAdd=survivalAdd, originalBuy=survivalBuy;
    survivalAdd=function(id,amount,skipSave) {
        originalAdd(id,amount,skipSave);
        if (amount>0 && settings.survival[id]>0) remember(id);
        if (typeof smRefreshGuide==="function") smRefreshGuide();
    };
    survivalBuy=function(id) {
        var name=id.split("*")[0], before=survivalCount(name);
        originalBuy(id);
        if (name==="sun" && survivalCount(name)>before) remember("sun");
        if (typeof smRefreshGuide==="function") smRefreshGuide();
    };

    // The original Sun converts to Supernova through changePixel during cooling.
    // Do not unlock at purchase: a player must actually cool a placed Sun.
    // Vanilla already lists molten_iron once among dozens of Supernova products.
    // Add a noticeable chance of solid Iron as well as extra molten Iron, while
    // keeping the original EX:80 radius and all original products untouched.
    if (elements.supernova && Array.isArray(elements.supernova.behavior) &&
        typeof elements.supernova.behavior[1] === "string") {
        var novaRow=elements.supernova.behavior[1];
        if (novaRow.indexOf("EX:80>") !== -1 && novaRow.indexOf(" AND CH:void") !== -1 &&
            novaRow.indexOf(",iron,iron,") === -1) {
            elements.supernova.behavior[1]=novaRow.replace(" AND CH:void",
                ",iron,iron,iron,iron,iron,iron,molten_iron,molten_iron,molten_iron,molten_iron AND CH:void");
        }
    }
    // After the blast, place a few cooled iron fragments near the safest edge.
    // Raw iron released inside the hot plasma often remelts before pickup.
    var pendingIronDrops=[];
    var originalNovaChange=elements.supernova.onChange;
    elements.supernova.onChange=function(pixel,nextElement) {
        if(typeof originalNovaChange==="function") originalNovaChange.apply(this,arguments);
        if(nextElement==="void") pendingIronDrops.push({x:pixel.x,y:pixel.y,at:pixelTicks+70});
    };
    runEveryTick(function(){
        for(var n=pendingIronDrops.length-1;n>=0;n--){
            var drop=pendingIronDrops[n];
            if(pixelTicks<drop.at)continue;
            var corners=[[4,4],[width-5,4],[4,height-5],[width-5,height-5]];
            corners.sort(function(a,b){
                return (b[0]-drop.x)**2+(b[1]-drop.y)**2-((a[0]-drop.x)**2+(a[1]-drop.y)**2);
            });
            var created=0;
            for(var c=0;c<corners.length && created<8;c++){
                var base=corners[c];
                for(var dx=0;dx<4 && created<8;dx++)for(var dy=0;dy<3 && created<8;dy++){
                    var x=base[0]+dx*(base[0]<width/2?1:-1);
                    var y=base[1]+dy*(base[1]<height/2?1:-1);
                    if(outOfBounds(x,y)||!isEmpty(x,y))continue;
                    createPixel("iron",x,y);
                    if(pixelMap[x]&&pixelMap[x][y])pixelMap[x][y].temp=20;
                    created++;
                }
            }
            pendingIronDrops.splice(n,1);
        }
    });
    var originalSunChange=elements.sun.onChange;
    elements.sun.onChange=function(pixel,nextElement) {
        if (typeof originalSunChange === "function") originalSunChange.apply(this,arguments);
        if (nextElement === "supernova" && !progress.novaUnlocked) {
            progress.novaUnlocked=true;
            survivalSave();
            if (typeof smRefreshGuide === "function") smRefreshGuide();
        }
    };

    // Crafting consumes the actual survival.js inventory. No items are spawned
    // if costs are missing; each recipe yields an ordinary inventory item.
    var recipes = [
        {id:"steel", title:tr("炼钢","Make Steel"), cost:{iron:2,charcoal:1}, count:1, note:tr("把恒星残骸中的铁与木炭炼成钢。","Refine supernova iron with charcoal.")},
        {id:"glass", title:tr("烧制玻璃","Make Glass"), cost:{sand:2}, count:1, note:tr("用「砸碎」工具处理岩石会得到沙子或碎石；继续砸碎石可得沙子。","Smash rock for sand or gravel; smash gravel for sand.")},
        {id:"wire", title:tr("拉制导线","Draw Wire"), cost:{copper:2}, count:3, note:tr("铜来自超新星冷却后的熔融铜。","Cool molten copper from a supernova to obtain copper.")},
        {id:"sm_assembler", title:tr("制造合成器","Build Assembler"), cost:{iron:4,steel:2,glass:2}, count:1, note:tr("先合成，再从背包中把它放到画布上。后续机器需要画布上有一台合成器。","Craft it and place it on the canvas; advanced machines require one.")},
        {id:"sm_boiler", title:tr("制造锅炉","Build Boiler"), cost:{iron:8,steel:2,glass:4}, count:1, machine:true, note:tr("需先放置合成器；运行时让水与木炭紧贴锅炉。","Requires a placed assembler; put water and charcoal beside the boiler.")},
        {id:"sm_turbine", title:tr("制造蒸汽轮机","Build Steam Turbine"), cost:{iron:6,steel:4,copper:4}, count:1, machine:true, note:tr("需放置合成器；让蒸汽碰到轮机才能转动。","Requires an assembler; steam must touch the turbine.")},
        {id:"sm_generator", title:tr("制造发电机","Build Generator"), cost:{iron:8,steel:4,copper:6,wire:6}, count:1, machine:true, note:tr("需放置合成器；挨着正在转动的轮机，另一侧接导线／灯泡。","Requires an assembler; connect it to a spinning turbine and wire or bulb.")},
        {id:"light_bulb", title:tr("组装灯泡","Assemble Light Bulb"), cost:{glass:2,copper:1,wire:2}, count:1, machine:true, note:tr("需放置合成器；使用原版灯泡，与发电机或通电导线相连。","Requires an assembler; connect the vanilla bulb to powered wire.")},
        {id:"sm_motor", title:tr("制造电动机","Build Electric Motor"), cost:{iron:4,steel:2,copper:4,wire:4}, count:1, machine:true, note:tr("需放置合成器；导线通电后，电机亮起。","Requires an assembler; the motor lights up when powered.")},
        {id:"sm_factory", title:tr("建造工厂","Build Factory"), cost:{sm_motor:1,sm_generator:1,steel:12,glass:8,wire:8}, count:1, machine:true, note:tr("需放置合成器；通电后可把金属废料加工成导线。","Requires an assembler; powered factories turn scrap into wire.")}
    ];
    var names={sun:"太阳",iron:"铁",copper:"铜",charcoal:"木炭",steel:"钢",sand:"沙",glass:"玻璃",wire:"导线",water:"水",sm_assembler:"合成器",sm_boiler:"锅炉",sm_turbine:"蒸汽轮机",sm_generator:"发电机",light_bulb:"灯泡",sm_motor:"电动机",sm_factory:"工厂",metal_scrap:"金属废料"};
    function label(id){return uiZh ? (names[id]||id) : (elements[id] && elements[id].name ? elements[id].name : id.replace(/_/g," "));}
    function hasAssembler() {
        if (typeof currentPixels === "undefined" || !currentPixels) return false;
        for (var n=0;n<currentPixels.length;n++) {
            var p=currentPixels[n];
            if (p && p.element==="sm_assembler" && pixelMap[p.x] && pixelMap[p.x][p.y]===p) return true;
        }
        return false;
    }
    function canCraft(r) {
        if (!progress.novaUnlocked) return false;
        if (r.machine && !hasAssembler()) return false;
        for (var id in r.cost) if (survivalCount(id)<r.cost[id]) return false;
        return !!elements[r.id];
    }
    function craft(id) {
        var r=recipes.filter(function(x){return x.id===id})[0];
        if (!r || !canCraft(r)) return false;
        for (var item in r.cost) survivalRemove(item,r.cost[item],true);
        survivalAdd(r.id,r.count,true);
        progress.crafted[id]=true;
        survivalSave();
        smRefreshGuide();
        return true;
    }
    window.smModernCraft=craft;

    elements.sm_assembler={name:"Assembler",color:["#7396aa","#9bb9c6","#506f87"],behavior:behaviors.WALL,category:"machines",state:"solid",density:7800,conduct:0.3,
        desc:tr("从背包放置在画布上，再打开「合成」面板，使用库存材料合成锅炉、轮机、发电机等高级设备。取走或摧毁后暂停高级合成。","Place it on the canvas to unlock advanced recipes in Craft. Removing it disables advanced crafting.")
    };
    elements.sm_boiler={name:"Boiler",color:"#ab6960",behavior:behaviors.WALL,category:"machines",state:"solid",density:7850,conduct:0.35,
        desc:tr("贴近木炭和水，每隔一段时间消耗一粒木炭并把一格水烧成蒸汽。","Consumes neighboring charcoal and water to produce steam."),
        tick:function(p){
            if (pixelTicks%32!==0) return;
            var fuel=neighbor(p,"charcoal"), water=neighbor(p,"water");
            if (fuel && water) {
                deletePixel(fuel.x,fuel.y);
                changePixel(water,"steam");
                water.temp=130;
                // Capture steam immediately when the turbine touches its birth cell.
                // Without this, the base game's gas movement/cooling can move steam
                // away before the turbine's tick runs on a normally running canvas.
                var turbine=neighbor(water,"sm_turbine");
                if(turbine) {
                    turbine.sm_spin=pixelTicks+80;
                    deletePixel(water.x,water.y);
                }
                else pixelTempCheck(water);
                p.temp=120;
            }
        }
    };
    elements.sm_turbine={name:"Steam Turbine",color:"#868eae",behavior:behaviors.WALL,category:"machines",state:"solid",density:7800,conduct:0.5,
        desc:tr("蒸汽接触轮机时驱动转轴；须与发电机直接相邻。","Steam spins the turbine; place it next to a generator."),
        tick:function(p){
            var steam=neighbor(p,"steam");
            if (steam) {
                deletePixel(steam.x,steam.y);
                p.sm_spin=pixelTicks+80;
            }
            p.color=p.sm_spin>pixelTicks?"#94d6f2":"#868eae";
        }
    };
    elements.sm_generator={name:"Generator",color:"#aa8261",behavior:behaviors.WALL,category:"machines",state:"solid",density:7800,conduct:1,
        desc:tr("轮机转动时向相邻导线、灯泡或电动机送电；没有蒸汽会停机。","A spinning turbine powers adjacent wire, bulbs or motors; it stops without steam."),
        tick:function(p){
            var active=false;
            for(var i=0;i<nearby.length;i++) {
                var x=p.x+nearby[i][0],y=p.y+nearby[i][1];
                if(outOfBounds(x,y)||!pixelMap[x]||!pixelMap[x][y])continue;
                var q=pixelMap[x][y];
                if(q.element==="sm_turbine" && q.sm_spin>pixelTicks) active=true;
            }
            p.color=active?"#f3c96b":"#aa8261";
            if(!active) return;
            for(var j=0;j<nearby.length;j++) {
                var xx=p.x+nearby[j][0],yy=p.y+nearby[j][1];
                if(outOfBounds(xx,yy)||!pixelMap[xx]||!pixelMap[xx][yy])continue;
                var target=pixelMap[xx][yy];
                if(target.element==="wire" || target.element==="light_bulb" || target.element==="sm_motor" || target.element==="sm_factory") {
                    chargePixel(target);
                    if(!progress.generated) {
                        progress.generated=true;
                        survivalSave();
                        smRefreshGuide();
                    }
                }
            }
        }
    };
    elements.sm_motor={name:"Electric Motor",color:"#676f84",behavior:behaviors.WALL,category:"machines",state:"solid",density:7200,conduct:1,
        desc:tr("通过导线获得电力时会发亮；工厂需要一个电动机作为建造材料。","Lights up when powered by wire; needed to craft a factory."),
        tick:function(p){p.color=p.charge?"#60cfa8":"#676f84";}
    };
    elements.sm_factory={name:"Factory",color:"#7d8b96",behavior:behaviors.WALL,category:"machines",state:"solid",density:8000,conduct:1,
        desc:tr("通电时每隔一段时间把紧贴的金属废料加工成导线。","When powered, converts nearby metal scrap into wire."),
        tick:function(p){
            p.color=p.charge?"#b1d5df":"#7d8b96";
            if(!p.charge || pixelTicks%120!==0)return;
            var scrap=neighbor(p,"metal_scrap");
            if(scrap)changePixel(scrap,"wire");
        }
    };

    var guide, craftPanel, craftToggle, list, status, search;
    function text(parent,tag,content,cls) {
        var el=document.createElement(tag);el.textContent=content;
        if(cls)el.className=cls;
        parent.appendChild(el);return el;
    }
    function section(parent,title,body) {
        text(parent,"h3",title);text(parent,"p",body);
    }
    function smRefreshGuide() {
        if(!guide)return;
        var assemblerReady=hasAssembler();
        if (craftToggle) craftToggle.style.display=progress.novaUnlocked?"":"none";
        status.textContent=tr("💰 金币 ","💰 Coins ")+survivalCount("gold_coin")+" ｜ "+
            (progress.seen.sun?tr("✓ 已获得太阳","✓ Sun acquired"):tr("○ 目标：购买太阳 $500000","○ Goal: buy Sun for $500000"))+" ｜ "+
            (progress.novaUnlocked?tr("✓ 超新星已触发，合成已解锁","✓ Supernova triggered; crafting unlocked"):tr("○ 冷却太阳至超新星以解锁合成","○ Cool Sun into Supernova to unlock crafting"))+" ｜ "+
            (assemblerReady?tr("✓ 合成器已放置","✓ Assembler placed"):tr("○ 需要放置合成器","○ Place an assembler"))+" ｜ "+
            (progress.generated?tr("⚡ 已成功发电！","⚡ Power generated!"):tr("○ 等待实际发电","○ Power not yet generated"));
        if(!craftPanel || craftPanel.style.display==="none")return;
        list.replaceChildren();
        var query=(search.value||"").trim().toLowerCase();
        recipes.forEach(function(r){
            var costs=Object.keys(r.cost).map(function(id){return label(id)+" ×"+r.cost[id]+tr("（拥有 "," (have ")+survivalCount(id)+tr("）",")")}).join(" + ");
            var searchable=(r.title+" "+label(r.id)+" "+r.id+" "+costs+" "+r.note).toLowerCase();
            if(query && searchable.indexOf(query)<0)return;
            var row=text(list,"div","","sm-recipe");
            text(row,"strong",(progress.crafted[r.id]?"✓ ":"")+r.title+" → "+label(r.id)+" ×"+r.count);
            text(row,"div",costs);
            text(row,"small",r.note);
            var available=canCraft(r);
            var button=text(row,"button",available?tr("合成","Craft"):(r.machine&&!assemblerReady?tr("先放置合成器","Place assembler first"):tr("材料不足","Missing materials")));
            button.disabled=!available;
            button.addEventListener("click",function(){craft(r.id)});
        });
    }
    window.smRefreshGuide=smRefreshGuide;
    window.addEventListener("load",function(){
        var controls=document.getElementById("toolControls") || document.body;
        var toggle=text(controls,"button",tr("📖 生存合成指南","📖 Survival Guide"));
        toggle.className="controlButton";
        toggle.type="button";
        guide=document.createElement("div");guide.id="sm-modern-guide";
        guide.style.cssText="display:none;position:fixed;z-index:100000;inset:5% auto 5% 50%;transform:translateX(-50%);width:min(680px,94vw);overflow:auto;box-sizing:border-box;padding:18px 22px;background:#17212d;color:#f3f6fa;border:2px solid #a9c9e5;border-radius:14px;box-shadow:0 12px 45px #000c;font:15px/1.55 system-ui,sans-serif;text-align:left";
        var close=text(guide,"button",tr("关闭 ×","Close ×"));
        close.style.cssText="float:right;padding:6px 12px;cursor:pointer";
        close.addEventListener("click",function(){guide.style.display="none"});
        text(guide,"h2",tr("生存指南：从一棵树到现代文明","Survival Guide: From One Tree to Modern Civilization"));
        status=text(guide,"p","");status.style.cssText="padding:8px;background:#27415b;border-radius:8px";
        section(guide,tr("① 起步：种植与金币","① Start: Growing and Selling"),tr("用初始树苗／种子种植，使用「出售」工具卖掉产物赚金币；在商店购买泥土和水。右键／「拾取」工具回收地图上的材料到背包。「重置」会回收画布，但务必小心危险物质。","Grow the starter sapling and seeds. Sell products for coins; buy dirt and water in the shop. Right-click or use Pick Up to return pixels to your inventory. Reset also collects the canvas; beware dangerous materials."));
        section(guide,tr("② 冲刺太阳（原版）","② Save Up for the Sun (Vanilla)"),tr("给泥土加热成熔融泥土，再冷却得到玄武岩和岩石；把树枝烧成木炭。岩石／玄武岩与木炭在约 800–900°C 可慢慢形成钻石；卖掉钻石积攒 $500000。打开「商店」，购买「太阳」。温度、反应有随机性，多留几份备料。","Heat dirt into molten dirt, then cool it into basalt and rock. Burn tree branches for charcoal. At about 800–900°C, rock or basalt and charcoal can form diamonds. Sell diamonds until you have $500000, then buy Sun in the Shop. Keep spare materials: reactions are random."));
        section(guide,tr("③ 超新星采矿（原版）","③ Supernova Mining"),tr("把太阳放在空旷区域，持续用「冷却」降到 -100°C 以下：太阳会变为「超新星」 并爆炸，产生随机熔融铁、熔融铜等金属；本模组还会在爆炸后于较安全的画布边缘留下几块固态铁。让熔融铜冷却后，分别拾取铁／铜到背包。先做隔墙；爆炸会破坏附近东西，铜等金属仍是随机掉落。缺材料可再次攒钱买太阳。","Place Sun in an open area and cool it below -100°C. It becomes a Supernova and explodes into random molten metals. This mod also leaves several solid iron fragments near a safer canvas edge. Cool molten copper, then pick up iron and copper. The blast destroys nearby pixels and copper remains random."));
        section(guide,tr("④ 超新星后开启合成","④ Unlock Crafting"),tr("只有把太阳冷却到 -100°C 以下、实际变成超新星后，工具栏才会出现「⚒ 合成」按钮。点开它可以查看每个物品的配方并消耗真实背包库存来制作。先做钢、玻璃、导线、合成器；再把合成器放到画布上，才能制作高级机器。缺材料时按钮会说明原因。","The Craft button appears only after you cool Sun into Supernova. It shows recipes and consumes your real inventory. Make steel, glass, wire and an assembler first; place the assembler to craft advanced machines. Missing materials are shown in the menu."));
        section(guide,tr("⑤ 蒸汽发电（最终目标）","⑤ Generate Power (Main Goal)"),tr("放置锅炉，使水与木炭都直接贴着锅炉（每 32 tick 消耗 1 木炭与 1 水，产生蒸汽）。蒸汽碰到轮机，轮机会亮蓝；发电机必须贴着轮机，且发电机另一侧贴着导线或灯泡。轮机转动期间发电机亮金，并向相邻设备供电；导线可继续把电传到灯泡。顶部出现“已成功发电”表示真正输出了电力。","Put charcoal and water next to a boiler. Every 32 ticks it consumes one of each to make steam. Steam drives a touching turbine; place a generator against the turbine and wire or a bulb against the generator. A golden generator sends power into the wire. The guide confirms when power is actually generated."));
        section(guide,tr("⑥ 现代文明（额外挑战）","⑥ Modern Civilization (Extra Challenge)"),tr("接着合成电动机，再造工厂。工厂接上通电导线后，可把贴近的金属废料加工为导线。若电力停了，检查木炭、水、蒸汽通路和轮机与发电机是否相邻。","Craft an electric motor and then a factory. A powered factory can convert neighboring metal scrap into wire. If power stops, check the charcoal, water, steam path, and turbine-to-generator connection."));
        document.body.appendChild(guide);
        craftToggle=text(controls,"button",tr("⚒ 合成","⚒ Craft"));
        craftToggle.className="controlButton";
        craftToggle.type="button";
        craftToggle.style.display="none";
        craftPanel=document.createElement("div");craftPanel.id="sm-crafting-panel";
        craftPanel.style.cssText=guide.style.cssText;
        var craftClose=text(craftPanel,"button",tr("关闭 ×","Close ×"));
        craftClose.style.cssText="float:right;padding:6px 12px;cursor:pointer";
        craftClose.addEventListener("click",function(){craftPanel.style.display="none"});
        text(craftPanel,"h2",tr("超新星后的合成台","Post-Supernova Crafting"));
        text(craftPanel,"p",tr("所有配方消耗原版生存背包里的材料；高级机器还需要在画布上放置合成器。","Recipes consume your Survival inventory; advanced machines require a placed assembler."));
        search=text(craftPanel,"input","");search.placeholder=tr("搜索材料或成品：铜、导线、锅炉…","Search materials or products: copper, wire, boiler…");
        search.style.cssText="box-sizing:border-box;width:100%;padding:9px;margin:8px 0;color:#17212d";
        search.addEventListener("input",smRefreshGuide);
        list=text(craftPanel,"div","");
        var style=document.createElement("style");style.textContent="#sm-crafting-panel .sm-recipe{border:1px solid #55728a;border-radius:8px;padding:9px;margin:7px 0;background:#243448}#sm-crafting-panel .sm-recipe div{font-size:13px}#sm-crafting-panel small{display:block;color:#bfd1df}#sm-crafting-panel .sm-recipe button{margin-top:6px;padding:5px 12px;cursor:pointer}#sm-crafting-panel .sm-recipe button:disabled{opacity:.55;cursor:not-allowed}";
        document.head.appendChild(style);document.body.appendChild(craftPanel);
        toggle.addEventListener("click",function(){guide.style.display=guide.style.display==="none"?"block":"none";craftPanel.style.display="none";smRefreshGuide()});
        craftToggle.addEventListener("click",function(){if(!progress.novaUnlocked)return;craftPanel.style.display=craftPanel.style.display==="none"?"block":"none";guide.style.display="none";smRefreshGuide()});
        window.setInterval(smRefreshGuide,1000);
        document.addEventListener("keydown",function(e){if(e.key==="Escape"){guide.style.display="none";craftPanel.style.display="none"}});
        // Older saves may already own a Sun or recovered post-nova metal.
        if(survivalCount("sun") || survivalCount("iron") || survivalCount("copper")) remember("sun");
        smRefreshGuide();
    });
})();

/* Embedded Simplified Chinese language pack (upstream lang/zh_cn.json plus
 * Survival Modern names). Self-contained: no external translation fetch needed.
 */
(function () {
    "use strict";
    var zh = {"#lang.name":"简体中文","land":"地面","liquids":"液体","life":"生命","powders":"粉末","solids":"固体","energy":"能源","weapons":"武器","gases":"气体","food":"食物","machines":"机器","special":"特别","other":"其他","states":"状态","heat":"加热","cool":"冷却","erase":"拾取","drag":"拖拽","pick":"选取","mix":"搅拌","lookup":"查询","shock":"电击","paint":"绘制","sand":"沙子","water":"水","salt_water":"盐水","sugar_water":"糖水","seltzer":"苏打水","dirty_water":"脏水","pool_water":"池水","dirt":"土壤","mud":"泥浆","wet_sand":"湿沙","rock":"石头","rock_wall":"石墙","mudstone":"泥岩","packed_sand":"沙坯","plant":"植物","dead_plant":"死植物","frozen_plant":"冰冻植物","grass":"草","algae":"藻类","concrete":"混凝土","wall":"墙","fire":"火","bomb":"炸弹","steam":"蒸汽","ice":"冰","rime":"雾凇","snow":"雪","slush":"雪水","packed_snow":"积雪","wood":"木头","smoke":"烟雾","magma":"岩浆","plasma":"等离子体","cold_fire":"冷火","glass":"玻璃","molten_glass":"熔融玻璃","molten_rad_glass":"熔融放射性玻璃","rad_glass":"放射性玻璃","meat":"肉","rotten_meat":"腐肉","cured_meat":"腌肉","cooked_meat":"烤肉","frozen_meat":"冰肉","salt":"盐","molten_salt":"熔融盐","sugar":"砂糖","flour":"面粉","wire":"电线","battery":"电池","cloner":"克隆机","sensor":"传感器","heater":"加热器","cooler":"冷却器","random":"随机","image":"图片","unpaint":"取消画","uncharge":"取消电","unburn":"取消烧","smash":"砸碎","filler":"填料","lattice":"格子","gravel":"沙砾","slime":"黏液","cement":"水泥","dust":"灰尘","void":"太虚","sun":"太阳","cell":"细胞","cancer":"癌","dna":"DNA","plague":"瘟疫","worm":"蠕虫","frozen_worm":"冰冻蠕虫","flea":"跳蚤","termite":"白蚁","ant":"蚂蚁","spider":"蜘蛛","web":"网","fly":"苍蝇","firefly":"荧光虫","bee":"蜜蜂","hive":"蜂巢","stink_bug":"臭虫","dead_bug":"死虫","human":"人类","body":"身体","head":"头","bird":"鸟","rat":"老鼠","frog":"青蛙","frozen_frog":"冰冻青蛙","tadpole":"蝌蚪","fish":"鱼","frozen_fish":"冰冻鱼","slug":"蛞蝓","snail":"蜗牛","burner":"燃烧机","superheater":"过热器","freezer":"冷冻器","pipe":"管","pipe_wall":"管墙","mixer":"混合器","grinder":"磨床","fuse":"保险丝","ewall":"电墙","torch":"手电筒","spout":"水龙头","udder":"乳房","bone_marrow":"骨髓","bone":"骨头","ball":"球","balloon":"气球","antipowder":"反重力粉","antimolten":"反熔","antifire":"反火","antifluid":"反重力液","antigas":"反气","vertical":"垂直","horizontal":"水平","ash":"灰烬","molten_ash":"熔融灰烬","light":"光","liquid_light":"液态光","laser":"激光","pointer":"激光笔","charcoal":"木炭","tinder":"火种","sawdust":"木屑","hail":"冰雹","hydrogen":"氢","oxygen":"氧","nitrogen":"氮","helium":"氦","anesthesia":"麻醉","carbon_dioxide":"二氧化碳","bubble":"泡泡","ammonia":"氨","liquid_ammonia":"液氨","oil":"油","lamp_oil":"灯油","propane":"丙烷","liquid_propane":"液态丙烷","methane":"甲烷","liquid_methane":"液态甲烷","stained_glass":"染色玻璃","molten_stained_glass":"熔融染色玻璃","art":"艺术","rainbow":"彩虹","static":"静电","border":"边缘","clay":"陶土","clay_soil":"黏土","brick":"砖","ruins":"废墟","porcelain":"瓷","sapling":"树苗","pinecone":"松果","evergreen":"松树","cactus":"仙人掌","kelp":"海带","seeds":"种子","grass_seed":"草种子","wheat_seed":"麦种子","straw":"稻草","paper":"纸","pollen":"花粉","flower_seed":"花种子","pistil":"雌蕊","petal":"花瓣","tree_branch":"树枝","vine":"藤蔓","bamboo_plant":"竹子植株","foam":"泡沫","acid":"酸","neutral_acid":"中性酸","acid_gas":"酸性气体","glue":"胶","soda":"苏打","gray_goo":"灰色黏液","malware":"恶意软件","ecloner":"电子克隆机","slow_cloner":"慢克隆机","clone_powder":"克隆粉","floating_cloner":"浮动克隆机","virus":"病毒","ice_nine":"冰九","strange_matter":"奇怪物质","permafrost":"永冻土","melted_butter":"融化黄油","melted_cheese":"融化奶酪","mushroom_spore":"蘑菇孢子","mushroom_stalk":"蘑菇柄","mushroom_gill":"蘑菇鳃","mushroom_cap":"蘑菇帽","hyphae":"菌丝","mycelium":"菌丝体","mulch":"覆盖物","ant_wall":"蚂蚁墙","lichen":"地衣","antimatter":"反物质","plastic":"塑料","molten_plastic":"熔融塑料","cloth":"布","cellulose":"纤维素","wax":"蜡","melted_wax":"熔化蜡","incense":"熏香","dioxin":"二恶英","insulation":"绝缘","sponge":"海绵","bamboo":"竹子","iron":"铁","copper":"铜","gold":"金","steel":"钢","galvanized_steel":"镀锌钢","zinc":"锌","silver":"银","tin":"锡","lead":"铅","nickel":"镍","aluminum":"铝","tungsten":"钨","molten_tungsten":"熔融钨","brass":"黄铜","bronze":"青铜","sterling":"英镑","gallium":"镓","molten_gallium":"熔融镓","gallium_gas":"镓气","rose_gold":"玫瑰金","purple_gold":"紫金","blue_gold":"蓝金","electrum":"金金银","pyrite":"黄铁矿","solder":"焊接","amber":"琥珀色","molten_copper":"熔融铜","molten_copper_sulfate":"熔融硫酸铜","molten_gold":"熔融金","molten_silver":"熔银","molten_iron":"铁水","molten_nickel":"熔融镍","molten_tin":"熔锡","molten_lead":"熔化铅","molten_solder":"熔化焊料","juice":"果汁","juice_ice":"果汁冰","broth":"汤","milk":"牛奶","chocolate_milk":"巧克力牛奶","fruit_milk":"水果牛奶","pilk":"气水牛奶","eggnog":"蛋奶","egg":"蛋","yolk":"蛋黄","hard_yolk":"硬蛋黄","cream":"奶油","nut_milk":"坚果奶","dough":"面团","batter":"面糊","homunculus":"何蒙库鲁兹","butter":"牛油","cheese":"芝士","rotten_cheese":"腐烂芝士","cheese_powder":"奶酪粉","chocolate":"巧克力","chocolate_powder":"巧克力粉","grape":"葡萄","vinegar":"醋","herb":"芭","lettuce":"生菜","pickle":"泡菜","tomato":"西红柿","sauce":"酱","pumpkin":"南瓜","pumpkin_seed":"南瓜种子","corn":"玉米","popcorn":"爆米花","corn_seed":"玉米种子","potato":"土豆","baked_potato":"烤土豆","mashed_potato":"薯泥","potato_seed":"马铃薯种子","root":"根","fiber":"纤维","yeast":"酵母","bread":"面包","toast":"烤面包","gingerbread":"姜饼","crumb":"屑","baked_batter":"烘焙面糊","wheat":"麦","rice":"大米","candy":"糖果","coffee_bean":"咖啡豆","coffee_ground":"咖啡粉","nut":"花生","nut_oil":"花生油","nut_meat":"花生碎","nut_butter":"花生酱","jelly":"布丁","baking_soda":"苏打粉","yogurt":"酸奶","frozen_yogurt":"冰冻酸奶","ice_cream":"冰淇凌","beans":"豆子","dry_ice":"干冰","nitrogen_ice":"氮冰","particleboard":"皮肤","skin":"皮肤","hair":"头发","alcohol":"酒","alcohol_gas":"酒气","basalt":"玄武岩","tuff":"凝灰岩","molten_tuff":"熔凝灰岩","soap":"肥皂","bleach":"漂白剂","chlorine":"氯","liquid_chlorine":"液氯","dye":"染料","ink":"墨水","mercury":"汞","mercury_gas":"汞蒸汽","solid_mercury":"固体汞","blood":"血","vaccine":"疫苗","antibody":"抗体","infection":"感染","poison":"毒剂","poison_gas":"毒气","poison_ice":"毒冰","antidote":"解毒剂","tea":"茶","coffee":"咖啡","honey":"蜂蜜","sap":"树叶","caramel":"焦糖","molasses":"糖蜜","ketchup":"蕃茄酱","mayo":"蛋黄酱","grease":"润滑脂","fat":"肥","melted_chocolate":"熔融巧克力","liquid_hydrogen":"液氢","liquid_oxygen":"液氧","liquid_nitrogen":"液氮","liquid_helium":"液氦","sodium":"钠","molten_sodium":"熔融钠","sodium_gas":"钠蒸汽","calcium":"钙","molten_calcium":"熔融钙","limestone":"石灰石","quicklime":"生石灰","slaked_lime":"熟石灰","potassium":"钾","molten_potassium":"熔融钾","potassium_gas":"钾气","magnesium":"镁","molten_magnesium":"熔融镁","thermite":"铝热剂","molten_thermite":"熔融铝热剂","slag":"矿渣","amalgam":"汞合金","molten_aluminum":"熔融铝","molten_zinc":"熔融锌","neon":"氖气","liquid_neon":"液体氖气","smog":"烟雾","stench":"臭","liquid_stench":"液体恶臭","fragrance":"香水","perfume":"香水","cyanide":"氰化物","cyanide_gas":"氰化物气体","ozone":"臭氧","liquid_ozone":"液态臭氧","cloud":"云","rain_cloud":"雨云","snow_cloud":"雪云","hail_cloud":"冰雹云","thunder_cloud":"雷云","acid_cloud":"酸云","sandstorm":"沙暴","pyrocumulus":"火积云","fire_cloud":"火云","rad_cloud":"拉德云","rad_steam":"辐射蒸汽","color_smoke":"彩色烟雾","spray_paint":"喷漆","led_r":"红灯","led_g":"绿灯","led_b":"蓝灯","light_bulb":"灯泡","sulfur":"硫","molten_sulfur":"熔融硫磺","sulfur_gas":"硫磺气体","copper_sulfate":"硫酸铜","snake":"蛇","loopy":"疯狂的粉","warp":"扭曲","midas_touch":"点石成金","radiation":"辐射","fallout":"放射性尘埃","neutron":"中子","proton":"质子","electric":"电","uranium":"铀","molten_uranium":"熔融铀","diamond":"钻石","gold_coin":"硬币","rust":"锈","oxidized_copper":"氧化铜","alga":"藻类","metal_scrap":"金属废料","glass_shard":"玻璃碎片","rad_shard":"辐射碎片","brick_rubble":"砖瓦砾","baked_clay":"烘焙粘土","clay_shard":"粘土碎片","porcelain_shard":"瓷器碎片","feather":"羽毛","confetti":"五彩纸屑","glitter":"闪粉","bead":"珠子","color_sand":"彩色沙","borax":"硼砂","epsom_salt":"泻盐","potassium_salt":"钾盐","caustic_potash":"氢氧化钾","sodium_acetate":"乙酸钠","lightning":"闪电","bless":"保佑","god_ray":"神雷","heat_ray":"热射线","freeze_ray":"冷射线","pop":"爆","explosion":"爆炸","n_explosion":"n 爆炸","supernova":"超新星","cook":"煮","incinerate":"焚化","room_temp":"房间温度","positron":"正电子","tnt":"TNT","c4":"C4","grenade":"手榴弹","dynamite":"炸药","gunpowder":"火药","ember":"人类","firework":"烟花","fw_ember":"烟火","nuke":"核武器","h_bomb":"氢弹","dirty_bomb":"脏炸弹","emp_bomb":"电子炸弹","nitro":"硝基","greek_fire":"希腊火","fireball":"火球","rocket":"火箭","antibomb":"反炸弹","cold_bomb":"冷炸弹","hot_bomb":"热炸弹","antimatter_bomb":"反物质炸弹","party_popper":"礼花","flashbang":"光榴弹","flash":"闪光","smoke_grenade":"烟榴弹","landmine":"地雷","tornado":"龙卷风","earthquake":"地震","tsunami":"海啸","blaster":"冲击波","armageddon":"世界末日","tesla_coil":"特斯拉线圈","shocker":"震惊者","pressure_plate":"压力板","primordial_soup":"原始海洋","molten_slag":"熔渣","molten_dirt":"熔化污垢","debug":"调试","prop":"性能","salt_ice":"盐水冰","sugar_ice":"糖水冰","seltzer_ice":"苏打水冰","dirty_ice":"脏冰","pool_ice":"池冰","blood_ice":"血冰","antibody_ice":"抗体 冰","infection_ice":"感染冰","unknown":"未知","slime_ice":"史莱姆 冰","antiice":"防冰","ammonia_ice":"氨 冰","propane_ice":"丙烷冰","methane_ice":"甲烷 冰","molten_brick":"熔化的砖","acid_ice":"酸 冰","soda_ice":"汽水冰","molten_steel":"钢水","molten_galvanized_steel":"熔融镀锌钢","molten_brass":"熔融黄铜","molten_bronze":"熔化青铜","molten_sterling":"熔化英镑","molten_rose_gold":"熔化玫瑰金","molten_purple_gold":"熔化紫金","molten_blue_gold":"熔蓝金","molten_electrum":"熔融金金矿","molten_pyrite":"熔融黄铁矿","broth_ice":"肉汤冰","frozen_vinegar":"冷冻醋","sauce_ice":"酱冰","alcohol_ice":"酒冰","bleach_ice":"漂白冰","chlorine_ice":"氯冰","frozen_ink":"冰冻墨水","tea_ice":"茶冰","coffee_ice":"咖啡冰","hydrogen_ice":"氢冰","oxygen_ice":"氧气 冰","molten_amalgam":"熔融汞合金","neon_ice":"霓虹灯冰","cyanide_ice":"氰化物冰","molten_alga":"熔藻","molten_metal_scrap":"熔融金属废料","molten_borax":"熔融硼砂","molten_epsom_salt":"熔盐","molten_potassium_salt":"熔融钾盐","molten_caustic_potash":"熔融氢氧化钾","molten_sodium_acetate":"熔融乙酸钠","frozen_nitro":"冷冻硝酸","#lang.credit":"squarescreamyt, pixelegend4, jaydrubies","gui.langSelectLabel":"语言","gui.titleTag":"Sandboxels - 像素点的实验","gui.pageDesc":"在这款落沙模拟器中，你可以放松身心，或用超过 500 种物质进行实验，体验热量、化学反应、密度、燃烧和爆炸。","gui.shiftButton":"↑","gui.shiftButton.title":"切换 Shift 键","gui.pauseButton":"暂停","gui.pauseButton.title":"暂停/继续 模拟","gui.frameButton":">","gui.frameButton.title":"暂停并播放一帧","gui.sizeDownButton":"-","gui.sizeDownButton.title":"缩小笔刷尺寸","gui.sizeUpButton":"+","gui.sizeUpButton.title":"增加笔刷尺寸","gui.resetButton":"重置","gui.resetButton.title":"清空整个画布","gui.replaceButton":"替换","gui.replaceButton.title":"放置时覆盖已有的像素","gui.elemSelectButton":"根据名称查找元素","gui.elemSelectButton.title":"根据名称选择元素","gui.tpsButton":"tps","gui.tpsButton.title":"改变TPS","gui.infoButton":"信息","gui.infoButton.title":"打开“元素信息”窗口","gui.savesButton":"保存","gui.savesButton.title":"打开“保存”窗口","gui.modsButton":"模组","gui.modsButton.title":"打开“模组”窗口","gui.settingsButton":"设置","gui.settingsButton.title":"打开“设置”窗口","gui.changelogButton":"更新日志","gui.feedbackButton":"反馈","gui.wikiButton":"Wiki","gui.install-button":"离线安装","gui.copyrightLabel":"版权所有","gui.stats.temp":"温度","gui.stats.elem":"元素","gui.stats.burning":"燃烧","gui.savesMenuTitle":"保存和加载","gui.saves.title":"保存和加载","gui.saves.unnamed":"未命名","gui.saves.save":"保存","gui.saves.load":"加载","gui.saves.clear":"清空","gui.saveFile":"保存到文件","gui.loadFile":"加载文件","guitemplate.saves.slot":"位置 $1","gui.savePromptTitle.slot":"保存到位置","gui.savePromptTitle.file":"保存到文件","gui.saveNameLabel":"名称","gui.saveName":"保存名称……","gui.saveInclude":"包含","gui.saveTemp":"温度","gui.saveColors":"颜色","gui.saveSettings":"设置","gui.saveMods":"模组","gui.saveRaw":"原始数据","gui.saveAuthorLabel":"创作者","gui.saveAuthor":"您的名字……","gui.saveDescLabel":"关于","gui.saveDesc":"简介……","gui.saveConfirm":"保存","gui.modWarning":"模组不必包含，包含的模组可能会对用户造成麻烦！","guitemplate.saves.overwrite":"将会重写在 $1 的存档！","gui.settingsMenuTitle":"设置","gui.settingLabel-units":"单位","gui.setting-units-m":"公制单位","gui.setting-units-i":"英制","gui.setting-units-s":"国际单位制","gui.settingLabel-bg":"背景","gui.settingLabel-unhide":"隐藏","gui.setting-unhide-0":"隐藏部分元素","gui.setting-unhide-1":"显示所有元素","gui.setting-unhide-2":"解锁已探索","gui.settingLabel-view":"默认视图","gui.setting-view-0":"重设","gui.settingLabel-pixelsize":"画布尺寸","gui.setting-pixelsize-8":"小字体","gui.setting-pixelsize-6":"中等字体","gui.setting-pixelsize-6w":"宽字体","gui.setting-pixelsize-4":"大字体","gui.settingLabel-stain":"染色","gui.settingLabel-burn":"燃烧","gui.settingLabel-clouds":"云","gui.settingLabel-resetwarning":"重置警告","gui.settingLabel-textures":"精致的像素","gui.settingLabel-precision":"准星","gui.settingLabel-invertscroll":"反转滚动","gui.settingLabel-limitless":"无限制","gui.settingLabel-cheerful":"振作模式","gui.settingLabel-events":"随机事件","gui.setting-events-0":"停用","gui.setting-events-0.005":"罕见的（用于休闲娱乐）","gui.setting-events-0.025":"常规","gui.setting-events-0.05":"恼人的","gui.setting-events-0.25":"加速（危险）","gui.settingLabel-airtemp":"气温","gui.settingLabel-airdensity":"空气密度","gui.settingLabel-abszero":"绝对零度","gui.resetDiscovered":"重置已发现","gui.resetAll":"全部重置","gui.clearMods":"清除模组","gui.clearSaves":"清除已保存","gui.settingLabel-worldgen":"世界生成","gui.setting-worldgen-off":"停用","gui.settingLabel-imageelem":"图像元素","gui.settingLabel-imagesmooth":"平滑","guitemplate.elementCount":"共 $1 元素，仍有 $2 隐藏","portal_in":"传送门入口","portal_out":"传送门出口","coral":"煤","adobe":"粘土","gui.settingLabel-theme":"主题","gui.settingsReset":"重置","gui.settingsRefresh":"刷新","gui.savesTabLocal":"本地保存","gui.savesTabFeatured":"特色保存","gui.savesTabWorkshop":"Steam Workshop 保存","gui.savesTabDiscord":"Discord 保存","lye":"碱液","molten_lye":"碱液","gui.setting-border-destroyable":"可摧毁","inventory":"背包","shop":"商店","prices":"价格","sm_assembler":"合成器","sm_boiler":"锅炉","sm_turbine":"蒸汽轮机","sm_generator":"发电机","sm_motor":"电动机","sm_factory":"工厂","sell":"出售"};
    zh["gui.editModeButton"]="编辑";
    function useChinese() {
        if (typeof langCode!=="undefined" && langCode==="zh_cn") return true;
        var fromUrl=new URLSearchParams(window.location.search).get("lang");
        if (fromUrl && fromUrl!=="en") return fromUrl==="zh_cn";
        if (settings.lang!==undefined) return settings.lang==="zh_cn";
        if (window.initialData && window.initialData.langCode) return window.initialData.langCode==="zh_cn";
        if (typeof standalone!=="undefined" && standalone) return false;
        var browser=(navigator.languages && navigator.languages[0]) || navigator.language || "en";
        return /^zh[-_]CN$/i.test(browser);
    }
    runAfterLoad(function () {
        if (!useChinese()) return;
        // Game language loader may have already run. Merge before elements are
        // finalized so original and newly crafted buttons get Chinese names.
        Object.assign(lang, zh);
        langCode = "zh_cn"; // display the detected choice; do not change settings.lang

        if(elements.sell)elements.sell.desc="出售画布上的像素，换取金币。";
        if(elements.cloner)elements.cloner.desc="同一时间只能复制一种元素。";
        // Language comes from the game's setting; do not save a new choice.
    });
    window.addEventListener("load", function () {
        // The game's GUI translation pass occurs during HTML parsing, before
        // asynchronous mods are guaranteed to have loaded. Apply embedded keys
        // after all game/mod load handlers have finished as a fallback.
        setTimeout(function () {
            if (!useChinese()) return;
            Object.keys(zh).forEach(function (key) {
                if (key.indexOf("gui.") !== 0) return;
                var entry=key.slice(4), dot=entry.lastIndexOf(".");
                var id=dot>=0 ? entry.slice(0,dot) : entry;
                var el=document.getElementById(id);
                if (!el) return;
                if (dot>=0 && entry.slice(dot+1)==="title") el.title=zh[key];
                else if (dot<0) {
                    if(el.getAttribute("type")==="button") el.value=zh[key];
                    else if(el.hasAttribute("placeholder")) el.placeholder=zh[key];
                    else el.textContent=zh[key];
                }
            });
            ["inventory","shop","prices"].forEach(function (id) {
                var el=document.getElementById("categoryButton-"+id);
                if(el)el.textContent=zh[id];
            });
            // Survival creates inventory/shop buttons before the base game's
            // final element translation pass. Refresh their visible captions.
            Object.keys(settings.survival || {}).forEach(function (id) {
                var el=document.getElementById("elementButton-"+id);
                if(el && zh[id]) el.textContent=zh[id]+"("+survivalCount(id)+")";
            });
            ["erase","sell","heat","cool","drag","mix","shock","smash","radiation"].forEach(function(id){
                var el=document.getElementById("elementButton-"+id);
                if(el && (zh[id] || id==="erase")) el.textContent=id==="erase"?"拾取":zh[id];
            });
            var shop=document.getElementById("category-shop");
            if(shop) {
                var count=shop.querySelector("#coinCount");
                if(count && count.parentNode && count.parentNode.firstChild)
                    count.parentNode.firstChild.textContent="金币：";
                var reset=shop.querySelector('button[onclick*="survivalResetCloner"]');
                if(reset)reset.firstChild.textContent="重置复制器";
                Array.from(shop.querySelectorAll("button[element]")).forEach(function(btn){
                    var sku=btn.getAttribute("element"), id=sku.split("*")[0];
                    var qty=sku.indexOf("*")>=0?parseInt(sku.split("*")[1],10):1;
                    if(zh[id])btn.textContent=zh[id]+" ("+qty+" 个 / $"+survivalShop[sku]+")";
                });
            }
            var prices=document.getElementById("category-prices");
            if(prices && typeof elementWorth!=="undefined"){
                prices.textContent=Object.keys(elementWorth).filter(function(id){return elementWorth[id]>0})
                  .map(function(id){return (zh[id]||id)+" = "+elementWorth[id]}).join(" · ");
            }
            Array.from(document.querySelectorAll("#toolControls button")).forEach(function(btn){
                if(btn.textContent.trim()==="StartOver"){
                    btn.textContent="重新开始（清空生存存档）";
                    btn.setAttribute("onclick","if(confirm('确定清空全部生存存档吗？此操作不可撤销。')){settings.survivalClone=null;settings.survival=null;saveSettings();location.reload()}");
                }
            });
            var selector=document.getElementById("langSelect");
            if(selector)selector.value="zh_cn";
        },0);
    });
})();

import Decimal from "break_infinity.js" 

import { a_buy } from "./automation.js";
import { rpoints, rebirth, rpoints_buy, r_calctotal } from "./rebirth.js";
import { pr_points } from "./prestige.js";
import { transcend, t_1_level, get_xp } from "./transcend.js";
import { reveal } from "./reveal.js";

// VARIABLES
export let points = new Decimal(1e+7);

// REBUYABLE UPGRADES
let P6_level = new Decimal(0);

export function P6_reset() {
    P6_level = new Decimal(0)
}

export function getPointSaveState() {
    return {
        points: points.toString(),
        P6_level: P6_level.toString()
    }
}

export function loadPointSaveState(state) {
    points = new Decimal(state.points)
    P6_level = new Decimal(state.P6_level)
}

export function format(num) {
    return num.gte(100000) ? num.toExponential(2) : num.toFixed(2)
}

export function reset_points() {
    points = new Decimal(0);
}

export function calcTotalGain() { 
//    console.log(r_calctotal(points))
    let listBoughtEl = document.getElementsByClassName("points-bought");
    let gain = new Decimal(0)
    let mult = r_calctotal("points")
    let tickspeed = new Decimal(1)
    let power = new Decimal(1)
 //   console.log(listBoughtEl)

    if (listBoughtEl.namedItem("P1")) {    
        gain = gain.plus(1)
    }
    if (listBoughtEl.namedItem("P2")) {
        gain = gain.plus(1)
    }
    if (listBoughtEl.namedItem("P3")) {
        mult = mult.times(2)
    }
    if (listBoughtEl.namedItem("P4")) {
        tickspeed = tickspeed.times(1.5)
    }
    if (listBoughtEl.namedItem("P5")) {
        if (document.getElementById("R8").classList.contains("rebirth-bought")) {
            mult = mult.times(Decimal.max(1, Decimal.min(1e+12, points).pow(0.2).dividedBy(4)))
        } else if (document.getElementById("P8").classList.contains("points-bought")) {
            mult = mult.times(Decimal.max(1, Decimal.min(30000, points).sqrt().dividedBy(4)))
        } else {
            mult = mult.times(Decimal.max(1, Decimal.min(1000, points).sqrt().dividedBy(5)))
        }
    }
    if (P6_level.gt(0)) {
        mult = mult.times(new Decimal(1.3).pow(P6_level))
    }
    if (listBoughtEl.namedItem("P7")) {
        gain = gain.plus(4)
    }
    if (listBoughtEl.namedItem("P9")) {
        mult = mult.times(3)
    }
    if (listBoughtEl.namedItem("P10")) {
        if (document.getElementById("P13").classList.contains("points-bought")) {
            mult = mult.times(Decimal.max(1, new Decimal(20).minus(new Decimal(Decimal.log10(points.plus(1))).times(1.5))))
        } else {
            mult = mult.times(Decimal.max(1, new Decimal(10).minus(new Decimal(Decimal.log10(points.plus(1))))))
        }
    }
    if (listBoughtEl.namedItem("P11")) {
        power = power.times(1.2)
    }
    if (listBoughtEl.namedItem("P12")) {
        mult = mult.times(5)
    }
    if (document.getElementById("pr_2").classList.contains("prestige-bought")) {
        power = power.times(1.3)
    }
    return (document.getElementById("R13").classList.contains("rebirth-bought")) ? (gain.times(mult).times(tickspeed.pow(3))).pow(power) : (gain.times(mult).times(tickspeed)).pow(power)
}

// POINTS LOOP
setInterval(() => {
    points = points.plus(calcTotalGain().dividedBy(100))
    document.getElementById("pointsCount").textContent = format(points)
    document.getElementById("pointsPerSec").textContent = format(calcTotalGain());
    if (rpoints.gt(0)) {
        document.getElementById("rpointsCounter").classList.remove("hide")
    }
    if (pr_points.gt(0)) {
        document.getElementById("pr_pointsCounter").classList.remove("hide")
    }
//console.log(new Decimal(Decimal.log10(pr_points)).pow(0.4))
}, 10);

setInterval(() => {
    document.getElementById("P6Times").textContent = P6_level
    document.getElementById("P6Cost").textContent = new Decimal(250).times((P6_level.plus(1)).pow(new Decimal(1.5))).toFixed(0);
//    console.log((P6_level))
//    console.log(document.getElementsByClassName("points-bought").length)
})
function points_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(0);
        case "2":
            return new Decimal(5);
        case "3":
            return new Decimal(10);
        case "4":
            return new Decimal(30);
        case "5":
            return new Decimal(50);
        case "6":
            return new Decimal(250).times(P6_level.plus(1).pow(new Decimal(1.5))).toFixed(0);
        case "7":
            return new Decimal(650);
        case "8":
            return new Decimal(3000);
        case "9":
            return new Decimal(15000);
        case "10":
            return new Decimal(1000);
        case "11":
            return new Decimal(1e+8);
        case "12":
            return new Decimal(1e+10);
        case "13":
            return new Decimal(1e+15);
    }
}

export function points_buy(upgrade) {
    let upgradeEl = document.getElementById("P" + upgrade)
    if (!upgradeEl.classList.contains("hide")) {
        console.log("P" + upgrade)
        console.log((P6_level))
        console.log((P6_level instanceof Decimal))
        const cost = points_getCost(upgrade)
        if (points.gte(cost) && (!upgradeEl.classList.contains("points-bought"))) {
            if (("P" + upgrade) == "P6") {
                P6_level = P6_level.plus(1)
                points = points.minus(cost);
                reveal("P" + upgrade)
                if (P6_level.gte(5)) {
                    upgradeEl.classList.replace("points", "points-bought");
                }
            } else {
            points = points.minus(cost);
            upgradeEl.classList.replace("points", "points-bought");
            reveal("P" + upgrade)
            }
        }
    }
}

window.points_buy = points_buy;
window.a_buy = a_buy;
window.rpoints_buy = rpoints_buy;
window.rebirth = rebirth;
window.transcend = transcend;






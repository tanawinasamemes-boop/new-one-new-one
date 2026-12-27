import Decimal from "break_infinity.js"
import { points, reset_points, format, P6_reset, calcTotalGain } from "./script.js";
import { rpoints, rebirth, rpoints_buy, r_calctotal, reset_rpoints, rpoints_reset_rebuyables } from "./rebirth.js";
import { pr_points, pr_points_buy, pr_calctotal, pr_reset} from "./prestige.js"
import { reveal } from "./reveal.js";

export let t_points = new Decimal(0);
export let t_1_level = new Decimal(0);

export let xp_level = new Decimal(1)
export let xp = new Decimal(0)
export let xp_gain = new Decimal(1)
export let xp_req = new Decimal(0)

export function getTranscendSaveState() {
    return {
        t_points: t_points.toString(),
        t_1_level: t_1_level.toString(),
        xp: xp.toString(),
        xp_level: xp_level.toString(),
    }
}

export function loadTranscendSaveState(state) {
    t_points = new Decimal(state.t_points)
    t_1_level = new Decimal(state.t_1_level === undefined ? "0" : state.t_1_level)
    xp = new Decimal(state.xp === undefined ? "0" : state.xp)
    xp_level = new Decimal(state.xp_level === undefined ? "1" : state.xp_level)
    xp_req = xp_formula("req")
} 

export function transcend_formula() {
    return (Decimal.max(1, ((new Decimal(2).pow(Decimal.log10(pr_points)).minus(12)).times(t_calcTotal("transcend")))))
}

export function transcend() {
    let pr_listBoughtEl = document.querySelectorAll(".prestige-bought")
    if (pr_points.gte(5000)) {
        t_points = t_points.plus(transcend_formula())
        pr_reset()
        for (let i = 0; i < pr_listBoughtEl.length; i++) {
            pr_listBoughtEl[i].classList.replace("prestige-bought", 'prestige')
        }
        reveal("transcend") 
    }
}

export function xp_calc() {
    let gain = new Decimal(1)
    let mult = new Decimal(1)
    if (document.getElementById("t_4".classList.contains("transcend-bought"))) {
        gain = gain.plus(3)
    }
}

export function get_xp() {
    xp = xp.plus(xp_gain)
    if (xp.gte(xp_req)) {
        xp = new Decimal(0)
        xp_level = xp_level.plus(xp_calc())
    }
}

export function xp_formula(type) {
    if (type === "points") {
        return ((new Decimal(1.98).plus(xp_level.times(0.02))).pow(xp_level))
    }
    if (type === "rebirth") {
        return (new Decimal(1.8).pow(xp_level))
    }
    if (type === "transcend") {
        return (new Decimal(1.25).pow(Decimal.floor(xp_level.dividedBy(5))))
    }
    if (type === "req") {
        return new Decimal(1.7).pow(xp_level).plus(4)
    }
}

export function t_calcTotal(layer) {
    let listBoughtEl = document.getElementsByClassName("transcend-bought")
    if (layer === "points") {
        let mult = new Decimal(1)
        let tickspeed = new Decimal(1)
        if (t_1_level.gt(0)) {
            tickspeed = tickspeed.times(new Decimal(150).pow(t_1_level))
        }
        if (xp_level.gt(0)) {
            mult = mult.times(xp_formula("points"))
        }
        return (document.getElementById("R13").classList.contains("rebirth-bought")) ? mult.times(tickspeed.pow(3)) : mult.times(tickspeed)
    }
    if (layer === "rebirth") {
        let r_mult = new Decimal(1)
        if (t_1_level.gt(0)) {
            r_mult = r_mult.times(new Decimal(5).pow(t_1_level))
        }
        if (listBoughtEl.namedItem("t_2")) {
            r_mult = r_mult.times(new Decimal(Decimal.log2(points)).pow(new Decimal(1).plus((new Decimal(Decimal.log10(points)))).dividedBy(30))) 
        }
        if (xp_level.gt(0)) {
            r_mult = r_mult.times(xp_formula("rebirth"))
        }
        return r_mult
    }
    if (layer === "prestige") { 
        let pr_mult = new Decimal(1)
        if (t_1_level.gt(0)) {
            pr_mult = pr_mult.times(new Decimal(1.75).pow(t_1_level))
        }
        return pr_mult
    }
    if (layer === "transcend") {
        let t_mult = new Decimal(1)
        if (xp_level.gt(0)) {
            t_mult = t_mult.times(xp_formula("transcend")) 
        }
        return t_mult
    }
    return new Decimal(1)
}

export function t_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(t_1_level.plus(1).pow(2.5))
        case "2":
            return new Decimal(5)
        case "3":
            return new Decimal(25)
    }
} 

export function t_points_buy(upgrade) {
    let upgradeEl = document.getElementById("t_" + upgrade)
    const cost = t_getCost(upgrade)
    if ((!upgradeEl.classList.contains("transcend-bought")) && (t_points.gte(cost)) && !upgradeEl.classList.contains("hide"))
    if (upgrade === "1") {
        t_1_level = t_1_level.plus(1)
        t_points = t_points.minus(cost)
        reveal("t_1")
    } else {
    t_points = t_points.minus(cost)
    upgradeEl.classList.replace("transcend", "transcend-bought")
    reveal("t_" + upgrade)
    }
}

setInterval(() => {
    document.getElementById("t_pointsNext").textContent = format((pr_points.gte(5000)) ? (transcend_formula()) : new Decimal(0))
    document.getElementById("t_pointsBtnCount").textContent = format((pr_points.gte(5000)) ? (transcend_formula()) : new Decimal(0))
    document.getElementById("t_pointsCount").textContent = format(t_points)
    document.getElementById("t_1_level").textContent = t_1_level
    document.getElementById("t_1_cost").textContent = (t_1_level.plus(1).pow(2.5)).toFixed(0)
    if (t_1_level.gte(10)) {
        document.getElementById("t_1").classList.replace("transcend", "transcend-bought")
    }
    if (t_points.gt(0)) {
        document.getElementById("t_pointsCounter").classList.remove("hide")
    }
    // xp
    xp_req = xp_formula("req")
    document.getElementById("xp_gain").textContent = xp_gain
    document.getElementById("xp_current").textContent = xp
    document.getElementById("xp_req").textContent = format(xp_req)
    document.getElementById("level").textContent = xp_level
    document.getElementById("xp_p_mult").textContent = format(xp_formula("points"))
    document.getElementById("xp_r_mult").textContent = format(xp_formula("rebirth"))
    document.getElementById("xp_t_mult").textContent = format(xp_formula("transcend"))
    console.log(t_calcTotal("transcend"))
console.log(xp_formula("transcend"))
}, 10);

window.t_points_buy = t_points_buy;
window.get_xp = get_xp;
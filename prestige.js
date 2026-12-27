import Decimal from "break_infinity.js"
import { points, reset_points, format, P6_reset, calcTotalGain } from "./script.js";
import { rpoints, rebirth, rpoints_buy, r_calctotal, reset_rpoints, rpoints_reset_rebuyables } from "./rebirth.js";
import { t_calcTotal } from "./transcend.js";
import { reveal } from "./reveal.js";

export let pr_points = new Decimal("8000")

export let pr_4_level = new Decimal("0")

export function getPrestigeSaveState() {
    return {
        pr_points: pr_points.toString(),
        pr_4_level: pr_4_level.toString()
    }
}

export function loadPrestigeSaveState(state) {
    pr_points = new Decimal(state.pr_points)
    pr_4_level = new Decimal(state.pr_4_level === undefined ? "0" : state.pr_4_level)
}

export function pr_points_formula() {
    return (Decimal.max(1, new Decimal(Decimal.log10(rpoints)).dividedBy(2).pow(0.7).minus(1).times(pr_calctotal("prestige")).pow(document.getElementById("R15").classList.contains("rebirth-bought") ? 1.1 : 1)))
}

export function pr_reset() {
    let listBoughtEl = document.querySelectorAll(".points-bought")
    let r_listBoughtEl = document.querySelectorAll(".rebirth-bought")
    pr_points = pr_points.plus(pr_points_formula())
    reveal("prestige")
    document.getElementById("pr_pointsCounter").classList.remove("hide")
    console.log(listBoughtEl)
    P6_reset()
    rpoints_reset_rebuyables()
    for (const nodeId of ["P10", "P11", "P12", "P13"]) {
        document.getElementById(nodeId).classList.add("hide")
    }
    for (const connectorId of ["connector-2-3", "connector-3-3", "connector-4-4", "connector-5-3"]) {
        document.getElementById(connectorId).classList.add("hide")
    }
    for (let i = 0; i < listBoughtEl.length; i++) {
        listBoughtEl[i].classList.replace("points-bought", 'points')
    }
    for (let i = 0; i < r_listBoughtEl.length; i++) {
        r_listBoughtEl[i].classList.replace("rebirth-bought", 'rebirth')
    }
    if (document.getElementById("R8").classList.contains("rebirth-bought")) {
        document.getElementById("P5").classList.replace("points", "points-bought")
        document.getElementById("P8").classList.replace("points", "points-bought")
    }
    document.getElementById("rebirth").classList.replace("rebirth", "rebirth-bought")
    reset_rpoints()
    reset_points()
    pr_points = new Decimal(0)
    pr_4_level = new Decimal(0)
}

export function prestige() {
    if (rpoints.gte(1e+5)) {
        let listBoughtEl = document.querySelectorAll(".points-bought")
        let r_listBoughtEl = document.querySelectorAll(".rebirth-bought")
        pr_points = pr_points.plus(Decimal.max(1, new Decimal(Decimal.log10(rpoints)).dividedBy(2).pow(0.7).minus(1).times(pr_calctotal("prestige"))))
        reveal("prestige")
        document.getElementById("pr_pointsCounter").classList.remove("hide")
        console.log(listBoughtEl)
        P6_reset()
        rpoints_reset_rebuyables()
        for (const nodeId of ["P10", "P11", "P12", "P13"]) {
            document.getElementById(nodeId).classList.add("hide")
        }
        for (const connectorId of ["connector-2-3", "connector-3-3", "connector-4-4", "connector-5-3"]) {
            document.getElementById(connectorId).classList.add("hide")
        }
        for (let i = 0; i < listBoughtEl.length; i++) {
            listBoughtEl[i].classList.replace("points-bought", 'points')
        }
        for (let i = 0; i < r_listBoughtEl.length; i++) {
            r_listBoughtEl[i].classList.replace("rebirth-bought", 'rebirth')
        }
        if (document.getElementById("R8").classList.contains("rebirth-bought")) {
            document.getElementById("P5").classList.replace("points", "points-bought")
            document.getElementById("P8").classList.replace("points", "points-bought")
        }
        document.getElementById("rebirth").classList.replace("rebirth", "rebirth-bought")
        reset_rpoints()
        reset_points()
    }
}

window.prestige = prestige

export function pr_calctotal(layer) {
    let listBoughtEl = document.getElementsByClassName("prestige-bought")
    if (layer === "points") {
        let mult = new Decimal(1)
        let tickspeed = new Decimal(1)
        let pow = new Decimal(1)
        if (listBoughtEl.namedItem("pr_1")) {
            mult = mult.times(2).pow(document.getElementsByClassName("points-bought").length)                 
        }
        if (listBoughtEl.namedItem("pr_6")) {
            tickspeed = tickspeed.times(new Decimal(1.1).pow((new Decimal.min(1500, pr_points)).times(0.1)))
        }
        return (document.getElementById("R13").classList.contains("rebirth-bought")) ? mult.times(t_calcTotal("points")).times(tickspeed.pow(3)) : mult.times(t_calcTotal("points")).times(tickspeed)
    }
    if (layer === "rebirth") {
        let r_mult = new Decimal(1)
        if (listBoughtEl.namedItem("pr_1")) {
            r_mult = r_mult.times(1.3).pow(document.getElementsByClassName("rebirth-bought").length)       
        }
        if (listBoughtEl.namedItem("pr_5")) {
            r_mult = r_mult.times(new Decimal(Decimal.log10(calcTotalGain())).dividedBy(1.5))
        }
        return t_calcTotal("rebirth").times(r_mult)
    }
    if (layer === "prestige") {
        let pr_mult = new Decimal(1)
        if (document.getElementById("R10").classList.contains("rebirth-bought")) {
            pr_mult = pr_mult.times(2.5)
        }
        if (pr_4_level.gt(0)) {
            pr_mult = pr_mult.times(new Decimal(1.75).pow(pr_4_level))
        }
        if (listBoughtEl.namedItem("pr_7")) {
            pr_mult = pr_mult.times(new Decimal(Decimal.log10(pr_points)).pow(1.25))
        }
        if (document.getElementById("R14").classList.contains("rebirth-bought")) {
            pr_mult = pr_mult.times(2)
        }
        if (listBoughtEl.namedItem("pr_8")) {
            pr_mult = pr_mult.times(2)
        }
        return t_calcTotal("prestige").times(pr_mult)
    }
    return new Decimal(1)
}

export function pr_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(1);
        case "2":
            return new Decimal(3);
        case "3":
            return new Decimal(6);
        case "4":
            return new Decimal(2).times(new Decimal(5).pow(pr_4_level.plus(1)));
        case "5":
            return new Decimal(30)
        case "6":
            return new Decimal(120)
        case "7":
            return new Decimal(400)
        case "8":
            return new Decimal(15000)
    }
}
export function pr_points_buy(upgrade) {
    let upgradeEl = document.getElementById("pr_" + upgrade)
    const cost = pr_getCost(upgrade)
    if ((!upgradeEl.classList.contains("hide")) && (!upgradeEl.classList.contains("prestige-bought")) && (pr_points.gte(cost)))
    if (("pr_" + upgrade) == "pr_4") {
        pr_4_level = pr_4_level.plus(1)
        pr_points = pr_points.minus(cost);
        if (pr_4_level.gte(5)) {
            upgradeEl.classList.replace("prestige", "prestige-bought");
        }
        reveal("pr_" + upgrade)   
    } else {
    console.log(cost)
    pr_points = pr_points.minus(cost);
    upgradeEl.classList.replace("prestige", "prestige-bought");
    reveal("pr_" + upgrade)
    }
}

setInterval(() => {
    document.getElementById("pr_pointsCount").textContent = format(pr_points)
    document.getElementById("pr_pointsBtnCount").textContent = (rpoints.gte(100000)) ? format(pr_points_formula()) : 0.00
    document.getElementById("pr_pointsNext").textContent = (rpoints.gte(100000)) ? format(pr_points_formula()) : 0.00
//    console.log(format(Decimal.max(1, new Decimal(Decimal.log10(rpoints)).dividedBy(2).pow(0.7).minus(1).times(pr_calctotal("prestige")))))

    document.getElementById("pr_4_btn_level").textContent = pr_4_level
    document.getElementById("pr_4_btn_cost").textContent = new Decimal(2).times(new Decimal(5).pow(pr_4_level.plus(1)));
    document.getElementById("prestige").classList.add("prestige-bought")
}, 10);

window.pr_points_buy = pr_points_buy;
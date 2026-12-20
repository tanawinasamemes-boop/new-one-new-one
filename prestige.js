import Decimal from "break_infinity.js"
import { points, reset_points, format, P6_reset, reveal } from "./script.js";
import { rpoints, rebirth, rpoints_buy, r_calctotal, reset_rpoints, rpoints_reset_rebuyables } from "./rebirth.js";

export let pr_points = new Decimal("0")

export function getPrestigeSaveState() {
    return { pr_points: pr_points.toString() }
}

export function loadPrestigeSaveState(state) {
    pr_points = new Decimal(state.pr_points)
}

export function prestige() {
    if (rpoints.gte(1e+5)) {
        let listBoughtEl = document.querySelectorAll(".points-bought")
        let r_listBoughtEl = document.querySelectorAll(".rebirth-bought")
        pr_points = pr_points.plus(new Decimal(Decimal.log10(rpoints)).dividedBy(5).pow(0.7).times(pr_calctotal("prestige")))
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
        return mult.times(tickspeed)
    }
    if (layer === "rebirth") {
        let r_mult = new Decimal(1)
        if (listBoughtEl.namedItem("pr_1")) {
            r_mult = r_mult.times(1.3).pow(document.getElementsByClassName("rebirth-bought").length)       
        }
        return r_mult
    }
    if (layer === "prestige") {
        let pr_mult = new Decimal(1)
        if (document.getElementById("R10").classList.contains("rebirth-bought")) {
            pr_mult = pr_mult.times(2.5)
        }
        return pr_mult
    }
    return new Decimal(1)
}

export function pr_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(1);
        case "2":
            return new Decimal(3);
    }
}
export function pr_points_buy(upgrade) {
    let upgradeEl = document.getElementById("pr_" + upgrade)
    const cost = pr_getCost(upgrade)
        console.log(cost)
        pr_points = pr_points.minus(cost);
        upgradeEl.classList.replace("prestige", "prestige-bought");
        reveal("pr_" + upgrade)
}

setInterval(() => {
    document.getElementById("pr_pointsCount").textContent = format(pr_points)
    document.getElementById("pr_pointsBtnCount").textContent = (rpoints.gte(100000)) ? format(new Decimal(Decimal.log10(rpoints)).dividedBy(5).pow(0.7).times(pr_calctotal("prestige"))) : 0.00
    document.getElementById("pr_pointsNext").textContent = (rpoints.gte(100000)) ? format(new Decimal(Decimal.log10(rpoints)).dividedBy(5).pow(0.7).times(pr_calctotal("prestige"))) : 0.00
}, 10);

window.pr_points_buy = pr_points_buy;
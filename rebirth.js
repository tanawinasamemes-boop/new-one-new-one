import Decimal from "break_infinity.js"
import { points, reset_points, format, P6_reset } from "./script.js";
import { pr_calctotal, pr_points } from "./prestige.js";
import { reveal } from "./reveal.js";

export let rpoints = new Decimal(1e+7);
export let R8_bought = false;

// REBUYABLES
let R1_level = new Decimal(0)
let R7_level = new Decimal(0)

export function rpoints_op(amount, type) {
    if (type == add) {
        rpoints.plus(amount)
    }
    if (type == subtract) {
        rpoints.minus(amount)
    }
    if (type == reset) {
        rpoints = new Decimal(0)
    }
}

export function reset_rpoints() {
    rpoints = new Decimal(0)
}
export function rpoints_reset_rebuyables() {
    R1_level = new Decimal(0)
    R7_level = new Decimal(0)
}

export function getRebirthSaveState() {
    return {
        rpoints: rpoints.toString(),
        R1_level: R1_level.toString(),
        R7_level: R7_level.toString()
    }
}

export function loadRebirthSaveState(state) {
    rpoints = new Decimal(state.rpoints)
    R1_level = new Decimal(state.R1_level)
    R7_level = new Decimal(state.R7_level)
}

export function r_calctotal(layer) {
    let listBoughtEl = document.getElementsByClassName("rebirth-bought")
    if (layer === "points") {
        let mult = new Decimal(1)
        let tickspeed = new Decimal(1)
        if (R1_level.gt(0)) {
            tickspeed = tickspeed.times(new Decimal(1.65).pow(R1_level))
        }
        if (listBoughtEl.namedItem("R3")) {
            mult = mult.times(1.25).pow(document.getElementsByClassName("points-bought").length)
        }
        if (listBoughtEl.namedItem("R5")) {
            if (listBoughtEl.namedItem("R6")) {
            mult = mult.times((Decimal.min(1e+10, rpoints).plus(1)).pow(0.8))
            } else {
                mult = mult.times((Decimal.min(1e+10, rpoints).plus(1)).pow(0.3))                
            }
        }
        if (R7_level.gt(0)) {
            mult = mult.times(new Decimal(1.8).pow(R7_level))
        }
        if (listBoughtEl.namedItem("R9")) {
            mult = mult.times(10)
        }
        if (listBoughtEl.namedItem("R12")) {
            mult = mult.times(1e+10)
        }   
    return (document.getElementById("R13").classList.contains("rebirth-bought")) ? pr_calctotal("points").times(mult).times(tickspeed.pow(3)) : pr_calctotal("points").times(mult).times(tickspeed)
    }
    if (layer === "rebirth") {
        let r_mult = new Decimal(1)
        if (listBoughtEl.namedItem("R2")) {
            r_mult = r_mult.times(2) 
        }
        if (R7_level.gt(0)) {
            r_mult = r_mult.times(new Decimal(1.35).pow(R7_level))
        }
        if (listBoughtEl.namedItem("R9")) {
            r_mult = r_mult.times(3)
        } 
        if (listBoughtEl.namedItem("R11")) {
            if (listBoughtEl.namedItem("R14")) {
                r_mult = r_mult.times(new Decimal(Decimal.log10(Decimal.min(1e+70, rpoints))).pow(0.8))
            } else {
            r_mult = r_mult.times(new Decimal(Decimal.log10(Decimal.min(1e+30, rpoints))).pow(0.5))
            }
        }
        return pr_calctotal("rebirth").times(r_mult) 
    }
    return new Decimal(1)
}

export function rpoints_formula() {
    return points.dividedBy(1e5)
        .pow(document.getElementById("pr_3").classList.contains("prestige-bought") ? new Decimal(0.4) : new Decimal(0.25))
        .times(r_calctotal("rebirth"))
        .pow(document.getElementById("pr_8").classList.contains("prestige-bought") ? new Decimal(1.3) : new Decimal(1))
}

export function rebirth() {
    if (points.gte(1e+5) && (!document.getElementById("rebirth").classList.contains("hide"))) {
        let listBoughtEl = document.querySelectorAll(".points-bought")
//        rpoints = document.getElementById("pr_3").classList.contains("prestige-bought") ? rpoints.plus((points.dividedBy(1e5).pow(0.4).times(r_calctotal("rebirth"))).pow(document.getElementById("pr_8").classList.contains("prestige-bought") ? new Decimal(1.3) : new Decimal(1))) : rpoints.plus((points.dividedBy(1e5).pow(0.25).times(r_calctotal("rebirth"))).pow(document.getElementById("pr_8").classList.contains("prestige-bought") ? new Decimal(1.3) : new Decimal(1)))
        rpoints = rpoints.plus(rpoints_formula())
        document.getElementById("rpointsCounter").classList.remove("hide")
        console.log(listBoughtEl)
        P6_reset()
        reveal("rebirth")
        for (let i = 0; i < listBoughtEl.length; i++) {
            listBoughtEl[i].classList.replace("points-bought", 'points')
        }
        if (document.getElementById("R8").classList.contains("rebirth-bought")) {
            document.getElementById("P5").classList.replace("points", "points-bought")
            document.getElementById("P8").classList.replace("points", "points-bought")
        }
        reset_points()
    }
}

setInterval(() => {
    document.getElementById("rpointsCount").textContent = format(rpoints)
    document.getElementById("rpointsBtnCount").textContent = points.gte(100000) ? format(rpoints_formula()) : 0.00
    document.getElementById("rpointsNext").textContent = points.gte(100000) ? format(rpoints_formula()) : 0.00
    document.getElementById("R1_btn_level").textContent = R1_level
    document.getElementById("R1_cost").textContent = format(R1_level.plus(1).times(0.1).pow(1.25))
    document.getElementById("R7_btn_level").textContent = R7_level
    document.getElementById("R7_cost").textContent = format(new Decimal(30).times(new Decimal(R7_level.plus(1).pow(new Decimal(2.3).plus(R7_level.times(0.2))))))
}, 10);

export function rpoints_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(R1_level.plus(1).times(0.1).pow(1.25))
        case "2": 
            return new Decimal(2)
        case "3":
            return new Decimal(5)
        case "4":
            return new Decimal(10)
        case "5":
            return new Decimal(30)
        case "6":
            return new Decimal(50)
        case "7":
            return new Decimal(30).times(new Decimal(R7_level.plus(1).pow(new Decimal(2.3).plus(R7_level.times(0.2)))))
        case "8":
            return new Decimal(300)
        case "9":
            return new Decimal(2000)
        case "10":
            return new Decimal(1.5e+7)
        case "11":
            return new Decimal(1e+9)
        case "12":
            return new Decimal(1e+12)
        case "13":
            return new Decimal(1e+20)
        case "14":
            return new Decimal(1e+33)
        case "15":
            return new Decimal(1e+75)
    }
}

export function rpoints_buy(upgrade) {
    let upgradeEl = document.getElementById("R" + upgrade)
    const cost = rpoints_getCost(upgrade)
    if (rpoints.gte(cost) && (!upgradeEl.classList.contains("rebirth-bought")) && (!upgradeEl.classList.contains("hide"))) {
        if (("R" + upgrade) == "R1") {
            R1_level = R1_level.plus(1)
            console.log(R1_level)
            reveal("R1")
            rpoints = rpoints.minus(cost);
            document.getElementById("R1_btn_level").textContent = R1_level
            document.getElementById("R1_cost").textContent = format(R1_level.plus(1).times(0.1).pow(1.25))
            console.log(R1_level)
            if (R1_level.gte(10)) {       
                document.getElementById("R1").classList.replace("rebirth", "rebirth-bought");
            }
        } else if (("R" + upgrade) == "R7") {
            R7_level = R7_level.plus(1)
            console.log(cost)
            reveal("R7")
            rpoints = rpoints.minus(cost);
            document.getElementById("R7_btn_level").textContent = R7_level
            document.getElementById("R7_cost").textContent = format(new Decimal(30).times(new Decimal(R7_level.plus(1).pow(new Decimal(2.3).plus(R7_level.times(0.2))))))
            console.log(R7_level)
            if (R7_level.gte(7)) {       
                document.getElementById("R7").classList.replace("rebirth", "rebirth-bought");
            }
        } else {
            console.log(cost)
            rpoints = rpoints.minus(cost);
            upgradeEl.classList.replace("rebirth", "rebirth-bought");
            reveal("R" + upgrade)
        }
    }
}
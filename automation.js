import Decimal from "break_infinity.js"  
import { points, points_buy, reveal } from "./script.js"
import { rpoints, rpoints_buy, r_calctotal } from "./rebirth.js"
import { pr_points_buy  } from "./prestige.js"

let auto_rebirth_at_x_times_gain = new Decimal(0)

export function getAutomationSaveState() {
    return {
        auto_rebirth_at_x_times_gain: auto_rebirth_at_x_times_gain.toString()
    }
}

export function loadAutomationSaveState(state) {
    auto_rebirth_at_x_times_gain = new Decimal(state.auto_rebirth_at_x_times_gain)
}

export function a_buy(upgrade) {
    switch(upgrade) {
        case "1":
            if (points.gte(1e+25)) {
                document.getElementById("A1").classList.replace("automation", "automation-bought")
                reveal("A1")
            }
            break;
        case "2":
            if (rpoints.gte(1e+50)) {
                document.getElementById("A2").classList.replace("automation", "automation-bought") 
            }
            if (document.getElementById("A2").classList.contains("automation-bought")) {
                auto_rebirth_at_x_times_gain = new Decimal(window.prompt("rebirth at x times current rebirth points:"))
            }
            break;
    }
}

setInterval(() => {
    if (document.getElementById("A1").classList.contains("automation-bought")) {
        document.querySelectorAll('.points[id^="P"]').forEach(upgrade => {
            points_buy(upgrade.id.slice(1))
        })
    }

    if (document.getElementById("A2").classList.contains("automation-bought")) {
        document.querySelectorAll('.rebirth[id^="R"]').forEach(upgrade => { 
            rpoints_buy(upgrade.id.slice(1))
        })
        if ((document.getElementById("pr_3").classList.contains("prestige-bought") ? rpoints.plus(points.dividedBy(1e5).pow(0.4).times(r_calctotal("rebirth"))) : rpoints.plus(points.dividedBy(1e5).pow(0.25).times(r_calctotal("rebirth")))).gte(rpoints.times(auto_rebirth_at_x_times_gain))) {
            rebirth()
        }
    }

}, 1000);
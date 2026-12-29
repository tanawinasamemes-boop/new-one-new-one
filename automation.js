import Decimal from "break_infinity.js"  
import { points, points_buy } from "./script.js"
import { rpoints, rebirth, rpoints_buy, rpoints_formula } from "./rebirth.js"
import { pr_points, pr_points_buy, pr_points_formula, prestige } from "./prestige.js"
import { reveal } from "./reveal.js"

let auto_rebirth_at_x_times_gain = new Decimal(1)
let auto_prestige_at_x_times_gain = new Decimal(1)

export function getAutomationSaveState() {
    return {
        auto_rebirth_at_x_times_gain: auto_rebirth_at_x_times_gain.toString(),
        auto_prestige_at_x_times_gain: auto_prestige_at_x_times_gain.toString()
    }
}

export function loadAutomationSaveState(state) {
    auto_rebirth_at_x_times_gain = new Decimal(state.auto_rebirth_at_x_times_gain)
    auto_prestige_at_x_times_gain = new Decimal(state.auto_prestige_at_x_times_gain)
}

export function a_buy(upgrade) {
    switch(upgrade) {
        case "1":
            if (points.gte(1)) {
                document.getElementById("A1").classList.replace("automation", "automation-bought")
                reveal("A1")
            }
            break;
        case "2":
            if (rpoints.gte(1)) {
                document.getElementById("A2").classList.replace("automation", "automation-bought") 
            }
            if (document.getElementById("A2").classList.contains("automation-bought")) {
                const threshold = window.prompt("rebirth at x times current rebirth points:")
                if (threshold !== null && /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(threshold.trim())) {
                    auto_rebirth_at_x_times_gain = new Decimal(threshold.trim())
                } else if (threshold !== null) {
                    auto_rebirth_at_x_times_gain = new Decimal(1)
                    window.alert("Enter a valid number for the threshold.")
                }
            }
            break;
        case "3":
            if (pr_points.gte(1)) {
                document.getElementById("A3").classList.replace("automation", "automation-bought") 
            }
            if (document.getElementById("A3").classList.contains("automation-bought")) {
                const threshold = window.prompt("prestige at x times current prestige points:")
                if (threshold !== null && /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(threshold.trim())) {
                    auto_prestige_at_x_times_gain = new Decimal(threshold.trim())
                } else if (threshold !== null) {
                    auto_prestige_at_x_times_gain = new Decimal(1)
                    window.alert("Enter a valid number for the threshold.")
                }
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
        if ((rpoints_formula()).gte(rpoints.times(auto_rebirth_at_x_times_gain))) {
            rebirth()
        }
    }

    if (document.getElementById("A3").classList.contains("automation-bought")) {
        document.querySelectorAll('.prestige[id^="pr_"]').forEach(upgrade => { 
            pr_points_buy(upgrade.id.slice(3))
        })
        if ((pr_points_formula()).gte(pr_points.times(auto_prestige_at_x_times_gain))) {
            prestige()
        }
    }
    console.log(auto_prestige_at_x_times_gain)

}, 1000);
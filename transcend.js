import Decimal from "break_infinity.js"
import { points, reset_points, format, P6_reset, reveal, calcTotalGain } from "./script.js";
import { rpoints, rebirth, rpoints_buy, r_calctotal, reset_rpoints, rpoints_reset_rebuyables } from "./rebirth.js";
import { pr_points, pr_points_buy, pr_calctotal, pr_reset} from "./prestige.js"

let t_points = new Decimal(0);

export function getTranscendSaveState() {
    return {
        t_points: t_points.toString(),
    }
}

export function loadTranscendSaveState(state) {
    t_points = new Decimal(state.t_points)
} 

export function transcend() {
    let pr_listBoughtEl = document.querySelectorAll(".prestige-bought")
    if (pr_points.gte(5000)) {
        t_points = t_points.plus(Decimal.max(1, (new Decimal(2).pow(Decimal.log10(pr_points)).minus(12))))
        pr_reset()
        for (let i = 0; i < pr_listBoughtEl.length; i++) {
            pr_listBoughtEl[i].classList.replace("prestige-bought", 'prestige')
        }
    }
}

setInterval(() => {
    document.getElementById("t_pointsNext").textContent = format((pr_points.gte(5000)) ? Decimal.max(1, (new Decimal(2).pow(Decimal.log10(pr_points)).minus(12))) : new Decimal(0))
    document.getElementById("t_pointsBtnCount").textContent = format((pr_points.gte(5000)) ? Decimal.max(1, (new Decimal(2).pow(Decimal.log10(pr_points)).minus(12))) : new Decimal(0))
    document.getElementById("t_pointsCount").textContent = t_points
    if (t_points.gt(0)) {
        document.getElementById("t_pointsCounter").classList.remove("hide")
    }
}, 10);
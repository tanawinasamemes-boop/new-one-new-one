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
        return pr_mult
    }
    return new Decimal(1)
}

export function pr_getCost(upgrade) {
    switch(upgrade) {
        case "1":
            return new Decimal(1);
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
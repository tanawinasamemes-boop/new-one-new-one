export const adjacentNodes = {
    A1: { nodes: ["A2"], connectors: ["connector-2-4"] },
    A2: { nodes: ["A3"], connectors: ["connector-3-4"] },
    P1: { nodes: ["P2", "P3"], connectors: ["connector-1-1", "connector-1-2", "connector-1-3"] },
    P2: { nodes: ["P5"], connectors: ["connector-2-1"] },
    P3: { nodes: ["P4"], connectors: ["connector-2-2"] },
    P4: { nodes: ["P6"], connectors: ["connector-3-right"] },
    P5: { nodes: ["P8"], connectors: ["connector-3-left"] },
    P6: { nodes: ["P7", "P9"], connectors: ["connector-4-2", "connector-4-3"] },
    P7: { nodes: [], connectors: [] },
    P8: { nodes: [], connectors: [] },
    P9: { nodes: ["rebirth"], connectors: [] },
    P10: { nodes: ["P11"], connectors: ["connector-3-3"] },
    P11: { nodes: ["P12"], connectors: ["connector-4-4"]},
    P12: { nodes: ["P13"], connectors: ["connector-5-3"]},
    rebirth: { nodes: ["R1", "R2"], connectors: ["connector-5-1", "connector-5-2"] },
    R1: { nodes: ["R3", "R5"], connectors: ["connector-6-1", "connector-6-3"] },
    R2: { nodes: ["R4"], connectors: ["connector-6-2"] },
    R3: { nodes: ["R7"], connectors: ["connector-7-2"] },
    R4: { nodes: ["P10", "R8"], connectors: ["connector-2-3", "connector-7-3"]},
    R5: { nodes: ["R6"], connectors: ["connector-7-1"]},
    R6: { nodes: ["R10"], connectors: ["connector-8-1"]},
    R7: { nodes: ["R9"], connectors: ["connector-8-2"]},
    R8: { nodes: ["prestige"], connectors: []},
    R9: { nodes: ["R11"], connectors: ["connector-9-2"]},
    R10: { nodes: ["R12"], connectors: ["connector-9-1"]},
    R11: { nodes: ["R13"], connectors: ["connector-10-2"]},
    R12: { nodes: [], connectors: []},
    R13: { nodes: ["R14"], connectors: ["connector-11-2"]},
    R14: { nodes: ["R15"], connectors: ["connector-12-2"]},
    prestige: { nodes: ["pr_1", "pr_2", "A1"], connectors: ["connector-9-3", "connector-9-4"]},
    pr_1: { nodes: ["pr_3"], connectors: ["connector-10-3"]},
    pr_2: { nodes: ["pr_4"], connectors: ["connector-10-4"]},
    pr_3: { nodes: ["pr_5"], connectors: ["connector-11-3"]},
    pr_4: { nodes: ["pr_6"], connectors: ["connector-11-4"]},
    pr_5: { nodes: ["pr_7"], connectors: ["connector-12-3"]},
    pr_6: { nodes: [], connectors: []},
    pr_7: { nodes: ["transcend", "pr_8"], connectors: ["connector-13-2"]},
    transcend: { nodes: ["t_1", "t_2"], connectors: ["connector-13-3", "connector-13-4"]},
    t_1: { nodes: ["t_4"], connectors: ["connector-14-4"]},
    t_2: { nodes: ["t_3"], connectors: ["connector-14-3"]},
    t_3: { nodes: ["xp", "t_5"], connectors: ["connector-15-3"]}
}

export function reveal(nodeId) {
    const adjacent = adjacentNodes[nodeId];
    adjacent.nodes.forEach(id => document.getElementById(id).classList.remove("hide"));
    adjacent.connectors.forEach(id => {
    const connector = document.getElementById(id);
    connector.classList.remove("hide");
    connector.closest("svg").classList.remove("hide");
    });
}

window.reveal = reveal;
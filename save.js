import { getPointSaveState, loadPointSaveState } from "./script.js";
import { getRebirthSaveState, loadRebirthSaveState } from "./rebirth.js";
import { getPrestigeSaveState, loadPrestigeSaveState } from "./prestige.js";
import { getTranscendSaveState, loadTranscendSaveState } from "./transcend.js";
import { getAutomationSaveState, loadAutomationSaveState } from "./automation.js";

const SAVE_KEY = "incremental-game-save";
const RESET_KEY = "incremental-game-reset-generation";
const INITIAL_RESET_GENERATION = "initial";
const SAVE_VERSION = 1;
const SAVEABLE_ELEMENTS = ".tree button[id], .tree svg.connector[id], .tree svg.connector line[id]";
let resetGeneration = localStorage.getItem(RESET_KEY) || INITIAL_RESET_GENERATION;
let savingEnabled = true;

function getResetGeneration() {
    return localStorage.getItem(RESET_KEY) || INITIAL_RESET_GENERATION;
}

function getSaveState() {
    return {
        version: SAVE_VERSION,
        points: getPointSaveState(),
        rebirth: getRebirthSaveState(),
        prestige: getPrestigeSaveState(),
        transcend: getTranscendSaveState(),
        automation: getAutomationSaveState(),
        elements: Array.from(document.querySelectorAll(SAVEABLE_ELEMENTS), element => ({
            id: element.id,
            className: element.getAttribute("class") || ""
        }))
    };
}

function saveCurrentState() {
    if (getResetGeneration() !== resetGeneration) {
        savingEnabled = false;
        window.location.reload();
        return;
    }

    localStorage.setItem(SAVE_KEY, JSON.stringify(getSaveState()));
}

function isDecimalString(value) {
    return typeof value === "string" && /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value);
}

function isValidSaveState(state) {
    return state &&
        state.version === SAVE_VERSION &&
        state.points && isDecimalString(state.points.points) && isDecimalString(state.points.P6_level) &&
        state.rebirth && isDecimalString(state.rebirth.rpoints) &&
        isDecimalString(state.rebirth.R1_level) && isDecimalString(state.rebirth.R7_level) &&
        state.prestige && isDecimalString(state.prestige.pr_points) &&
        (state.prestige.pr_4_level === undefined || isDecimalString(state.prestige.pr_4_level)) &&
        (state.transcend === undefined ||
            (state.transcend && isDecimalString(state.transcend.t_points) &&
                (state.transcend.t_1_level === undefined || isDecimalString(state.transcend.t_1_level)) &&
                (state.transcend.xp === undefined || isDecimalString(state.transcend.xp)) &&
                (state.transcend.xp_level === undefined || isDecimalString(state.transcend.xp_level)))) &&
        Array.isArray(state.elements) &&
        state.elements.every(element =>
            element &&
            typeof element.id === "string" &&
            typeof element.className === "string"
        );
}

function loadSavedState() {
    const savedText = localStorage.getItem(SAVE_KEY);
    if (savedText === null) {
        return;
    }

    let state;
    try {
        state = JSON.parse(savedText);
    } catch (error) {
        console.error("Could not parse the saved game data.", error);
        window.alert("Saved data is invalid. Reset the saved data to start a new game.");
        savingEnabled = false;
        return;
    }

    if (!isValidSaveState(state)) {
        console.error("Saved game data has an unsupported version or invalid values.");
        window.alert("Saved data is invalid or unsupported. Reset the saved data to start a new game.");
        savingEnabled = false;
        return;
    }

    loadPointSaveState(state.points);
    loadRebirthSaveState(state.rebirth);
    loadPrestigeSaveState(state.prestige);
    if (state.transcend) {
        loadTranscendSaveState(state.transcend);
    }
    if (state.automation && isDecimalString(state.automation.auto_rebirth_at_x_times_gain)) {
        loadAutomationSaveState(state.automation);
    } else if (state.automation !== undefined) {
        loadAutomationSaveState({ auto_rebirth_at_x_times_gain: "1" });
        console.error("Saved auto-rebirth threshold is invalid; using its default value.");
    }
    for (const savedElement of state.elements) {
        const element = document.getElementById(savedElement.id);
        if (element && element.closest(".tree")) {
            element.setAttribute("class", savedElement.className);
        }
    }
}

function encodeSaveState(state) {
    return btoa(JSON.stringify(state))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
}

function decodeSaveState(saveString) {
    const base64 = saveString.trim().replace(/-/g, "+").replace(/_/g, "/");
    const paddedBase64 = base64 + "=".repeat((4 - base64.length % 4) % 4);
    const binary = atob(paddedBase64);
    const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
    const state = JSON.parse(new TextDecoder().decode(bytes));

    if (!isValidSaveState(state)) {
        throw new Error("Save data is invalid or uses an unsupported version.");
    }

    return state;
}

loadSavedState();

window.addEventListener("storage", event => {
    if (event.key === RESET_KEY && event.newValue !== resetGeneration) {
        savingEnabled = false;
        window.location.reload();
    }
});

window.setInterval(() => {
    if (savingEnabled) {
        saveCurrentState();
    }
}, 1000);

window.addEventListener("pagehide", () => {
    if (savingEnabled) {
        saveCurrentState();
    }
});

window.addEventListener("beforeunload", () => {
    if (savingEnabled) {
        saveCurrentState();
    }
});

document.getElementById("exportSave").addEventListener("click", () => {
    window.prompt("Copy your save string:", encodeSaveState(getSaveState()));
});

document.getElementById("importSave").addEventListener("click", () => {
    const saveString = window.prompt("Paste your save string:");
    if (saveString === null) {
        return;
    }

    let importedState;
    try {
        importedState = decodeSaveState(saveString);
    } catch (error) {
        console.error("Could not import the saved game data.", error);
        window.alert("Could not import save. Check that the save string is complete and supported.");
        return;
    }

    if (!window.confirm("Importing this save will replace your current progress. Continue?")) {
        return;
    }

    savingEnabled = false;
    localStorage.setItem(SAVE_KEY, JSON.stringify(importedState));
    window.location.reload();
});

document.getElementById("resetSave").addEventListener("click", () => {
    const confirmations = [
        "Reset all game progress? This cannot be undone.",
        "Your saved game data will be permanently deleted.",
        "Final confirmation: reset all progress now?"
    ];

    for (const message of confirmations) {
        if (!window.confirm(message)) {
            return;
        }
    }

    savingEnabled = false;
    resetGeneration = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(RESET_KEY, resetGeneration);
    localStorage.removeItem(SAVE_KEY);
    window.location.reload();
});

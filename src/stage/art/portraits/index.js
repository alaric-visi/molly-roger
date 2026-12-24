// The cast register: who can appear, how they behave on stage, and how to draw them.
import { makeKit } from "../kit.js";
import { installTextures } from "../textures.js";
import * as cast from "./cast.js";

export const MOODS = ["neutral", "pleased", "angry", "afraid", "sad", "stern", "thoughtful"];

/** Everyone who can stand on stage: how to draw them, their resting mood, and whether they are a projection. */
export const portraits = {
    "Molly Roger": { draw: cast.molly, mood: "pleased", projection: true },
    "Professor Worthington": { draw: cast.worthington, mood: "stern" },
    "Grace": { draw: cast.grace, mood: "thoughtful" },
    "Inspector Vane": { draw: cast.vane, mood: "stern" },
    "Pip": { draw: cast.pip, mood: "pleased" },
    "Lady Harrowgate": { draw: cast.harrowgate, mood: "stern" },
    "Thomas Ashby": { draw: cast.ashby, mood: "sad" },
    "Roger-and-Molly": { draw: cast.rogerAndMolly, mood: "thoughtful", projection: true },
    "The Captain": { draw: cast.captain, mood: "stern" }
};

const FULL = "0 0 200 260";
const FACE = "42 26 136 150";

let copies = 0;

/**
 * Markup for one character. The same person can be on screen twice (stage and
 * dialogue), so every copy gets its own gradient ids.
 */
export function portrait(who, { crop = "full" } = {}) {
    const entry = portraits[who];
    if (!entry) return "";
    installTextures();
    const k = makeKit(`face${++copies}`);
    const body = entry.draw(k);
    return `<svg class="portrait" viewBox="${crop === "face" ? FACE : FULL}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${k.flat(body)}</svg>`;
}

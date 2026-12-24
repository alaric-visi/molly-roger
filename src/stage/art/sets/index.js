// The set registry: story/locations.js names a set, this builds it.
import { installTextures } from "../textures.js";
import * as institution from "./institution.js";
import * as neutral from "./neutral.js";
import * as dream from "./dream.js";
import { key_art } from "./keyArt.js";

export const sets = { ...institution, ...neutral, ...dream, key_art };

const cache = new Map();

/**
 * Build (and cache) a set, e.g. buildSet("ridgewell_exterior", "after").
 * Returns { html, view, lights, air } - see kit.js.
 */
export function buildSet(name, variant) {
    installTextures();
    const key = `${name}:${variant || ""}`;
    if (!cache.has(key)) cache.set(key, sets[name](variant));
    return cache.get(key);
}

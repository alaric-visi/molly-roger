// Tailoring shared by the cast: bodies, folds, buttons, trims.
import { path, stroke, circle, texPath } from "../svg.js";
import { times } from "../random.js";

export const SHOULDERS = "M24 262C26 230 50 211 78 204C92 199 118 199 130 205C158 212 174 232 180 262Z";
export const GOLD = { base: "#c9982f", hi: "#ffe6a0", lo: "#6e4c12" };

/** The garment itself: cloth, folds, shading, and the character's colour catching the back edge. */
export function garment(k, [light, mid, dark], d = SHOULDERS, folds = "M48 262Q50 236 62 222M66 262Q66 240 74 226M160 262Q158 238 150 224M36 262Q38 244 46 232") {
    return texPath(d, k.lin([[0, dark], [0.45, mid], [1, light]], 0, 0.6, 1, 0), "cloth")
        + k.clip(d, stroke(folds, dark, 3.4, 'opacity="0.7" filter="url(#fx-soft1)"') + stroke(folds, light, 0.9, 'opacity="0.5" transform="translate(2.4 0)"')
            + path("M20 262V206H76C60 220 54 240 56 262Z", "url(#tex-hatch)", 'opacity="0.55"') + k.shade(20, 226, 164, 38, "down", 0.5)
            + stroke(d, k.lin([[0, "currentColor", 0.95], [0.5, "currentColor", 0.25], [1, light, 0.8]], 0, 0, 1, 0), 3));
}

/** Two-tone edging: braid, piping, hems. */
export const trim = (d, { base, hi }, w = 3) => stroke(d, base, w) + stroke(d, hi, w * 0.35, 'opacity="0.85"');

export const buttons = (points, metal = GOLD, r = 3) =>
    points.map(([x, y]) => circle(x + 0.6, y + 0.9, r, "#000", 'opacity="0.45"') + circle(x, y, r, metal.base) + circle(x - r * 0.3, y - r * 0.35, r * 0.42, metal.hi)).join("");

export const pearls = (x0, y0, x1, y1, sag, n, r = 2.4) => times(n, i => {
    const t = i / (n - 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(Math.PI * t) * sag;
    return circle(x, y, r, "#cfc3cc") + circle(x - r * 0.25, y - r * 0.3, r * 0.6, "#fff");
});

/** A feather along a curve-ish spine from the origin, `len` long, pointing up and back. */
export function feather(len, [dark, mid, light], bend = 0.3) {
    const tip = [-len * 0.75, -len * 0.62];
    const spine = `M0 0Q${-len * bend * 0.2} ${-len * 0.6} ${tip[0]} ${tip[1]}`;
    return path(`M0 0C${len * 0.16} ${-len * 0.45} ${-len * 0.2} ${-len * 0.86} ${tip[0]} ${tip[1]}C${-len * 0.56} ${-len * 0.36} ${-len * 0.3} ${-len * 0.16} 0 0Z`, mid)
        + times(13, i => { const t = 0.14 + i * 0.062, u = 1 - t, x = 2 * u * t * -len * bend * 0.2 + t * t * tip[0], y = 2 * u * t * -len * 0.6 + t * t * tip[1], s = len * 0.2 * Math.sin(Math.PI * t); return stroke(`M${x} ${y}q${s * 0.5} ${-s * 0.2} ${s * 0.72} ${-s * 0.9}M${x} ${y}q${-s * 0.7} ${s * 0.3} ${-s * 1.2} ${-s * 0.1}`, i % 2 ? dark : light, 0.9, 'opacity="0.7"'); })
        + stroke(spine, light, 1.3);
}

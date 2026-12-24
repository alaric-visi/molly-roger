// The set-builder's workbench. A kit collects everything one drawing needs:
// gradients, parallax layers, and the lights that atmosphere.js shines through
// the air.
//
// Each layer becomes its own SVG. Animated pieces registered with k.live() go
// in a second SVG just above, so a flickering flame never repaints the scenery.
import { circle, ellipse, rect } from "./svg.js";

const STAGE_VIEW = { w: 800, h: 300 };

/** Pale mist with nothing special going on; sets override what they need. */
const CALM_AIR = { fog: "#8a8f98", density: 0.25, shafts: [], aurora: 0, auroraColors: ["#3fd6ff", "#8a6dff"] };

export function makeKit(prefix, view = STAGE_VIEW) {
    const defs = [];
    const layers = [];
    const lights = [];
    let live = [];
    let unplaced = []; // lights waiting to learn which layer they belong to
    let n = 0;

    const id = kind => `${prefix}-${kind}${++n}`;
    const stopTags = stops => stops
        .map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`)
        .join("");
    const svg = (depth, body, cls) =>
        `<svg class="layer ${cls}" data-depth="${depth}" viewBox="0 0 ${view.w} ${view.h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

    const k = {
        view,
        id,
        def(markup) { defs.push(markup); },
        /** Everything registered live so far, for placing by hand in a flat drawing. */
        takeLive() { const markup = live.join(""); live = []; return markup; },

        /** Contents of a drawing that is one flat SVG (a portrait, a card) rather than a layered set. */
        flat: body => `<defs>${defs.join("")}</defs>${body}${k.takeLive()}`,

        lin(stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
            const i = id("l");
            defs.push(`<linearGradient id="${i}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stopTags(stops)}</linearGradient>`);
            return `url(#${i})`;
        },

        rad(stops, cx = 0.5, cy = 0.5, r = 0.5) {
            const i = id("r");
            defs.push(`<radialGradient id="${i}" cx="${cx}" cy="${cy}" r="${r}">${stopTags(stops)}</radialGradient>`);
            return `url(#${i})`;
        },

        /** Clip a drawing to a path. */
        clip(d, body, attrs = "") {
            const i = id("c");
            defs.push(`<clipPath id="${i}"><path d="${d}"/></clipPath>`);
            return `<g clip-path="url(#${i})" ${attrs}>${body}</g>`;
        },

        glow(x, y, r, color, opacity = 0.7, cls = "") {
            const fill = k.rad([[0, color, opacity], [0.35, color, opacity * 0.4], [1, color, 0]]);
            return circle(x, y, r, fill, `class="${cls}"`);
        },

        /** Light or shadow lying on a floor. */
        pool(x, y, rx, ry, color, opacity = 0.5, cls = "") {
            return ellipse(x, y, rx, ry, k.rad([[0, color, opacity], [0.5, color, opacity * 0.45], [1, color, 0]]), `class="${cls}"`);
        },

        /** Darkness gathering toward one edge of a box: "up" | "down" | "left" | "right". */
        shade(x, y, w, h, toward, opacity = 0.6, color = "#000") {
            const stops = [[0, color, 0], [1, color, opacity]];
            const axis = { up: [0, 1, 0, 0], down: [0, 0, 0, 1], left: [1, 0, 0, 0], right: [0, 0, 1, 0] }[toward];
            return rect(x, y, w, h, k.lin(stops, ...axis));
        },

        /** Register animated markup for the current layer. Returns "" so it can sit inline. */
        live(markup) { live.push(markup); return ""; },

        /** Register a light source: it glows here and lights the fog in atmosphere.js. */
        light(x, y, r, color, { strength = 1, cls = "flicker", opacity = 0.5 } = {}) {
            unplaced.push({ x, y, r, color, strength });
            return k.live(k.glow(x, y, r, color, opacity, cls));
        },

        /** Finish a parallax layer. depth 0 = fixed backdrop, ~1 = nearest the audience. */
        layer(depth, body) {
            layers.push(svg(depth, body, "still"));
            if (live.length) layers.push(svg(depth, live.join(""), "live"));
            lights.push(...unplaced.map(light => ({ ...light, depth })));
            live = [];
            unplaced = [];
        },

        /** The finished set. */
        finish(air = {}) {
            return {
                html: `<svg class="art-defs" width="0" height="0" aria-hidden="true"><defs>${defs.join("")}</defs></svg>${layers.join("")}`,
                view,
                lights,
                air: { ...CALM_AIR, ...air }
            };
        }
    };
    return k;
}

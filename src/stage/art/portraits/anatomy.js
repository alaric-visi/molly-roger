// The shared face. Every portrait is a right-facing profile in a 200x260 box;
// characters bend the same outline with small offsets instead of redrawing it.

import { rng, lerp, between, times } from "../random.js";
import { path, stroke, circle, ellipse, r1 } from "../svg.js";

/**
 * Head-and-neck outline from the nape, over the crown, down the face to the throat.
 * All offsets are in drawing units; positive pushes the feature outward (right).
 */
export function profile({ brow = 0, bridge = 0, nose = 0, noseDrop = 0, lips = 0, chin = 0, jaw = 0, crown = 0 } = {}) {
    return `M80 214C83 196 81 180 73 164C54 148 49 106 61 81C73 ${56 - crown} 98 ${45 - crown} 119 ${49 - crown}C134 52 143 64 ${145 + brow} 80`
        + `C${147 + brow} 89 ${144 + bridge} 95 ${144 + bridge} 100C${148 + bridge} 106 ${154 + nose} 114 ${160 + nose} ${121 + noseDrop}C${162 + nose} ${125 + noseDrop} ${157 + nose} 128 151 129`
        + `C151 132 151 133 152 135C${156 + lips} 136 ${156 + lips} 139 152 140.5C${156 + lips} 142 ${155 + lips} 147 149 149`
        + `C147 152 ${150 + chin} 155 ${150 + chin} 160C${149 + chin} 167 ${141 + chin} 170 134 ${170 + jaw}C127 ${171 + jaw} 122 ${174 + jaw} 118 181C115 192 117 203 123 214Z`;
}

/** Skin palettes: shadow, base, light, blush, lips, ink line. */
export const SKIN = {
    fair: { lo: "#a8674f", base: "#e6b294", hi: "#ffe2cb", blush: "#e0705c", lip: "#b8564e", ink: "#4a231c" },
    pale: { lo: "#94748a", base: "#dcc3bd", hi: "#fff0e8", blush: "#c98888", lip: "#a0606a", ink: "#3a2430" },
    ruddy: { lo: "#9c5440", base: "#dc9c7c", hi: "#ffd6b8", blush: "#d8553f", lip: "#a64f42", ink: "#43201a" },
    olive: { lo: "#81513a", base: "#cb976f", hi: "#f8d2a4", blush: "#c46848", lip: "#a04c40", ink: "#36190f" },
    ghost: { lo: "#5a48a8", base: "#c0a9e6", hi: "#fbeeff", blush: "#e77fc8", lip: "#b0489a", ink: "#2a1658" }
};

/** The mouth is drawn four ways; stage.css shows the one that fits the mood. */
function mouths({ ink, lip, hi }, fullness) {
    const lips = `<g opacity="${fullness}">${path("M151.4 133.4C147.6 133.6 143.6 136.8 140.4 139.7C145 140.8 149.4 140.6 154 140.4C155.4 137.4 154.4 134.8 151.4 133.4Z", lip)}${path("M154 140.4C149 140.8 145 140.8 140.6 140C143 143.8 146.6 146.6 150 146.8C154 145.6 155.4 142.8 154 140.4Z", lip, 'opacity="0.8"')}</g>${stroke("M150.8 143Q152.4 143.4 153 142.6", hi, 0.9, 'opacity="0.7"')}`;
    const crease = d => stroke(d, ink, 1, 'opacity="0.45"');
    return lips
        + `<g class="mouth mouth-flat">${stroke("M154 140.3C149 141 143 140.8 138.4 139.8", ink, 1.4)}</g>`
        + `<g class="mouth mouth-smile">${stroke("M154 140.3C149 142.4 142 141.4 136 135.4", ink, 1.5)}${crease("M136 131.6Q132.6 135.6 135 140")}</g>`
        + `<g class="mouth mouth-frown">${stroke("M154 140.3C149 139 143 140.6 137.4 145", ink, 1.5)}${crease("M136 142Q134 146 135.6 149")}</g>`
        + `<g class="mouth mouth-open">${path("M154 137.4C147 136 141 138.4 139 142.6C142 149.4 148 150 152 147.4Z", "#2a0c12")}${path("M153.4 138.4C149 137.4 145 138 142.6 139.6L152.6 140.8Z", "#fff4e6", 'opacity="0.9"')}</g>`;
}

function eye(k, skin, { iris, lash = 1.6 }) {
    const shape = "M122.6 101.6C126.4 95.4 133.6 93.6 139 95.4C140.6 98.4 140.2 102.4 138.4 104.8C133 106.4 126.8 105.4 122.6 101.6Z";
    const ball = path(shape, k.lin([[0, "#a59c9e"], [0.4, "#f6f0ea"], [1, "#fff"]]))
        + ellipse(136, 99.8, 3.1, 4.7, iris) + ellipse(136.4, 101.4, 2, 2.6, "#fff", 'opacity="0.22"') + ellipse(136.9, 99.8, 1.6, 2.7, "#0c0810") + circle(135.6, 97.9, 1.1, "#fff");
    return k.clip(shape, `${ball}<g class="lid">${path("M121 92H142V107H121Z", skin.base)}${path("M121 100H142V107H121Z", skin.lo, 'opacity="0.5"')}</g>`)
        + stroke("M121.4 102.2C125.6 95 133.6 92.8 139.6 95.2", skin.ink, lash) + stroke("M139.6 95.2L142.4 93.6M121.4 102.2L118.8 103", skin.ink, lash * 0.7)
        + stroke("M126 106Q132 107.8 137.6 106.2", skin.ink, 0.7, 'opacity="0.6"') + stroke("M122.6 96.4Q129 90.4 138 91.6", skin.lo, 1, 'opacity="0.8"');
}

function ear(skin) {
    return path("M91 96C83.6 91.6 77.6 98 79.6 108C81 118 85.6 127.4 91.6 126C95.6 124.6 94.8 118.6 97.4 114C101 107 99.4 98 91 96Z", skin.base)
        + path("M90.6 99.4C86 97.4 82.6 102 83.6 108.6C84.6 116 87.6 121 90 119.6C89 114 88 110 92 106Z", skin.lo, 'opacity="0.7"')
        + stroke("M95.6 101C90 97 83.6 100 85 109M95 111Q90 111 90.4 118M91 96C83.6 91.6 77.6 98 79.6 108C81 118 85.6 127.4 91.6 126", skin.ink, 0.9, 'opacity="0.7"');
}

/**
 * A complete head and neck, bare of hair.
 * opts: shape (see profile), iris, brow {color, weight}, lash, age 0-1, freckles, showEar, lips 0-1 (how much colour)
 */
export function head(k, skin, { shape = {}, iris = "#5a4632", brow = {}, lash, age = 0, freckles = false, showEar = true, lips = 0.8 } = {}) {
    const outline = profile(shape);
    const bw = brow.weight ?? 1;
    const wrinkle = (d, o = 0.5) => (age ? stroke(d, skin.ink, 0.9, `opacity="${r1(o * age * 10) / 10}"`) : "");
    const shading = path("M86 126C92 152 108 168 136 172L119 182C117 192 119 202 126 216H68C76 190 74 170 60 156Z", skin.lo, 'opacity="0.75" filter="url(#fx-soft2)"')
        + path("M48 60H92C82 92 82 120 92 152L60 160Z", skin.lo, 'opacity="0.55" filter="url(#fx-soft4)"')
        + ellipse(132, 95, 13, 8, skin.lo, 'opacity="0.5" filter="url(#fx-soft2)"')
        + ellipse(124, 124, 14, 10, skin.blush, 'opacity="0.32" filter="url(#fx-soft4)"')
        + ellipse(128, 112, 11, 5, skin.hi, 'opacity="0.55" filter="url(#fx-soft2)" transform="rotate(-18 128 112)"')
        + ellipse(130, 68, 14, 9, skin.hi, 'opacity="0.45" filter="url(#fx-soft4)"')
        + path("M143 100C143 110 146 117 149 122C145 127 140 125 139.6 119C140 110 140 104 143 100Z", skin.lo, 'opacity="0.42" filter="url(#fx-soft1)"')
        + ellipse(146, 151.6, 6.4, 2.6, skin.lo, 'opacity="0.55" filter="url(#fx-soft1)"')
        + path("M48 60H88C80 92 84 124 96 150C112 170 126 172 138 172L130 216H60Z", "url(#tex-hatch-fine)", 'opacity="0.5"')
        + stroke("M88 130C94 152 110 166 134 171", skin.ink, 0.9, 'opacity="0.4"');
    const nose = stroke("M149.4 117.4C145 118.6 143.6 124 147.6 126.8", skin.ink, 1.1, 'opacity="0.65"') + ellipse(153.2, 126.4, 2.7, 1.2, skin.ink, 'opacity="0.75"') + ellipse(155.6, 119, 2.2, 3, skin.hi, 'opacity="0.8" filter="url(#fx-soft1)"');
    const ageing = wrinkle("M146.4 127C141 131 137.4 135 136.6 142") + wrinkle("M119 98L113.6 95M118.6 102L112.6 102.4M119 105.6L114 109") + wrinkle("M118 72Q130 68 141 71M116 78Q130 74 143 77.6", 0.4) + wrinkle("M126 110Q132 113 138 110", 0.55);
    const spots = freckles ? times(13, i => circle(124 + (i * 7.3) % 21, 111 + (i * 4.7) % 10, 0.8, skin.lo, 'opacity="0.75"')) : "";
    const rim = k.lin([[0, "currentColor", 0.9], [0.35, "currentColor", 0.1], [0.72, skin.hi, 0], [1, skin.hi, 0.9]], 0, 0, 1, 0);
    return path(outline, k.lin([[0, skin.lo], [0.42, skin.base], [1, skin.hi]], 0, 0, 1, 0.12))
        + k.clip(outline, shading + mouths(skin, lips) + nose + ageing + spots + stroke(outline, rim, 3.4))
        + stroke(outline, skin.ink, 0.8, 'opacity="0.55"')
        + eye(k, skin, { iris, lash })
        + `<g class="brow">${path(`M118.6 ${91.4}C126 ${84.4 - bw} 136 ${83 - bw} 145 ${87.6 - bw * 0.4}L144 ${88.6 + bw}C136 ${86.6 + bw * 0.6} 127 ${87.8 + bw * 0.4} 118.6 91.4Z`, brow.color || "#3a261c")}</g>`
        + (showEar ? ear(skin) : "");
}

/**
 * Hair combed between two guide curves. Guides are cubic Béziers:
 * [x0,y0, x1,y1, x2,y2, x3,y3]; strands fan from one to the other.
 */
export function strands(seed, a, b, n, colors, { w = 1, stray = 2.4, opacity = 0.8 } = {}) {
    const rand = rng(seed);
    const byColor = colors.map(() => "");
    for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const p = a.map((v, j) => r1(lerp(v, b[j], t) + (j < 2 ? 0 : between(rand, -stray, stray))));
        byColor[Math.floor(rand() * colors.length)] += `M${p[0]} ${p[1]}C${p.slice(2).join(" ")}`;
    }
    return byColor.map((d, i) => (d ? stroke(d, colors[i], w, `opacity="${opacity}"`) : "")).join("");
}

/** A lock of hair: a solid mass, strands combed through it, and a coloured edge of light. */
export function lock(k, seed, d, combs, [dark, mid, light], { n = 26, w = 1 } = {}) {
    return path(d, k.lin([[0, mid], [1, dark]]))
        + k.clip(d, combs.map(([a, b], i) => strands(seed + i, a, b, n, [dark, mid, mid, light], { w })).join("") + stroke(d, "currentColor", 1.6, 'opacity="0.45"'));
}

/** Round metal-rimmed spectacles seen from the side. */
export const spectacles = (metal, glint = "#fff") =>
    stroke("M137 96L92 101", metal, 1.6) + ellipse(140.4, 100, 4.6, 8.6, "#cfe8ff", 'opacity="0.28"') + ellipse(140.4, 100, 4.6, 8.6, "none", `stroke="${metal}" stroke-width="1.7"`)
    + stroke("M138.4 94.6L141.6 104.4", glint, 1.1, 'opacity="0.75"') + stroke("M143.6 95.4Q146.6 94 147.4 97.4", metal, 1.4);

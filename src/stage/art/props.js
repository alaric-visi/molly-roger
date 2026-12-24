// Things: lamps, books, desks, instruments. Everything is drawn at (x, y) =
// the point where it stands or hangs.
import { rng, lerp, between, pick, times } from "./random.js";
import { batch, rect, path, poly, line, stroke, circle, ellipse, text, at, texRect, texPath, r1 } from "./svg.js";

const FLAME = "#ffcf7a";
const BRASS = { base: "#a87c2c", hi: "#ffe6a0", lo: "#4a3210" };

/** Vertical brass sheen. */
const brass = k => k.lin([[0, BRASS.lo], [0.3, BRASS.hi], [0.55, BRASS.base], [1, BRASS.lo]], 0, 0, 1, 0);

/** The live part of any flame: outer tongue, inner tongue, blue root. */
const flame = (x, y, s, color = FLAME) => `<g class="flame">
    ${path(`M${x} ${r1(y - 11 * s)}C${r1(x + 4.4 * s)} ${r1(y - 5 * s)} ${r1(x + 3.6 * s)} ${y} ${x} ${y}C${r1(x - 3.6 * s)} ${y} ${r1(x - 3.4 * s)} ${r1(y - 4.6 * s)} ${x} ${r1(y - 11 * s)}Z`, color)}
    ${path(`M${x} ${r1(y - 7 * s)}C${r1(x + 2.2 * s)} ${r1(y - 3 * s)} ${r1(x + 1.8 * s)} ${r1(y - 0.6 * s)} ${x} ${r1(y - 0.6 * s)}C${r1(x - 1.8 * s)} ${r1(y - 0.6 * s)} ${r1(x - 1.7 * s)} ${r1(y - 3 * s)} ${x} ${r1(y - 7 * s)}Z`, "#fff6da")}
    ${ellipse(x, y - 0.6 * s, 1.5 * s, 1.1 * s, "#6fa8ff", 'opacity="0.7"')}</g>`;

/** Glass-and-iron gas lantern. post: height of its lamp-post, or 0 to hang it from a wall bracket. */
export function gaslamp(k, x, y, s = 1, { color = FLAME, iron = "#120c08", hi = "#8a6a44", glowR = 70, post = 0, side = -1 } = {}) {
    k.light(x, y, glowR * s, color, { opacity: 0.6, strength: s });
    k.live(flame(x, y + 5 * s, s * 0.95, color));
    const mount = post
        ? rect(x - 2.6 * s, y + 12 * s, 5.2 * s, post, k.lin([[0, iron], [0.35, hi], [0.6, iron]], 0, 0, 1, 0)) + [0.02, 0.32, 0.86].map(t => rect(x - 5 * s, y + 12 * s + post * t, 10 * s, 4 * s, iron, `rx="${s}"`) + rect(x - 5 * s, y + 12 * s + post * t, 10 * s, s, hi, 'opacity="0.6"')).join("")
            + line(x - 13 * s, y + 24 * s, x + 13 * s, y + 24 * s, iron, 2.6 * s) + circle(x - 13 * s, y + 24 * s, 2.4 * s, iron) + circle(x + 13 * s, y + 24 * s, 2.4 * s, iron)
        : stroke(`M${r1(x + side * 24 * s)} ${r1(y + 30 * s)}C${r1(x + side * 6 * s)} ${r1(y + 34 * s)} ${x} ${r1(y + 26 * s)} ${x} ${r1(y + 12 * s)}M${r1(x + side * 24 * s)} ${r1(y + 20 * s)}c${r1(-side * 9 * s)} 0 ${r1(-side * 10 * s)} ${r1(10 * s)} ${r1(-side * 2 * s)} ${r1(9 * s)}`, iron, 3 * s)
            + stroke(`M${r1(x + side * 24 * s)} ${r1(y + 29 * s)}C${r1(x + side * 6 * s)} ${r1(y + 33 * s)} ${r1(x - s)} ${r1(y + 26 * s)} ${r1(x - s)} ${r1(y + 12 * s)}`, hi, 0.8 * s, 'opacity="0.7"')
            + rect(x + side * 24 * s - 2.5 * s, y + 12 * s, 5 * s, 26 * s, iron, `rx="${2 * s}"`);
    const glass = [[x - 7.5 * s, y - 9 * s], [x + 7.5 * s, y - 9 * s], [x + 5 * s, y + 9 * s], [x - 5 * s, y + 9 * s]];
    return `<g>${mount}${poly(glass, color, 'opacity="0.34"')}${poly([[x - 5.8 * s, y - 8 * s], [x - 2.4 * s, y - 8 * s], [x - 2 * s, y + 8 * s], [x - 4 * s, y + 8 * s]], "#fff", 'opacity="0.2"')}
        ${stroke(`M${glass.map(p => p.map(r1).join(" ")).join("L")}ZM${x} ${r1(y - 9 * s)}V${r1(y + 9 * s)}`, iron, 1.5 * s)}
        ${path(`M${r1(x - 10 * s)} ${r1(y - 9 * s)}Q${r1(x - 6 * s)} ${r1(y - 18 * s)} ${r1(x - 2.5 * s)} ${r1(y - 19 * s)}V${r1(y - 23 * s)}H${r1(x + 2.5 * s)}V${r1(y - 19 * s)}Q${r1(x + 6 * s)} ${r1(y - 18 * s)} ${r1(x + 10 * s)} ${r1(y - 9 * s)}Z`, iron)}
        ${stroke(`M${r1(x - 9 * s)} ${r1(y - 9.6 * s)}Q${r1(x - 5 * s)} ${r1(y - 17 * s)} ${r1(x - 2 * s)} ${r1(y - 18.4 * s)}`, hi, 0.9 * s)}${circle(x, y - 24.5 * s, 2 * s, iron)}${rect(x - 5.6 * s, y + 8.6 * s, 11.2 * s, 3.4 * s, iron, `rx="${s}"`)}</g>`;
}

/** Candle with drips and a pooled holder. */
export function candle(k, x, y, s = 1, { wax = "#e6d9ba", waxLo = "#8a7450", color = FLAME, h = 16, glowR = 62, holder = true } = {}) {
    k.light(x, y - (h + 6) * s, glowR * s, color, { opacity: 0.55, strength: 0.7 * s });
    k.live(flame(x, y - (h + 1) * s, s * 0.8, color));
    const X = d => r1(x + d * s), Y = d => r1(y - d * s);
    return `<g>${holder ? ellipse(x, y, 9 * s, 2.6 * s, BRASS.lo) + ellipse(x, y - 0.8 * s, 9 * s, 2.4 * s, BRASS.base) + ellipse(x, y - 1 * s, 6 * s, 1.5 * s, BRASS.lo) : ellipse(x, y, 7 * s, 2 * s, wax, 'opacity="0.7"')}
        ${path(`M${X(-3.4)} ${Y(0)}V${Y(h - 1)}Q${X(-2)} ${Y(h + 1.4)} ${X(0)} ${Y(h - 0.4)}T${X(3.4)} ${Y(h - 0.6)}V${Y(0)}Z`, k.lin([[0, "#fff3cf"], [0.45, wax], [1, waxLo]]))}
        ${path(`M${X(-3.4)} ${Y(h - 1)}v${r1(8 * s)}q${r1(0.9 * s)} ${r1(2.4 * s)} ${r1(1.7 * s)} 0v${r1(-5 * s)}ZM${X(3.4)} ${Y(h - 1)}v${r1(5.4 * s)}q${r1(-0.8 * s)} ${r1(2 * s)} ${r1(-1.5 * s)} 0v${r1(-4 * s)}Z`, "#fff6dc", 'opacity="0.8"')}
        ${line(x, y - (h - 0.5) * s, x + 0.4 * s, y - (h + 2.5) * s, "#1a0f08", 0.9 * s)}</g>`;
}

/** A shaded reading lamp on a brass stem. */
export function deskLamp(k, x, y, s = 1, { shade = "#2f7a4a", shadeHi = "#8fe0a4", light = "#ffe0a0" } = {}) {
    k.light(x, y - 24 * s, 92 * s, light, { opacity: 0.42, strength: 0.8 });
    k.live(k.pool(x, y, 58 * s, 9 * s, light, 0.6, "flicker"));
    const P = (px, py) => `${r1(x + px * s)} ${r1(y + py * s)}`;
    return `<g>${ellipse(x, y, 13 * s, 3.4 * s, BRASS.lo)}${ellipse(x, y - 1.4 * s, 12 * s, 3 * s, BRASS.base)}${ellipse(x - 3 * s, y - 2 * s, 5 * s, 1 * s, BRASS.hi, 'opacity="0.7"')}
        ${rect(x - 1.8 * s, y - 26 * s, 3.6 * s, 25 * s, brass(k))}${ellipse(x, y - 11 * s, 4 * s, 2.6 * s, BRASS.base)}${ellipse(x - 1 * s, y - 11.6 * s, 1.6 * s, 1 * s, BRASS.hi)}
        ${path(`M${P(-9, -40)}Q${P(-11, -30)} ${P(-23, -22)}Q${P(0, -17)} ${P(23, -22)}Q${P(11, -30)} ${P(9, -40)}Q${P(0, -43)} ${P(-9, -40)}Z`, k.lin([[0, "#0f3a20"], [0.35, shadeHi], [0.55, shade], [1, "#0c2e1a"]], 0, 0, 1, 0))}
        ${stroke(`M${P(-23, -22)}Q${P(0, -17)} ${P(23, -22)}`, "#ffeab0", 1.5 * s)}${rect(x - 2 * s, y - 46 * s, 4 * s, 5 * s, BRASS.base)}</g>`;
}

/** Hanging pendant lamp; sways. (x, y) is the ceiling hook. */
export function pendant(k, x, y, drop, s = 1, { color = "#ffd58a", metal = "#0d1a1a", hi = "#7fa89c" } = {}) {
    const by = y + drop;
    k.light(x, by + 6 * s, 84 * s, color, { opacity: 0.5 });
    return k.live(`<g class="sway">${line(x, y, x, by - 16 * s, metal, 1.6)}${path(`M${x - 4 * s} ${by - 16 * s}h${8 * s}q${2 * s} ${9 * s} ${16 * s} ${15 * s}h${-40 * s}q${14 * s} ${-6 * s} ${16 * s} ${-15 * s}Z`, metal)}${stroke(`M${x - 5 * s} ${by - 13 * s}q${-2 * s} ${7 * s} ${-12 * s} ${11 * s}`, hi, 1.1)}${ellipse(x, by, 14 * s, 3 * s, "#fff1c4")}${ellipse(x, by, 20 * s, 3.4 * s, "none", `stroke="${hi}" stroke-width="0.8"`)}</g>`);
}

// ------------------------------------------------------------------ Books

const BOOK_COLORS = ["#5b2b22", "#2f4334", "#6a2f2a", "#37365a", "#6b522c", "#22383f", "#4d2a40", "#7a6238"];

/** Bookcase: spines with raised bands, gilt titles, leaning and stacked volumes, the odd curio. */
export function bookshelf(k, seed, x, y, w, h, { shelves = 5, wood = "#1f130b", hi = "#6b4a2a", colors = BOOK_COLORS, gilt = "#e0b659", dim = 0 } = {}) {
    const rand = rng(seed);
    const books = batch(), marks = batch();
    let curios = "";
    const shelfH = (h - 10) / shelves;
    for (let s = 0; s < shelves; s++) {
        const top = y + 8 + s * shelfH, foot = top + shelfH - 4;
        for (let bx = x + 7; bx < x + w - 10;) {
            const roll = rand();
            if (roll < 0.05 && bx + 20 < x + w - 10) { // a stack lying flat
                for (let i = 0; i < 4; i++) books.rect(bx + rand() * 2, foot - (i + 1) * 3.6, 17 - i, 3.2, pick(rand, colors), 0.95);
                bx += 21;
                continue;
            }
            if (roll < 0.075 && bx + 14 < x + w - 10 && shelfH > 24) {
                curios += curio(k, rand, bx + 7, foot, Math.min(1, shelfH / 34));
                bx += 16;
                continue;
            }
            const bw = between(rand, 3.6, 9), bh = (shelfH - 7) * between(rand, 0.66, 0.97), color = pick(rand, colors);
            if (bx + bw > x + w - 7) break;
            const by = foot - bh;
            if (rand() < 0.05) {
                books.d(`M${r1(bx)} ${foot}L${r1(bx + bh * 0.16)} ${r1(by)}L${r1(bx + bh * 0.16 + bw)} ${r1(by + 1)}L${r1(bx + bw)} ${foot}Z`, color);
                bx += bw + bh * 0.16;
                continue;
            }
            books.rect(bx, by, bw, bh, color);
            marks.rect(bx, by, 0.9, bh, "#000", 0.5);
            marks.rect(bx + bw * 0.28, by, bw * 0.2, bh, "#fff", 0.09);
            marks.rect(bx + bw - 0.9, by, 0.9, bh, "#000", 0.35);
            if (bw > 5) {
                const style = Math.floor(rand() * 3);
                const bands = style === 0 ? [0.12, 0.18, 0.82, 0.88] : style === 1 ? [0.2, 0.4, 0.6, 0.8] : [0.1, 0.9];
                bands.forEach(t => marks.rect(bx + 0.8, by + bh * t, bw - 1.6, 0.8, gilt, 0.7));
                if (style !== 1) marks.rect(bx + bw * 0.3, by + bh * 0.3, bw * 0.4, bh * 0.26, gilt, 0.4);
            }
            bx += bw + 0.35;
        }
        marks.rect(x + 5, top - 2, w - 10, 7, "#000", 0.45);
    }
    const boards = times(shelves + 1, i => texRect(x, y + 4 + i * shelfH, w, 4, wood, "wood", 0.8) + rect(x, y + 4 + i * shelfH, w, 0.9, hi, 'opacity="0.6"'));
    return `<g>${rect(x, y, w, h, "#060403")}${books}${marks}${curios}${boards}${texRect(x, y, 6, h, wood, "wood-v")}${texRect(x + w - 6, y, 6, h, wood, "wood-v")}${rect(x + 5, y, 0.9, h, hi, 'opacity="0.5"')}
        ${texRect(x - 3, y - 6, w + 6, 10, wood, "wood")}${rect(x - 3, y - 6, w + 6, 1.1, hi, 'opacity="0.7"')}${dim ? rect(x - 3, y - 6, w + 6, h + 6, "#000", `opacity="${dim}"`) : ""}</g>`;
}

/** Small oddity for a shelf: skull, bottle, or hourglass. */
function curio(k, rand, x, y, s) {
    return pick(rand, [skull, bottle, hourglass])(k, x, y, s * 0.62);
}

export const skull = (k, x, y, s = 1) => at(x, y, `${path("M-11 -14C-13 -28 11 -30 12 -15C12 -10 9 -8 9 -5L9 -1Q3 1 -4 0L-6 -5C-9 -6 -11 -9 -11 -14Z", k.lin([[0, "#f3e8cc"], [1, "#8a7a5a"]]))}${ellipse(3, -13, 3.2, 3.6, "#1a120a")}${ellipse(9.6, -13, 1.8, 3, "#1a120a")}${path("M6.6 -9l1.6 3.4h-2.6Z", "#1a120a")}${stroke("M0 -4H9M2 -5v3M4.5 -5v3.4M7 -5v3", "#3a2c1a", 0.6)}${stroke("M-4 -26q3 5 1 9", "#6a5a3a", 0.6)}`, { s });
export const bottle = (k, x, y, s = 1, color = "#3f8f86") => at(x, y, `${path("M-7 0V-16Q-7 -21 -2.6 -23V-31H2.6V-23Q7 -21 7 -16V0Z", color, 'opacity="0.75"')}${path("M-7 0V-11Q0 -9 7 -11V0Z", "#0a1a1a", 'opacity="0.5"')}${rect(-3, -34, 6, 4, "#8a6a40")}${line(-4.4, -3, -4.4, -17, "#eafff8", 1.3, 'opacity="0.55"')}${rect(-5, -12, 10, 7, "#e6d9b4", 'opacity="0.85"')}${line(-3, -9.5, 3, -9.5, "#5a4a2a", 0.6)}${line(-3, -7.5, 2, -7.5, "#5a4a2a", 0.6)}`, { s });
export const hourglass = (k, x, y, s = 1) => at(x, y, `${rect(-9, -3, 18, 3, BRASS.base)}${rect(-9, -32, 18, 3, BRASS.base)}${rect(-9, -32, 18, 0.9, BRASS.hi)}${path("M-6 -29H6Q6 -19 1 -16Q6 -13 6 -3H-6Q-6 -13 -1 -16Q-6 -19 -6 -29Z", "#dff0ff", 'opacity="0.3"')}${path("M-4 -22H4Q3 -18 0 -16Q-3 -18 -4 -22ZM-5 -3Q-3 -9 0 -10Q3 -9 5 -3Z", "#e6b85a")}${line(0, -16, 0, -8, "#e6b85a", 0.7)}${line(-7.6, -30, -7.6, -3, BRASS.hi, 1)}${line(7.6, -30, 7.6, -3, BRASS.base, 1.2)}`, { s });

/** Books stacked flat, each askew. (x, y) is the middle of the base. */
export function bookStack(k, seed, x, y, n, s = 1, colors = BOOK_COLORS) {
    const rand = rng(seed);
    return times(n, i => {
        const w = between(rand, 46, 66) * s, h = between(rand, 6, 9.5) * s, bx = x - w / 2 + between(rand, -5, 5) * s, by = y - (i + 1) * 8.2 * s, color = pick(rand, colors);
        return `<g>${rect(bx, by, w, h, color, `rx="${1.4 * s}"`)}${rect(bx + 3 * s, by + 1.4 * s, w - 3 * s, h - 2.8 * s, "#d9cba4")}${times(3, l => line(bx + 5 * s, by + (2.4 + l * 1.5) * s, bx + w - 0.5, by + (2.4 + l * 1.5) * s, "#8a7a54", 0.4))}
            ${rect(bx, by, 9 * s, h, color, `rx="${2 * s}"`)}${rect(bx, by, w, 1.2 * s, "#fff", 'opacity="0.16"')}${rect(bx + 2.2 * s, by + 0.6 * s, 0.9 * s, h - 1.2 * s, "#e0b659", 'opacity="0.8"')}${rect(bx + 6 * s, by + 0.6 * s, 0.9 * s, h - 1.2 * s, "#e0b659", 'opacity="0.8"')}</g>`;
    });
}

/** An open book lying flat, with ruled text. Centred on its gutter. */
export function openBook(k, x, y, w, { page = "#f2e7c8", shade = "#a8936a", ink = "#4a3a22", rows = 7, tilt = 0.3 } = {}) {
    const h = w * tilt;
    const leaf = dir => `M${x} ${r1(y - h * 0.86)}C${r1(x + dir * w * 0.16)} ${r1(y - h * 1.16)} ${r1(x + dir * w * 0.36)} ${r1(y - h * 1.08)} ${r1(x + dir * w * 0.44)} ${r1(y - h * 0.94)}L${r1(x + dir * w * 0.5)} ${r1(y - h * 0.1)}C${r1(x + dir * w * 0.36)} ${r1(y - h * 0.24)} ${r1(x + dir * w * 0.16)} ${r1(y - h * 0.3)} ${x} ${y}Z`;
    const rowsOf = dir => times(rows, i => {
        const t = (i + 1) / (rows + 1), yy = y - h * lerp(0.9, 0.16, t);
        return `M${r1(x + dir * w * 0.05)} ${r1(yy)}Q${r1(x + dir * w * 0.2)} ${r1(yy - h * 0.13)} ${r1(x + dir * w * lerp(0.4, 0.43, t) * (i % 3 === 2 ? 0.8 : 1))} ${r1(yy - h * 0.03)}`;
    });
    return `<g>${path(`M${r1(x - w * 0.52)} ${r1(y - h * 0.02)}L${r1(x - w * 0.45)} ${r1(y - h * 0.92)}H${r1(x + w * 0.45)}L${r1(x + w * 0.52)} ${r1(y - h * 0.02)}L${x} ${r1(y + h * 0.12)}Z`, "#4a2a18")}
        ${path(leaf(-1), k.lin([[0, page], [0.8, page], [1, shade]], 0, 0, 1, 0))}${path(leaf(1), k.lin([[0, shade], [0.22, page], [1, page]], 0, 0, 1, 0))}${path(leaf(-1) + leaf(1), "url(#tex-paper)")}
        ${stroke(rowsOf(-1) + rowsOf(1), ink, Math.max(0.5, w / 160), 'opacity="0.6" stroke-dasharray="7 1.6 11 1.8 4 1.5"')}${line(x, y - h * 0.86, x, y, "#5a4222", 1, 'opacity="0.7"')}</g>`;
}

/** Loose papers. */
export function papers(seed, x, y, n, spread, { w = 24, h = 13, color = "#efe4c6", opacity = 0.95 } = {}) {
    const rand = rng(seed);
    return times(n, () => {
        const pw = w * between(rand, 0.8, 1.15);
        return at(x + between(rand, -spread, spread), y + between(rand, -spread * 0.12, spread * 0.12),
            poly([[-pw / 2 + 3, -h / 2], [pw / 2 + 2, -h / 2 + 1], [pw / 2 - 2, h / 2], [-pw / 2 - 2, h / 2 - 1]], color, `opacity="${opacity}"`)
            + poly([[-pw / 2 + 3, -h / 2], [pw / 2 + 2, -h / 2 + 1], [pw / 2 - 2, h / 2], [-pw / 2 - 2, h / 2 - 1]], "url(#tex-paper)")
            + times(4, i => line(-pw / 2 + 4, -h / 2 + 3 + i * h / 5.4, pw / 2 - 4 - (i === 3 ? pw / 3 : 0), -h / 2 + 3.5 + i * h / 5.4, "#5a4a2e", 0.5, 'opacity="0.65"')),
            { rot: between(rand, -24, 24) });
    });
}

export const quill = (x, y, s = 1, { rot = 0, color = "#f4ead2" } = {}) => at(x, y, `${path("M0 0C6 -20 18 -46 44 -70C46 -52 34 -26 8 -6Z", color)}${path("M0 0C14 -22 26 -44 44 -70C46 -52 34 -26 8 -6Z", "#b9a67e", 'opacity="0.55"')}${times(9, i => line(5 + i * 4, -9 - i * 6.4, 11 + i * 3.8, -8 - i * 5.4, "#7a6844", 0.5, 'opacity="0.6"'))}${stroke("M-5 8Q12 -20 43 -69", "#6a5636", 1)}${line(-7, 11, -3, 4, "#1a120a", 1.4)}`, { s, rot });
export const inkwell = (k, x, y, s = 1) => at(x, y, `${path("M-10 0Q-12 -10 -6 -13H6Q12 -10 10 0Z", k.lin([[0, "#0a0c14"], [0.3, "#5a6a94"], [0.5, "#141a2c"], [1, "#05060c"]], 0, 0, 1, 0))}${rect(-5, -17, 10, 5, BRASS.base)}${rect(-5, -17, 10, 1.2, BRASS.hi)}${ellipse(0, -17, 5, 1.4, "#05060c")}`, { s });

// ------------------------------------------------------------ Furniture

/** Panelled pedestal desk seen from the front. */
export function desk(k, x, y, w, h, { wood = "#2b1a0f", hi = "#7d5733", lo = "#090503", top = 10, leather = "#1f3a2a" } = {}) {
    const bay = w * 0.27;
    const drawers = bx => times(3, i => {
        const dy = y + top + 8 + i * (h - top - 12) / 3, dh = (h - top - 12) / 3 - 5;
        return rect(bx + 6, dy, bay - 12, dh, lo, 'opacity="0.7"') + texRect(bx + 8, dy + 1.6, bay - 16, dh - 3.2, wood, "wood", 0.9) + rect(bx + 8, dy + 1.6, bay - 16, 0.8, hi, 'opacity="0.6"')
            + stroke(`M${r1(bx + bay / 2 - 7)} ${r1(dy + dh / 2 - 1)}q7 7 14 0`, BRASS.hi, 1.6) + circle(bx + bay / 2 - 7, dy + dh / 2 - 1, 1.5, BRASS.base) + circle(bx + bay / 2 + 7, dy + dh / 2 - 1, 1.5, BRASS.base);
    });
    return `<g>${rect(x + bay, y + top, w - bay * 2, h, "#050302")}${[x + 8, x + w - bay - 8].map(bx => texRect(bx, y + top, bay, h, wood, "wood-v", 0.8) + drawers(bx) + rect(bx, y + top, bay, h, k.lin([[0, "#000", 0.1], [1, "#000", 0.6]]))).join("")}
        ${texRect(x, y, w, top, k.lin([[0, hi], [0.25, wood], [1, lo]]), "wood", 0.8)}${rect(x + 16, y, w - 32, 2.4, leather)}${rect(x, y, w, 0.9, "#e0b070", 'opacity="0.5"')}</g>`;
}

/** High-backed buttoned leather chair, from the front. */
export function wingChair(k, x, y, w, h, { hide = "#4a1c18", hi = "#a85040", lo = "#140504" } = {}) {
    const X = t => r1(x + w * t), Y = t => r1(y - h * t);
    const skin = k.lin([[0, lo], [0.3, hi], [0.55, hide], [1, lo]], 0, 0, 1, 0.25);
    const buttons = times(4, r => times(4 - (r % 2), c => { const bx = x + w * (0.3 + (c + (r % 2) * 0.5) * 0.135), by = y - h * (0.88 - r * 0.13); return stroke(`M${r1(bx)} ${r1(by)}l${r1(w * 0.065)} ${r1(h * 0.13)}M${r1(bx)} ${r1(by)}l${r1(-w * 0.065)} ${r1(h * 0.13)}`, lo, 0.8, 'opacity="0.6"') + circle(bx, by, 1.4, hi); }));
    return `<g>${path(`M${X(0.12)} ${y}V${Y(0.72)}Q${X(0.14)} ${Y(1.03)} ${X(0.5)} ${Y(1)}Q${X(0.86)} ${Y(1.03)} ${X(0.88)} ${Y(0.72)}V${y}Z`, skin)}${path(`M${X(0.12)} ${y}V${Y(0.72)}Q${X(0.14)} ${Y(1.03)} ${X(0.5)} ${Y(1)}Q${X(0.86)} ${Y(1.03)} ${X(0.88)} ${Y(0.72)}V${y}Z`, "url(#tex-stone)", 'opacity="0.35"')}${buttons}
        ${path(`M${X(0)} ${y}V${Y(0.4)}Q${X(0.02)} ${Y(0.48)} ${X(0.12)} ${Y(0.47)}Q${X(0.22)} ${Y(0.46)} ${X(0.22)} ${Y(0.36)}V${y}ZM${X(1)} ${y}V${Y(0.4)}Q${X(0.98)} ${Y(0.48)} ${X(0.88)} ${Y(0.47)}Q${X(0.78)} ${Y(0.46)} ${X(0.78)} ${Y(0.36)}V${y}Z`, skin)}
        ${path(`M${X(0.2)} ${Y(0.12)}Q${X(0.2)} ${Y(0.3)} ${X(0.5)} ${Y(0.3)}T${X(0.8)} ${Y(0.12)}V${y}H${X(0.2)}Z`, hide)}${stroke(`M${X(0.22)} ${Y(0.24)}Q${X(0.5)} ${Y(0.34)} ${X(0.78)} ${Y(0.24)}`, hi, 1, 'opacity="0.7"')}
        ${times(9, i => circle(x + w * (0.02 + i * 0.022), y - h * (0.4 - i * 0.045), 0.9, BRASS.hi, 'opacity="0.8"'))}</g>`;
}

/** Chalkboard in a moulded frame. body is chalk drawing in page coordinates. */
export const CHALK = "#f0ecdc";
export function chalkboard(k, seed, x, y, w, h, body, { slate = "#1e2c27", wood = "#5a3d22" } = {}) {
    const rand = rng(seed);
    const smears = times(9, () => ellipse(between(rand, x + 20, x + w - 20), between(rand, y + 12, y + h - 12), between(rand, 22, 60), between(rand, 4, 14), CHALK, `opacity="0.045" transform="rotate(${r1(between(rand, -12, 12))} ${x + w / 2} ${y + h / 2})" filter="url(#fx-soft2)"`));
    return `<g>${rect(x - 5, y - 2, w + 18, h + 14, "#000", 'opacity="0.35" filter="url(#fx-soft4)"')}${texRect(x - 8, y - 8, w + 16, h + 16, wood, "wood", 0.9)}${rect(x - 8, y - 8, w + 16, 1.2, "#c79a68", 'opacity="0.6"')}${rect(x - 2, y - 2, w + 4, h + 4, "#140c06")}
        ${texRect(x, y, w, h, slate, "plaster", 0.9)}${smears}<g filter="url(#fx-chalk)">${body}</g>${rect(x, y, w, h, k.lin([[0, "#000", 0.35], [0.2, "#000", 0], [1, "#000", 0.2]]))}
        ${texRect(x - 12, y + h + 6, w + 24, 5, wood, "wood")}${rect(x - 12, y + h + 6, w + 24, 1, "#c79a68", 'opacity="0.6"')}${[0.2, 0.26, 0.7].map(t => rect(x + w * t, y + h + 3.6, 10, 2.4, CHALK, 'rx="1" opacity="0.9"')).join("")}${rect(x + w * 0.8, y + h, 20, 6, "#6a4a30", 'rx="1"')}</g>`;
}

// ------------------------------------------------------ Psychic projections

/** The approved forms. kind: cube | sphere | hat. Glassy, with faces catching the light. */
export function projection(k, kind, x, y, s, color = "#f0cf7a", { fill = 0.16, w = 1.5 } = {}) {
    const draw = {
        cube: () => {
            const h = s / 2;
            return path(`M${x} ${y - s}L${x + s} ${y - h}L${x} ${y}L${x - s} ${y - h}Z`, color, `opacity="${fill * 2}"`) + path(`M${x - s} ${y - h}L${x} ${y}V${y + s}L${x - s} ${y + h}Z`, color, `opacity="${fill * 1.2}"`) + path(`M${x + s} ${y - h}L${x} ${y}V${y + s}L${x + s} ${y + h}Z`, color, `opacity="${fill * 0.6}"`)
                + stroke(`M${x} ${y + s}V${y}M${x - s} ${y + h}L${x} ${y}L${x + s} ${y + h}`, color, w * 0.4, 'opacity="0.35" stroke-dasharray="2 2.4"') + stroke(`M${x} ${y - s}L${x + s} ${y - h}V${y + h}L${x} ${y + s}L${x - s} ${y + h}V${y - h}ZM${x - s} ${y - h}L${x} ${y}L${x + s} ${y - h}M${x} ${y}V${y + s}`, color, w)
                + [[0, -s], [s, -h], [-s, -h], [0, 0], [0, s], [s, h], [-s, h]].map(([dx, dy]) => circle(x + dx, y + dy, w * 0.9, "#fff", 'opacity="0.85"')).join("");
        },
        sphere: () => circle(x, y, s, k.rad([[0, "#fff", 0.55], [0.35, color, fill * 1.8], [1, color, fill * 0.8]], 0.35, 0.3, 0.75)) + circle(x, y, s, "none", `stroke="${color}" stroke-width="${w}"`)
            + [0.32, 0.68, 0.95].map(t => ellipse(x, y, s, s * t * 0.4, "none", `stroke="${color}" stroke-width="${w * 0.4}" opacity="0.5"`) + ellipse(x, y, s * t, s, "none", `stroke="${color}" stroke-width="${w * 0.4}" opacity="0.4"`)).join("") + ellipse(x - s * 0.35, y - s * 0.45, s * 0.22, s * 0.12, "#fff", `opacity="0.7" transform="rotate(-34 ${r1(x - s * 0.35)} ${r1(y - s * 0.45)})"`),
        hat: () => {
            const P = (px, py) => `${r1(x + px * s)} ${r1(y + py * s)}`;
            return path(`M${P(-1.6, 0.25)}C${P(-1, -0.2)} ${P(-0.8, -0.8)} ${P(-0.1, -0.85)}C${P(0.6, -0.8)} ${P(0.9, -0.2)} ${P(1.6, 0.1)}C${P(1.1, 0.6)} ${P(-1, 0.65)} ${P(-1.6, 0.25)}Z`, color, `opacity="${fill * 1.8}"`)
                + stroke(`M${P(-1.6, 0.25)}C${P(-1, -0.2)} ${P(-0.8, -0.8)} ${P(-0.1, -0.85)}C${P(0.6, -0.8)} ${P(0.9, -0.2)} ${P(1.6, 0.1)}C${P(1.1, 0.6)} ${P(-1, 0.65)} ${P(-1.6, 0.25)}ZM${P(-1.6, 0.25)}C${P(-0.6, -0.1)} ${P(0.7, -0.15)} ${P(1.6, 0.1)}`, color, w) + circle(x, y - s * 0.4, s * 0.16, "none", `stroke="${color}" stroke-width="${w * 0.8}"`) + stroke(`M${P(-0.25, -0.18)}L${P(0.25, 0.05)}M${P(0.25, -0.18)}L${P(-0.25, 0.05)}`, color, w * 0.7);
        }
    }[kind];
    return draw();
}

/** A projection hanging in the air, glowing and bobbing. */
export const floatingProjection = (k, kind, x, y, s, color, alt = false) =>
    k.live(`<g class="bob${alt ? " alt" : ""}">${k.glow(x, y, s * 2.6, color, 0.42)}${projection(k, kind, x, y, s, color)}</g>`);

// ------------------------------------------------------------- Instruments

/** Brass armillary sphere on a stand, its rings turning about a light. */
export function armillary(k, x, y, r, { light = "#6fe0ff" } = {}) {
    const ring = (rx, ry, w, rot, extra = "") => ellipse(x, y, rx, ry, "none", `stroke="${BRASS.lo}" stroke-width="${w + 1.4}" transform="rotate(${rot} ${x} ${y})" ${extra}`) + ellipse(x, y, rx, ry, "none", `stroke="${BRASS.base}" stroke-width="${w}" transform="rotate(${rot} ${x} ${y})" ${extra}`) + ellipse(x, y - 0.6, rx, ry, "none", `stroke="${BRASS.hi}" stroke-width="${w * 0.3}" transform="rotate(${rot} ${x} ${y})" ${extra}`);
    k.light(x, y, r * 2.2, light, { cls: "breathe", opacity: 0.5, strength: 1 });
    k.live(`<g class="spin">${ring(r, r * 0.3, 2.6, 0)}</g><g class="spin rev">${ring(r * 0.8, r * 0.26, 2, 62)}</g><g class="pulse">${poly([[x, y - r * 0.32], [x + r * 0.19, y], [x, y + r * 0.32], [x - r * 0.19, y]], light)}${poly([[x, y - r * 0.32], [x + r * 0.19, y], [x, y]], "#fff", 'opacity="0.7"')}</g>`);
    const foot = y + r * 2.05;
    return `<g>${rect(x - 2.6, y + r, 5.2, r, brass(k))}${ellipse(x, y + r * 1.45, 6, 4, BRASS.base)}${ellipse(x - 1.6, y + r * 1.42, 2, 1.6, BRASS.hi)}${path(`M${x - r * 0.52} ${foot}Q${x - 5} ${foot - 5} ${x - 4} ${foot - 13}H${x + 4}Q${x + 5} ${foot - 5} ${x + r * 0.52} ${foot}Z`, brass(k))}${ring(r * 0.3, r, 2.4, 0)}${ring(r, r, 3, 0)}${times(36, i => line(x + Math.cos(i * 0.1745) * r * 0.95, y + Math.sin(i * 0.1745) * r * 0.95, x + Math.cos(i * 0.1745) * r * 1.03, y + Math.sin(i * 0.1745) * r * 1.03, BRASS.lo, 0.7))}</g>`;
}

/** Terrestrial globe on a turned stand. */
export function globe(k, x, y, r, { ocean = "#274f56" } = {}) {
    const cy = y - r * 1.75;
    const disc = `M${x - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    const P = (px, py) => `${r1(x + px * r)} ${r1(cy + py * r)}`;
    return `<g>${path(`M${P(-0.55, 1.75)}Q${P(-0.1, 1.6)} ${P(-0.12, 1.1)}H${r1(x + r * 0.12)}Q${P(0.1, 1.6)} ${P(0.55, 1.75)}Z`, brass(k))}
        ${k.clip(disc, path(disc, ocean) + path(`M${P(-0.5, -0.7)}q${r * 0.5} ${-r * 0.2} ${r * 0.6} ${r * 0.2}q${-r * 0.3} ${r * 0.3} ${-r * 0.2} ${r * 0.6}q${-r * 0.4} ${-r * 0.1} ${-r * 0.4} ${-r * 0.8}ZM${P(0.1, 0)}q${r * 0.5} ${-r * 0.1} ${r * 0.5} ${r * 0.3}q${-r * 0.2} ${r * 0.5} ${-r * 0.4} ${r * 0.4}ZM${P(0.35, -0.75)}q${r * 0.4} ${r * 0.1} ${r * 0.5} ${r * 0.5}h${-r * 0.5}Z`, "#b08d4a") + [0.3, 0.7].map(t => ellipse(x, cy, r * t, r, "none", 'stroke="#e6cf94" stroke-width="0.5" opacity="0.5"')).join("") + [-0.4, 0, 0.4].map(t => line(x - r, cy + r * t, x + r, cy + r * t, "#e6cf94", 0.5, 'opacity="0.5"')).join("") + circle(x, cy, r, k.rad([[0, "#fff", 0.35], [0.4, "#fff", 0], [1, "#000", 0.7]], 0.35, 0.3, 0.75)))}
        ${ellipse(x, cy, r * 1.14, r * 0.26, "none", `stroke="${BRASS.base}" stroke-width="2.4"`)}${path(`M${P(-0.3, -1.12)}A${r * 1.15} ${r * 1.15} 0 0 1 ${P(0.3, 1.12)}`, "none", `stroke="${BRASS.hi}" stroke-width="1.6"`)}</g>`;
}

/** The observatory's great brass refractor on its iron mount. (x, y) is the pivot. */
export function telescope(k, x, y, s = 1) {
    const tube = k.lin([[0, "#ffe9a8"], [0.18, "#c4923a"], [0.6, "#5a3c14"], [1, "#1a1006"]]);
    const seg = (x0, w, h) => rect(x0, -h / 2, w, h, tube) + rect(x0, -h / 2, 3, h, BRASS.hi, 'opacity="0.55"') + rect(x0 + w - 4, -h / 2 - 1.5, 4, h + 3, tube) + times(6, i => circle(x0 + 6, -h / 2 + 2 + i * (h - 4) / 5, 0.8, BRASS.lo));
    return `<g>${at(x, y, seg(-120, 60, 17) + seg(-62, 90, 23) + seg(26, 110, 30) + rect(134, -20, 14, 40, tube) + ellipse(148, 0, 6, 20, "#0c1230") + ellipse(148, 0, 3.6, 14, "#8fb0ff", 'opacity="0.55"') + rect(-134, -5, 16, 10, tube) + rect(-50, -22, 76, 7, tube, 'rx="3"') + circle(0, 0, 13, tube) + circle(0, 0, 5, BRASS.lo) + stroke("M0 -30V30M-30 0H30M-21 -21L21 21M21 -21L-21 21", BRASS.base, 2) + circle(0, 0, 30, "none", `stroke="${BRASS.base}" stroke-width="3.4"`) + circle(0, 0, 32, "none", `stroke="${BRASS.hi}" stroke-width="0.8"`), { s, rot: -32 })}
        ${at(x, y, texPath("M-9 6L-40 116H-26L0 34L26 116H40L9 6Z", "#17131f", "stone", 0.7) + stroke("M-9 8L-39 114M9 8L38 114", "#7a6f9a", 1, 'opacity="0.6"') + rect(-50, 114, 100, 9, "#17131f") + rect(-50, 114, 100, 1.2, "#7a6f9a", 'opacity="0.7"') + stroke("M-28 74H28", "#17131f", 5), { s })}</g>`;
}

/** A longcase or wall clock face. */
export function clockFace(k, x, y, r, { hour = 10, minute = 9, face = "#f3e7c9", ring = "#4a3018" } = {}) {
    const hand = (turn, len, w) => line(x, y, x + Math.sin(turn * 6.283) * len, y - Math.cos(turn * 6.283) * len, "#1a120a", w);
    return `<g>${circle(x + 2, y + 3, r + 4, "#000", 'opacity="0.4" filter="url(#fx-soft2)"')}${circle(x, y, r + 4, k.lin([[0, "#c9955a"], [0.4, ring], [1, "#120a05"]], 0, 0, 1, 1))}${circle(x, y, r, face)}${circle(x, y, r, "url(#tex-paper)")}${circle(x, y, r * 0.9, "none", 'stroke="#5a4326" stroke-width="0.6"')}
        ${times(12, i => { const a = i * Math.PI / 6; return line(x + Math.sin(a) * r * 0.72, y - Math.cos(a) * r * 0.72, x + Math.sin(a) * r * 0.88, y - Math.cos(a) * r * 0.88, "#2a1c0e", i % 3 ? 0.9 : 2); })}
        ${times(60, i => { const a = i * Math.PI / 30; return circle(x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94, 0.3, "#2a1c0e"); })}${hand((hour + minute / 60) / 12, r * 0.5, 2.4)}${hand(minute / 60, r * 0.78, 1.5)}${circle(x, y, 1.8, BRASS.base)}
        ${path(`M${x - r * 0.7} ${y - r * 0.6}A${r * 0.92} ${r * 0.92} 0 0 1 ${x + r * 0.5} ${y - r * 0.77}Q${x - r * 0.2} ${y - r * 0.5} ${x - r * 0.7} ${y - r * 0.6}Z`, "#fff", 'opacity="0.35"')}</g>`;
}

/** Wax-sealed letter. */
export const waxSeal = (x, y, r, color = "#a3262b") => `<g>${path(`M${times(14, i => { const a = i / 14 * 6.283, R = r * (i % 2 ? 0.92 : 1.1); return `${i ? "L" : ""}${r1(x + Math.cos(a) * R)} ${r1(y + Math.sin(a) * R)}`; })}Z`, color, `stroke="${color}" stroke-width="${r * 0.3}" stroke-linejoin="round"`)}${circle(x, y, r * 0.68, "#6a1418")}${circle(x, y, r * 0.62, color)}${ellipse(x, y, r * 0.42, r * 0.24, "none", 'stroke="#5a0f13" stroke-width="1"')}${circle(x, y, r * 0.12, "#5a0f13")}${stroke(`M${r1(x - r * 0.8)} ${r1(y - r * 0.3)}Q${r1(x - r * 0.5)} ${r1(y - r * 0.9)} ${r1(x + r * 0.2)} ${r1(y - r * 0.85)}`, "#ff9a90", 1, 'opacity="0.7"')}</g>`;

/** Filing cabinets: banks of labelled drawers, a few left open. */
export function cabinets(k, seed, x0, x1, y, h, { wood = "#4a3218", hi = "#a07840", cell = 34, drawer = 22, dim = 0 } = {}) {
    const rand = rng(seed);
    const bits = batch();
    for (let x = x0; x < x1; x += cell) for (let dy = y + 3; dy + drawer < y + h; dy += drawer) {
        const open = rand() < 0.035;
        bits.rect(x + 1.5, dy, cell - 3, drawer - 2.4, "#070402", 0.8);
        bits.rect(x + 3, dy + 1.4, cell - 6, drawer - 5, wood);
        bits.rect(x + 3, dy + 1.4, cell - 6, 0.8, hi, 0.55);
        if (open) { bits.rect(x + 4, dy + 1.4, cell - 8, 6, "#050302"); bits.rect(x + 6, dy - 2, cell - 13, 7, "#e6d9b4", 0.9); bits.rect(x + 9, dy - 4, 8, 4, "#cdbb8c"); }
        bits.rect(x + cell / 2 - 7, dy + 5, 14, 5.4, BRASS.base, 0.9);
        bits.rect(x + cell / 2 - 6, dy + 5.8, 12, 3.8, "#f0e4c4", between(rand, 0.6, 1) > 0.8 ? 0.95 : 0.7);
        bits.line(x + cell / 2 - 4, dy + 7.7, x + cell / 2 + 3, dy + 7.7, "#3a2a14", 0.7, 0.7);
        bits.rect(x + cell / 2 - 3, dy + 12.6, 6, 2, BRASS.hi, 0.75);
    }
    return `<g>${rect(x0, y, x1 - x0, h, "#0a0603")}${bits}${rect(x0, y, x1 - x0, h, "url(#tex-wood)", 'opacity="0.55"')}${texRect(x0 - 2, y - 7, x1 - x0 + 4, 9, wood, "wood")}${rect(x0 - 2, y - 7, x1 - x0 + 4, 1.1, hi, 'opacity="0.7"')}${dim ? rect(x0 - 2, y - 7, x1 - x0 + 4, h + 7, "#000", `opacity="${dim}"`) : ""}</g>`;
}

/** Drifting letters. */
export function glyphs(k, seed, n, { x0 = 0, x1 = 800, y0 = 20, y1 = 220, chars = "ABCDEFGHIJKLMNOPQRSTUVXYZ&?", colors = ["#b9a6ff"], sMin = 12, sMax = 30, opacity = 0.75 } = {}) {
    const rand = rng(seed);
    for (let i = 0; i < n; i++) {
        const x = between(rand, x0, x1), y = between(rand, y0, y1), size = lerp(sMin, sMax, rand() ** 1.6), color = colors[i % colors.length], ch = pick(rand, chars);
        const type = (dx, dy, fill, extra) => text(x + dx, y + dy, ch, { size: r1(size), fill, extra });
        k.live(`<g class="bob${i % 2 ? " alt" : ""}"><g transform="rotate(${r1(between(rand, -22, 22))} ${r1(x)} ${r1(y)})" opacity="${r1(opacity * between(rand, 0.55, 1))}">${times(3, d => type(1.2 * (3 - d) * size / 30, 1.2 * (3 - d) * size / 30, "#0a0620", 'opacity="0.55"'))}${type(0, 0, color, "")}${type(-0.4, -0.5, "#fff", 'opacity="0.35"')}</g></g>`);
    }
    return "";
}

export { BRASS, brass, flame };

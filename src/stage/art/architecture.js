// Buildings, inside and out: walls, floors, windows, columns, corridors, roofs.
import { rng, lerp, between, pick, times } from "./random.js";
import { batch, rect, path, poly, line, stroke, circle, texRect, texPath, texPoly, r1 } from "./svg.js";

/** A plain wall with a surface texture, light falling from above. */
export function wall(k, { top, bottom, texture = "plaster", y = -30, h = 370, strength = 1 }) {
    return texRect(-60, y, k.view.w + 120, h, k.lin([[0, top], [1, bottom]]), texture, strength);
}

/** Raised timber panelling: each panel has a lit top-left bevel and a shadowed one opposite. */
export function panelling(k, x, y, w, h, { cols = 10, rows = 1, wood = "#3a2817", hi = "#7a5a34", lo = "#0d0805", gap = 7 } = {}) {
    const pw = w / cols, ph = h / rows;
    const face = k.lin([[0, "#000", 0.28], [0.5, "#000", 0.05], [1, "#fff", 0.05]]);
    const lines = batch();
    const panel = (px, py, a, b) => {
        lines.rect(px, py, a, b, lo, 0.55);
        lines.rect(px + 2.5, py + 2.5, a - 5, b - 5, wood);
        lines.rect(px + 2.5, py + 2.5, a - 5, b - 5, face);
        lines.line(px, py + b, px + a, py + b, hi, 0.9, 0.55);
        lines.line(px + a, py, px + a, py + b, hi, 0.7, 0.35);
        lines.line(px + 5.5, py + 5.5, px + a - 5.5, py + 5.5, hi, 0.6, 0.4);
        lines.line(px + 5.5, py + 5.5, px + 5.5, py + b - 5.5, hi, 0.6, 0.3);
    };
    for (let c = 0; c < cols; c++) for (let r = 0; r < rows; r++) panel(x + c * pw + gap / 2, y + r * ph + gap / 2, pw - gap, ph - gap);
    return texRect(x, y, w, h, wood, "wood-v", 0.8) + lines + rect(x, y, w, h, "url(#tex-wood-v)", 'opacity="0.5"')
        + rect(x, y - 4, w, 5, hi, 'opacity="0.55"') + rect(x, y + 1, w, 3, lo, 'opacity="0.7"');
}

/** Cornice with dentils. */
export function cornice(x, y, w, { color = "#4a3420", hi = "#8a6a40", lo = "#0a0604" } = {}) {
    const teeth = batch();
    for (let i = x; i < x + w; i += 9) teeth.rect(i, y + 9, 5, 6, color);
    return rect(x, y + 9, w, 9, lo, 'opacity="0.7"') + teeth + texRect(x, y, w, 9, color, "wood", 0.7)
        + rect(x, y, w, 1.2, hi, 'opacity="0.6"') + rect(x, y + 5, w, 0.8, lo, 'opacity="0.6"') + rect(x, y + 17, w, 1.4, hi, 'opacity="0.35"');
}

/** A floor running back to a vanishing point. kind: boards | flags */
export function floor(k, y0, y1, { vx = 400, kind = "boards", near = "#3a2817", far = "#1a110a", seam = "#080503", shine = "#e8b978", gloss = 0.16, step = 46 } = {}) {
    const w = k.view.w;
    const seams = batch();
    const spread = 5.2;
    const topX = i => vx + i * step, botX = i => vx + i * step * spread * 0.55;
    for (let i = -14; i <= 14; i++) {
        seams.line(topX(i), y0, botX(i), y1, seam, 1, 0.8);
        seams.line(topX(i) + 1, y0, botX(i) + 1.6, y1, shine, 0.5, 0.1);
    }
    const rows = kind === "flags" ? 6 : 0;
    for (let r = 1; r < rows; r++) {
        const y = y0 + (y1 - y0) * (r / rows) ** 1.8;
        seams.line(-60, y, w + 60, y, seam, 1 + r * 0.15, 0.75);
        seams.line(-60, y + 1.2, w + 60, y + 1.2, shine, 0.5, 0.14);
    }
    if (kind === "boards") {
        const rand = rng(77);
        for (let i = 0; i < 60; i++) {
            const col = Math.floor(rand() * 28) - 14, t = rand() ** 1.4;
            seams.line(lerp(topX(col), botX(col), t), lerp(y0, y1, t), lerp(topX(col + 1), botX(col + 1), t), lerp(y0, y1, t), seam, 1, 0.7);
        }
    }
    return texRect(-60, y0, w + 120, y1 - y0, k.lin([[0, far], [1, near]]), kind === "flags" ? "stone" : "wood-v", 0.9)
        + seams + rect(-60, y0, w + 120, y1 - y0, k.lin([[0, shine, gloss], [0.6, shine, gloss * 0.25], [1, "#000", 0.35]]));
}

/** Brick wall: courses of individually toned bricks. */
export function bricks(seed, x, y, w, h, { tones = ["#23413e", "#1c3735", "#29494a", "#19302f", "#2f4f48"], mortar = "#0b1615", bw = 26, bh = 10 } = {}) {
    const rand = rng(seed);
    const wallOf = batch();
    for (let row = 0; row * bh < h; row++) {
        for (let bx = x - (row % 2 ? bw / 2 : 0); bx < x + w; bx += bw) {
            wallOf.rect(bx + 0.8, y + row * bh + 0.8, bw - 1.6, bh - 1.6, pick(rand, tones));
            wallOf.line(bx + 1, y + row * bh + 1, bx + bw - 2, y + row * bh + 1, "#fff", 0.5, 0.09);
        }
    }
    return rect(x, y, w, h, mortar) + wallOf + rect(x, y, w, h, "url(#tex-stone)", 'opacity="0.75"');
}

/** Dressed-stone wall in large blocks. */
export const ashlar = (seed, x, y, w, h, tones, mortar) => bricks(seed, x, y, w, h, { tones, mortar, bw: 58, bh: 28 });

const archD = (x, y, w, h) => {
    const r = w / 2;
    return `M${r1(x)} ${r1(y + h)}V${r1(y + r)}A${r1(r)} ${r1(r)} 0 0 1 ${r1(x + w)} ${r1(y + r)}V${r1(y + h)}Z`;
};

/**
 * Tall arched window: stone surround with keystone, leaded panes that each
 * catch the light a little differently, sill below.
 * rain: droplets on the glass. view: markup drawn behind the leads.
 */
export function archWindow(k, seed, x, y, w, h, { sky = ["#4a648f", "#1a2338"], frame = "#17100a", stone = "#3b2d1f", stoneHi = "#7d6344", panes = 4, glint = "#dfe9ff", rain = false, view = "" } = {}) {
    const rand = rng(seed);
    const r = w / 2, cx = x + r;
    const glass = archD(x, y, w, h);
    const voussoirs = times(9, i => {
        const a = Math.PI * (i + 0.5) / 9;
        const a0 = a - 0.155, a1 = a + 0.155, R0 = r + 1, R1 = r + (i === 4 ? 13 : 9);
        const P = (ang, R) => [cx - Math.cos(ang) * R, y + r - Math.sin(ang) * R];
        return poly([P(a0, R0), P(a0, R1), P(a1, R1), P(a1, R0)], stone) + line(...P(a0, R1), ...P(a1, R1), stoneHi, 0.8, 'opacity="0.5"');
    });
    const jambs = [x - 9, x + w + 1].map(jx => times(Math.ceil((h - r) / 16), i =>
        rect(jx - (i % 2) * 2, y + r + i * 16 + 0.7, 8 + (i % 2) * 2, 14.6, stone) + rect(jx - (i % 2) * 2, y + r + i * 16 + 0.7, 8 + (i % 2) * 2, 0.8, stoneHi, 'opacity="0.35"'))).join("");

    const tints = batch();
    const lead = batch();
    const cols = 4, rowH = (h) / (panes * 2);
    for (let c = 0; c < cols; c++) for (let row = 0; row < panes * 2; row++) {
        tints.rect(x + c * w / cols, y + row * rowH, w / cols, rowH, rand() < 0.5 ? glint : "#05070f", r1(rand() * 0.16));
    }
    for (let c = 1; c < cols; c++) lead.line(x + c * w / cols, y, x + c * w / cols, y + h, frame, c === cols / 2 ? 2.6 : 1.1);
    for (let row = 1; row < panes * 2; row++) lead.line(x, y + row * rowH, x + w, y + row * rowH, frame, row % 2 ? 1 : 2);
    const drops = rain ? times(34, () => {
        const dx = x + rand() * w, dy = y + rand() * h, len = 2 + rand() * 9;
        return line(dx, dy, dx - 1, dy + len, "#cfe0ff", 0.6 + rand() * 0.6, `opacity="${r1(0.25 + rand() * 0.4)}"`);
    }) : "";
    const gleam = poly([[x + w * 0.1, y + h], [x + w * 0.42, y], [x + w * 0.62, y], [x + w * 0.3, y + h]], glint, 'opacity="0.09"');

    return `<g>${voussoirs}${jambs}${path(archD(x - 1, y - 1, w + 2, h + 2), frame)}
        ${k.clip(glass, path(glass, k.lin([[0, sky[0]], [1, sky[1]]])) + view + tints + drops + gleam + lead)}
        ${stroke(archD(x, y, w, h), "#000", 2.4, 'opacity="0.55"')}
        ${texRect(x - 13, y + h, w + 26, 7, stone, "stone", 0.8)}${rect(x - 13, y + h, w + 26, 1.2, stoneHi, 'opacity="0.6"')}${rect(x - 10, y + h + 7, w + 20, 5, "#000", 'opacity="0.4"')}</g>`;
}

/** A shaft of light from a window, falling across the room. */
export const windowBeam = (k, x, y, w, reach, slant, color, opacity = 0.2) =>
    k.live(poly([[x, y], [x + w, y], [x + w + slant + 26, y + reach], [x + slant - 26, y + reach]], k.lin([[0, color, opacity], [1, color, 0]]), 'class="shimmer"'));

/** Heavy curtain hanging in folds, gathered by a tie-back. gather: side it is pulled to (-1 left, 1 right). */
export function curtain(k, x, y, w, h, { color = "#5a1a24", hi = "#a8434c", lo = "#1d060b", gather = -1, folds = 7 } = {}) {
    const tieY = y + h * 0.62;
    const pull = gather * w * 0.35;
    const edge = t => {
        const top = x + t * w, tie = x + w / 2 + pull + (t - 0.5) * w * 0.34, foot = x + w / 2 + pull * 0.7 + (t - 0.5) * w * 0.7;
        return [top, tie, foot].map(r1);
    };
    const strip = (t0, t1) => {
        const [a0, b0, c0] = edge(t0), [a1, b1, c1] = edge(t1);
        return `M${a0} ${y}C${a0} ${y + h * 0.35} ${b0} ${y + h * 0.42} ${b0} ${tieY}C${b0} ${tieY + h * 0.12} ${c0} ${y + h * 0.8} ${c0} ${y + h}L${c1} ${y + h}C${c1} ${y + h * 0.8} ${b1} ${tieY + h * 0.12} ${b1} ${tieY}C${b1} ${y + h * 0.42} ${a1} ${y + h * 0.35} ${a1} ${y}Z`;
    };
    const fold = k.lin([[0, lo], [0.35, color], [0.55, hi], [0.75, color], [1, lo]], 0, 0, 1, 0);
    const [, tl] = edge(0), [, tr] = edge(1);
    return times(folds, i => path(strip(i / folds, (i + 1) / folds + 0.01), fold)) + path(strip(0, 1), "url(#tex-cloth)", 'opacity="0.8"')
        + rect(tl - 3, tieY - 4, tr - tl + 6, 8, "#c79a3a", 'rx="3"') + rect(tl - 3, tieY - 4, tr - tl + 6, 2, "#ffe09a", 'rx="1" opacity="0.6"')
        + times(5, i => line((tl + tr) / 2 - 4 + i * 2, tieY + 4, (tl + tr) / 2 - 5 + i * 2.5, tieY + 20, "#c79a3a", 1.2));
}

/** Classical column with fluting that turns into shadow, scrolled capital and moulded base. */
export function column(k, x, y, w, h, { color = "#3c3462", hi = "#a79be0", lo = "#0c0918", cracked = false } = {}) {
    const shaftY = y + 24, shaftH = h - 42;
    const round = k.lin([[0, lo, 0.85], [0.3, hi, 0.28], [0.5, color, 0], [1, lo, 0.92]], 0, 0, 1, 0);
    const flutes = batch();
    for (let i = 1; i < 8; i++) {
        const t = i / 8, fx = x + w * (0.5 - Math.cos(Math.PI * t) / 2);
        flutes.line(fx, shaftY + 3, fx, shaftY + shaftH - 3, lo, 1.5, 0.55);
        flutes.line(fx + 1.1, shaftY + 3, fx + 1.1, shaftY + shaftH - 3, hi, 0.5, 0.35);
    }
    const volute = (vx, dir) => stroke(`M${vx} ${y + 13}c${dir * 7} 0 ${dir * 7} 9 0 9c${dir * -5} 0 ${dir * -4} -6 0 -5.5`, hi, 1.4, 'opacity="0.75"');
    const crack = cracked ? stroke(`M${x + w * 0.3} ${shaftY + shaftH * 0.2}l6 14l-5 12l9 18l-4 16l7 12`, lo, 1.6) + stroke(`M${x + w * 0.3 + 1.5} ${shaftY + shaftH * 0.2}l6 14l-5 12l9 18`, hi, 0.5, 'opacity="0.5"') : "";
    return `<g>${texRect(x, shaftY, w, shaftH, color, "stone", 0.9)}${rect(x, shaftY, w, shaftH, round)}${flutes}${crack}
        ${texRect(x - 8, y, w + 16, 8, color, "stone")}${rect(x - 8, y, w + 16, 1.4, hi, 'opacity="0.6"')}${texPath(`M${x - 6} ${y + 8}H${x + w + 6}L${x + w + 1} ${shaftY}H${x - 1}Z`, color, "stone")}
        ${times(5, i => stroke(`M${r1(x + w * (i + 0.5) / 5)} ${shaftY}q-4 -8 0 -14q4 6 0 14`, hi, 0.8, 'opacity="0.45"'))}
        ${volute(x - 2, -1)}${volute(x + w + 2, 1)}
        ${texRect(x - 4, y + h - 18, w + 8, 6, color, "stone")}${rect(x - 4, y + h - 18, w + 8, 1.2, hi, 'opacity="0.5"')}${texRect(x - 9, y + h - 12, w + 18, 12, color, "stone")}${rect(x - 9, y + h - 12, w + 18, 1.3, hi, 'opacity="0.55"')}
        ${rect(x - 9, y + h - 18, w + 18, 18, k.lin([[0, lo, 0.6], [0.35, lo, 0], [1, lo, 0.8]], 0, 0, 1, 0))}</g>`;
}

/**
 * A corridor in one-point perspective, shared by Ridgewell and the Quiet Ward.
 * Geometry helpers: at(side, t, v) gives a wall point; t runs 0 (near) to 1 (far), v 0 (ceiling) to 1 (floor).
 */
export function corridor(k, far) {
    const { w, h } = k.view;
    const near = { x0: -60, x1: w + 60, y0: -45, y1: h + 45 };
    const wallAt = (side, t, v) => {
        const x = lerp(side < 0 ? near.x0 : near.x1, side < 0 ? far.x0 : far.x1, t);
        return [x, lerp(lerp(near.y0, far.y0, t), lerp(near.y1, far.y1, t), v)];
    };
    const quad = (side, t0, t1, v0, v1) => [wallAt(side, t0, v0), wallAt(side, t1, v0), wallAt(side, t1, v1), wallAt(side, t0, v1)];
    const floorAt = (u, t) => [lerp(lerp(near.x0, far.x0, t), lerp(near.x1, far.x1, t), u), lerp(near.y1, far.y1, t)];
    const ceilingAt = (u, t) => [lerp(lerp(near.x0, far.x0, t), lerp(near.x1, far.x1, t), u), lerp(near.y0, far.y0, t)];
    return { far, wallAt, quad, floorAt, ceilingAt };
}

/** A panelled door drawn in a corridor's perspective, with architrave, handle and light beneath. */
export function corridorDoor(place, side, t0, t1, { wood = "#2a1a0e", trim = "#5a3f22", lo = "#080402", brass = "#e8c06a", top = 0.3, glow = "" } = {}) {
    const inner = (a, b) => t0 + (t1 - t0) * lerp(a, b, 0.5);
    const T = f => lerp(t0, t1, f), V = f => lerp(top, 1, f);
    const panel = (a, b, c, d) => poly(place.quad(side, T(a), T(b), V(c), V(d)), lo, 'opacity="0.55"')
        + line(...place.wallAt(side, T(a), V(d)), ...place.wallAt(side, T(b), V(d)), trim, 0.8, 'opacity="0.7"');
    const [hx, hy] = place.wallAt(side, T(0.14), V(0.52));
    const pad = (t1 - t0) * 0.13;
    return poly(place.quad(side, t0 - pad, t1 + pad, top - 0.025, 1), trim) + poly(place.quad(side, t0 - pad * 0.4, t1 + pad * 0.4, top - 0.008, 1), lo)
        + texPoly(place.quad(side, t0, t1, top, 1), wood, "wood-v", 0.9)
        + panel(0.14, 0.44, 0.08, 0.42) + panel(0.56, 0.86, 0.08, 0.42) + panel(0.14, 0.44, 0.54, 0.92) + panel(0.56, 0.86, 0.54, 0.92)
        + (glow ? line(...place.wallAt(side, t0, 0.998), ...place.wallAt(side, t1, 0.998), glow, 1.6, 'opacity="0.8"') : "")
        + circle(hx, hy, lerp(3, 1, inner(0, 1)), brass);
}

/** A row of London rooftops: slates, chimney stacks with pots, dormers, a few lit windows. */
export function rooftops(k, seed, y, x0, x1, { color = "#1b1522", edge = "#6a5560", lit = "#ffc86a", litChance = 0.3, minH = 20, maxH = 70, base = 340, smoke = null } = {}) {
    const rand = rng(seed);
    const lights = batch(), marks = batch();
    let shapes = "", smokes = "";
    for (let x = x0; x < x1;) {
        const w = between(rand, 34, 78), top = y - between(rand, minH, maxH), gable = rand() < 0.5, rise = between(rand, 12, 24);
        const roof = gable
            ? `M${r1(x)} ${base}V${r1(top)}L${r1(x + w / 2)} ${r1(top - rise)}L${r1(x + w)} ${r1(top)}V${base}Z`
            : `M${r1(x)} ${base}V${r1(top)}L${r1(x + 5)} ${r1(top - rise * 0.6)}H${r1(x + w - 5)}L${r1(x + w)} ${r1(top)}V${base}Z`;
        shapes += path(roof, color);
        marks.line(x - 1, top, x + w + 1, top, edge, 1, 0.45);
        for (let s = 1; s < 4; s++) marks.line(x + 5 + s * (gable ? w / 9 : 0), top - s * rise / 5, x + w - 5 - s * (gable ? w / 9 : 0), top - s * rise / 5, edge, 0.5, 0.22);
        const cw = between(rand, 7, 12), cx = x + w * between(rand, 0.12, 0.7), ctop = top - rise - between(rand, 5, 15);
        marks.rect(cx, ctop, cw, top - ctop, color);
        marks.rect(cx - 1.2, ctop, cw + 2.4, 2, edge, 0.5);
        for (let p = 0; p < 3; p++) marks.rect(cx + p * cw / 3 + 0.4, ctop - 5, cw / 3 - 1, 5, color);
        if (smoke && rand() < 0.4) smokes += stroke(`M${r1(cx + cw / 2)} ${r1(ctop - 5)}c6 -14 -7 -22 4 -36c7 -12 18 -13 26 -26`, smoke, 5, 'opacity="0.13" filter="url(#fx-soft2)"');
        for (let wy = top + 9; wy < y + 26; wy += 15) for (let wx = x + 7; wx < x + w - 8; wx += 12) {
            if (rand() < 0.25) continue;
            const on = rand() < litChance;
            lights.rect(wx, wy, 5, 8, on ? lit : "#000", on ? r1(0.55 + rand() * 0.4) : 0.35);
            lights.line(wx + 2.5, wy, wx + 2.5, wy + 8, color, 0.7);
            lights.line(wx, wy + 4, wx + 5, wy + 4, color, 0.7);
        }
        x += w;
    }
    return smokes + shapes + marks + lights;
}

/** St Paul's on the skyline. */
export function cathedral(x, y, s, color, edge) {
    const P = (px, py) => `${r1(x + px * s)} ${r1(y + py * s)}`;
    return path(`M${P(-60, 0)}V${r1(y - 34 * s)}H${r1(x - 44 * s)}V${r1(y - 62 * s)}L${P(-38, -76)}L${P(-32, -62)}V${r1(y - 40 * s)}H${r1(x - 24 * s)}V${r1(y - 60 * s)}H${r1(x - 21 * s)}V${r1(y - 70 * s)}C${P(-20, -92)} ${P(-10, -102)} ${P(-4, -104)}V${r1(y - 112 * s)}L${P(0, -126)}L${P(4, -112)}V${r1(y - 104 * s)}C${P(10, -102)} ${P(20, -92)} ${P(21, -70)}V${r1(y - 60 * s)}H${r1(x + 24 * s)}V${r1(y - 40 * s)}H${r1(x + 32 * s)}V${r1(y - 62 * s)}L${P(38, -76)}L${P(44, -62)}V${r1(y - 34 * s)}H${r1(x + 60 * s)}V${y}Z`, color)
        + times(9, i => line(x + (-19 + i * 4.7) * s, y - 60 * s, x + (-19 + i * 4.7) * s, y - 70 * s, edge, 0.8 * s, 'opacity="0.5"'))
        + stroke(`M${P(-12, -72)}Q${P(-11, -92)} ${P(-3, -103)}M${P(0, -72)}V${r1(y - 104 * s)}M${P(12, -72)}Q${P(11, -92)} ${P(3, -103)}`, edge, 0.7 * s, 'opacity="0.45"')
        + line(x, y - 126 * s, x, y - 134 * s, color, 1.4 * s) + line(x - 3 * s, y - 131 * s, x + 3 * s, y - 131 * s, color, 1.2 * s);
}

/** Iron railings with spear tops. */
export function railings(x0, x1, y, h, { color = "#07060a", hi = "#5b5364", step = 14 } = {}) {
    const bars = batch();
    for (let x = x0; x < x1; x += step) {
        bars.rect(x, y, 2.6, h, color);
        bars.line(x + 0.5, y, x + 0.5, y + h, hi, 0.5, 0.5);
        bars.d(`M${r1(x - 1.6)} ${y + 1}L${r1(x + 1.3)} ${y - 9}L${r1(x + 4.2)} ${y + 1}L${r1(x + 1.3)} ${y + 3.5}Z`, color);
        bars.d(`M${r1(x + 3)} ${y + 15}a4.2 4.2 0 1 1 8.4 0a4.2 4.2 0 1 1 -8.4 0m1.2 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z`, color);
    }
    return bars + [y + 8, y + 20, y + h - 12].map(ry => rect(x0, ry, x1 - x0, 2.6, color) + rect(x0, ry, x1 - x0, 0.6, hi, 'opacity="0.5"')).join("");
}

/** A cobbled street in perspective. */
export function cobbles(k, seed, y0, y1, { tones = ["#4a4038", "#3c342e", "#554a40", "#332c28"], gap = "#14100e", shine = "#ffd59a" } = {}) {
    const rand = rng(seed);
    const stones = batch();
    let y = y0, rowIndex = 0;
    while (y < y1) {
        const t = (y - y0) / (y1 - y0), h = lerp(3, 10, t), w = lerp(8, 24, t);
        for (let x = -60 - (rowIndex % 2) * w / 2; x < k.view.w + 60; x += w) {
            const sw = w - 1.4, sh = h - 1.2;
            stones.d(`M${r1(x + 2)} ${r1(y)}h${r1(sw - 4)}q2 0 2 ${r1(sh / 2)}t-2 ${r1(sh / 2)}h${r1(4 - sw)}q-2 0 -2 ${r1(-sh / 2)}t2 ${r1(-sh / 2)}Z`, pick(rand, tones));
            stones.line(x + 3, y + 0.8, x + sw - 3, y + 0.8, shine, 0.7, 0.16);
        }
        y += h;
        rowIndex++;
    }
    return rect(-60, y0, k.view.w + 120, y1 - y0, gap) + stones + rect(-60, y0, k.view.w + 120, y1 - y0, "url(#tex-stone)", 'opacity="0.7"');
}

/** Rail-and-rung ladder leaning from one point to another. */
export function ladder(x0, y0, x1, y1, width, { color = "#1a0f08", hi = "#6b4a28", rungs = 13 } = {}) {
    const rail = dx => line(x0 + dx, y0, x1 + dx, y1, color, 5) + line(x0 + dx - 1.6, y0, x1 + dx - 1.6, y1, hi, 0.9, 'opacity="0.7"');
    return times(rungs, i => {
        const t = (i + 0.5) / rungs, x = lerp(x0, x1, t), y = lerp(y0, y1, t);
        return line(x, y, x + width, y, color, 3.4) + line(x, y - 1.2, x + width, y - 1.2, hi, 0.8, 'opacity="0.7"');
    }) + rail(0) + rail(width);
}

/** A framed picture; body is drawn inside, in a box starting at (x, y). */
export const framed = (k, x, y, w, h, body, { gilt = "#8a6426", hi = "#ffdf94", back = "#1c1410" } = {}) =>
    texRect(x - 6, y - 6, w + 12, h + 12, k.lin([[0, hi], [0.25, gilt], [0.7, "#4a3210"], [1, gilt]], 0, 0, 1, 1), "stone", 0.7)
    + rect(x - 3, y - 3, w + 6, h + 6, "#2a1a08", 'opacity="0.7"') + rect(x, y, w, h, back) + k.clip(`M${x} ${y}h${w}v${h}h${-w}Z`, body)
    + rect(x, y, w, h, k.lin([[0, "#fff", 0.1], [0.4, "#fff", 0], [1, "#000", 0.35]], 0, 0, 1, 1)) + rect(x - 6, y - 6, w + 12, 1, hi, 'opacity="0.7"');

export { archD };

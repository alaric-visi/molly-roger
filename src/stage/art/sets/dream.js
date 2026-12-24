// The Dreamspace: violet, cyan, moonlight, and things that shouldn't float.
import { rng, lerp, between, times } from "../random.js";
import { batch, rect, path, poly, line, stroke, circle, ellipse, text, at, texRect, texPath, r1, SERIF } from "../svg.js";
import { makeKit } from "../kit.js";
import { wall, floor, column, ashlar, archD } from "../architecture.js";
import { candle, papers, glyphs, telescope, floatingProjection, bookStack, openBook, bookshelf, BRASS } from "../props.js";
import { skyFill, starfield, nebula, moon, cloudBank, sea, tree, mist } from "../nature.js";
import { constable } from "../figures.js";
import { ship } from "../ship.js";
import { profile } from "../portraits/anatomy.js";

const VIOLET = "#b9a6ff", CYAN = "#8fe8ff", PINK = "#ff8fcf";

/** Deep dream sky: gradient, two nebulae, dense stars. */
function dreamSky(k, seed, { top = "#1c1552", mid = "#4a2f8e", bottom = "#150b38", stars = 220 } = {}) {
    return skyFill(k, [[0, top], [0.55, mid], [1, bottom]])
        + nebula(k, "M-60 60Q140 -30 330 60T860 20V120Q600 170 400 110T-60 170Z", "#ff6fc4", "#3f7fff", 0.34)
        + nebula(k, "M-60 180Q200 110 420 170T860 130V220Q560 260 360 210T-60 260Z", "#6a4aff", "#3fd6ff", 0.28)
        + starfield(k, seed, stars, { y1: 250 });
}

export function observatory() {
    const k = makeKit("ob");
    const back = dreamSky(k, 17, { top: "#0e1238", mid: "#2c2a78", bottom: "#4a3a8a" }) + moon(k, 402, 78, 34, { haloR: 5 });
    k.layer(0.05, back);

    // The dome, split open to the sky; ribs, rivets and a few missing plates.
    const dome = "M-60 340V130Q400 -170 860 130V340ZM352 -60L346 176Q400 160 454 176L448 -60Z";
    let mid = path(dome, k.lin([[0, "#3a3468"], [0.5, "#211c44"], [1, "#0c0a1c"]]), 'fill-rule="evenodd"') + path(dome, "url(#tex-stone)", 'fill-rule="evenodd" opacity="0.8"');
    for (const side of [-1, 1]) {
        const e = side < 0 ? 350 : 450;
        for (let i = 0; i < 6; i++) {
            const foot = 400 + side * (110 + i * 74);
            mid += stroke(`M${foot} 262Q${lerp(foot, e, 0.42)} ${40 + i * 4} ${e} ${-26 + i * 3}`, "#0c0a1c", 6) + stroke(`M${foot - side * 2} 262Q${lerp(foot, e, 0.42) - side * 2} ${40 + i * 4} ${e} ${-26 + i * 3}`, "#8a7ed0", 1, 'opacity="0.6"');
        }
        for (let r = 0; r < 4; r++) mid += stroke(`M${e} ${40 + r * 44}Q${lerp(e, 400 + side * 460, 0.5)} ${56 + r * 48} ${400 + side * 460} ${130 + r * 46}`, "#0c0a1c", 2.4, 'opacity="0.8"') + stroke(`M${e} ${38.6 + r * 44}Q${lerp(e, 400 + side * 460, 0.5)} ${54.6 + r * 48} ${400 + side * 460} ${128.6 + r * 46}`, "#8a7ed0", 0.6, 'opacity="0.5"') + times(10, i => circle(lerp(e, 400 + side * 420, i / 10), lerp(46 + r * 44, 120 + r * 46, (i / 10) ** 1.3), 1.4, "#a89ce8", 'opacity="0.5"'));
    }
    mid += stroke("M352 -60L346 176M448 -60L454 176", "#c9bcff", 2.4, 'opacity="0.8"');
    const holes = [[186, 96, 26], [632, 118, 22], [560, 66, 14]];
    mid += holes.map(([x, y, s]) => { const pts = times(7, i => `${i ? "L" : "M"}${r1(x + Math.cos(i * 0.9) * s * (i % 2 ? 1 : 0.7))} ${r1(y + Math.sin(i * 0.9) * s * (i % 3 ? 0.8 : 0.6))}`) + "Z"; return path(pts, "#2c2f86") + path(pts, "none", 'stroke="#c9bcff" stroke-width="1" opacity="0.6"') + circle(x - 4, y - 2, 1, "#fff") + circle(x + 5, y + 5, 0.8, "#fff"); }).join("");
    k.live(poly([[352, -20], [448, -20], [560, 320], [250, 320]], k.lin([[0, "#dfe0ff", 0.34], [1, "#dfe0ff", 0]]), 'class="shimmer"'));
    // Star charts still pinned to the curved wall.
    mid += at(108, 190, texRect(0, 0, 92, 58, "#28306e", "paper") + stroke("M0 0H92V58H0Z", "#c9bcff", 1) + circle(46, 29, 24, "none", 'stroke="#c9bcff" stroke-width="0.7"') + circle(46, 29, 15, "none", 'stroke="#c9bcff" stroke-width="0.5"') + stroke("M46 3V55M20 29H72M28 11L64 47M64 11L28 47", "#c9bcff", 0.4) + stroke("M34 16L44 22L58 18L62 32L50 40", "#ffe6a0", 0.8) + [[34, 16], [44, 22], [58, 18], [62, 32], [50, 40]].map(([x, y]) => circle(x, y, 1.5, "#ffe6a0")).join(""), { rot: -4 });
    mid += at(610, 184, texRect(0, 0, 76, 62, "#28306e", "paper") + stroke("M0 0H76V62H0Z", "#c9bcff", 1) + times(5, i => circle(38, 31, 5 + i * 5.6, "none", 'stroke="#c9bcff" stroke-width="0.5"') + circle(38 + Math.cos(i * 1.7) * (5 + i * 5.6), 31 + Math.sin(i * 1.7) * (5 + i * 5.6), 1.6, "#ffe6a0")), { rot: 5 });
    k.layer(0.28, mid);

    let floorL = floor(k, 250, 345, { kind: "flags", near: "#2c2654", far: "#141030", shine: "#c9d0ff", seam: "#07060f", gloss: 0.3 }) + k.pool(400, 268, 150, 14, "#dfe0ff", 0.6, "breathe");
    floorL += tree(33, -10, 300, 120, { color: "#0c0a1a", hi: "#6a5fa8", lean: 0.5 });
    k.layer(0.42, floorL);

    let front = telescope(k, 472, 182, 0.98) + bookStack(k, 7, 316, 306, 4, 0.9) + candle(k, 316, 273, 1, { color: "#ffd9a0" }) + papers(17, 260, 308, 5, 36) + texRect(630, 268, 60, 8, "#2e2448", "wood") + [636, 678].map(x => rect(x, 276, 6, 40, "#1a1430")).join("") + openBook(k, 660, 268, 46);
    floatingProjection(k, "cube", 168, 146, 24, VIOLET);
    floatingProjection(k, "sphere", 262, 108, 20, CYAN, true);
    floatingProjection(k, "hat", 664, 120, 22, "#e0d2ff");
    k.light(168, 146, 60, VIOLET, { opacity: 0.1, strength: 0.6, cls: "breathe" });
    k.light(664, 120, 60, VIOLET, { opacity: 0.1, strength: 0.6, cls: "breathe" });
    k.layer(0.7, front);
    return k.finish({ fog: "#8f8ad8", density: 0.5, shafts: [{ x: 400, y: -20, w: 110, reach: 330, slant: 0, color: "#cfd2ff", strength: 0.7 }] });
}

/** A floating rock with its own small ruin or grove. */
function island(k, seed, x, y, w, body, alt) {
    const rand = rng(seed);
    const under = Array.from({ length: 11 }, (_, i) => { const t = i / 10; return `L${r1(x + w * (1 - 2 * t))} ${r1(y + 5 + Math.sin(Math.PI * t) * w * between(rand, 0.55, 0.95))}`; }).join("");
    k.live(`<g class="bob${alt ? " alt" : ""}">${texPath(`M${x - w} ${y}Q${x} ${r1(y - w * 0.16)} ${x + w} ${y}${under}Z`, k.lin([[0, "#5a4a9a"], [0.35, "#2c2160"], [1, "#0f0a2c"]]), "stone")}
        ${stroke(times(7, i => { const sx = x - w * 0.8 + i * w * 0.27; return `M${r1(sx)} ${r1(y + 6)}l${r1(between(rand, -5, 5))} ${r1(w * between(rand, 0.2, 0.5))}`; }), "#0a0620", 1, 'opacity="0.6"')}
        ${path(`M${x - w} ${y}Q${x} ${r1(y - w * 0.16)} ${x + w} ${y}Q${r1(x + w * 0.6)} ${y + 7} ${r1(x + w * 0.3)} ${y + 3}T${r1(x - w * 0.4)} ${y + 4}T${x - w} ${y}Z`, "#6a8a9a")}${stroke(`M${x - w} ${y}Q${x} ${r1(y - w * 0.16)} ${x + w} ${y}`, "#c9ffe9", 1, 'opacity="0.7"')}
        ${times(4, i => stroke(`M${r1(x - w * 0.6 + i * w * 0.4)} ${y + 4}q3 ${r1(w * 0.2)} -1 ${r1(w * between(rand, 0.3, 0.6))}`, "#5fa88a", 1, 'opacity="0.7"'))}${body}</g>`);
}

export function dreamspace() {
    const k = makeKit("ds");
    k.layer(0.05, dreamSky(k, 5) + moon(k, 640, 72, 36, { crescent: "#4a3590", haloR: 4.4 }));
    k.layer(0.14, cloudBank(k, 21, -70, 206, 360, 58, { top: "#c79aff", bottom: "#3a2a86", opacity: 0.6 }) + cloudBank(k, 22, 420, 214, 440, 64, { top: "#8fb0ff", bottom: "#3a2a86", opacity: 0.55 }));

    // A grandfather clock, a library, a lamplit door: other people's dreams.
    island(k, 1, 170, 140, 66, at(144, 134, rect(-11, -62, 22, 62, "#4a2c5a") + rect(-13, -68, 26, 8, "#6a4480") + circle(0, -48, 8, "#fff0d0") + line(0, -48, 0, -54, "#1a0f28", 1.2) + line(0, -48, 4, -46, "#1a0f28", 1.2) + rect(-6, -36, 12, 28, "#1a0f28") + line(0, -36, 0, -16, "#e0b659", 1) + circle(0, -14, 3, "#e0b659")) + tree(9, 200, 136, 74, { color: "#2a1c4c", hi: "#b9a6ff", leaves: [PINK, "#ffc9e6", "#d98fff"] }) + bookStack(k, 5, 172, 134, 3, 0.34));
    island(k, 2, 512, 168, 50, column(k, 484, 108, 13, 56, { color: "#6a5cb0" }) + column(k, 530, 116, 13, 48, { color: "#6a5cb0", cracked: true }) + rect(478, 102, 34, 6, "#8a7cd8") + at(512, 166, rect(-9, -30, 18, 30, "#7a2a4a") + rect(-6, -27, 12, 27, "#ffd98a") + circle(4, -13, 1, "#3a1424")), true);
    island(k, 3, 728, 128, 40, bookshelf(k, 4, 702, 78, 34, 46, { shelves: 3 }) + tree(12, 750, 126, 58, { color: "#2a1c4c", hi: "#8fe8ff", leaves: [CYAN, "#c9f6ff", "#6fb8ff"] }));
    k.live(`<g class="bob alt">${ship(k, 372, 98, 0.26, { hull: "#3a2050", hullHi: "#9a7ad8", rope: "#1c1140" })}</g>`);
    k.light(520, 150, 40, "#ffd98a", { opacity: 0.2, strength: 0.5 });
    glyphs(k, 5, 18, { x0: -10, x1: 810, y0: 24, y1: 210, colors: ["#d6c8ff", "#a8f0ff", "#ffb0e0"], sMin: 11, sMax: 34 });
    k.layer(0.34, "");

    sea(k, 226, 276, { rows: 5, far: "#4a3aa0", near: "#0e0830", crest: "#c9b8ff", seed: 5, glitter: { x: 640, w: 110, color: "#efe9ff" } });
    k.layer(0.72, "");
    return k.finish({ fog: "#8a7ae0", density: 0.5, aurora: 0.8 });
}

export function dream_inner() {
    const k = makeKit("di");
    let back = rect(-60, -40, 920, 400, k.rad([[0, "#d99ab8"], [0.22, "#8a5aa0"], [0.55, "#33206a"], [1, "#0c0726"]], 0.5, 0.48, 0.62)) + starfield(k, 9, 120, { y1: 300, colors: ["#fff", "#ffe6c0", "#d6c8ff"] });
    k.light(400, 150, 170, "#ffd9a0", { cls: "breathe", opacity: 0.75, strength: 1.4 });
    k.layer(0.03, back);

    // Arch within arch: half carved in stone, half drawn in light. Memories hang between.
    for (let i = 0; i < 6; i++) {
        const s = 1 - i * 0.145, w = 640 * s, h = 372 * s, x = 400 - w / 2, y = 318 - h + i * 5, ring = 26 * s;
        const outer = archD(x, y, w, 340 - y), inner = archD(x + ring, y + ring, w - ring * 2, 340 - y - ring);
        const n = 23;
        const stones = times(n, j => { const a = Math.PI * j / n, R = w / 2; return line(400 - Math.cos(a) * R, y + R - Math.sin(a) * R, 400 - Math.cos(a) * (R - ring), y + R - Math.sin(a) * (R - ring), "#120a2c", 1.1); });
        const beads = times(n, j => { const a = Math.PI * (j + 0.5) / n, R = w / 2 - ring / 2; return j % 2 ? circle(400 - Math.cos(a) * R, y + w / 2 - Math.sin(a) * R, 2.3 * s, i % 2 ? "#ffd98a" : "#cbb8ff") : ""; });
        k.layer(0.06 + (5 - i) * 0.05, path(outer + inner, k.lin([[0, i % 2 ? "#a87a52" : "#7a62c8"], [1, "#1a1040"]]), `fill-rule="evenodd" opacity="${0.95 - i * 0.07}"`) + path(outer + inner, "url(#tex-stone)", 'fill-rule="evenodd"') + stones + beads + stroke(inner.replace("Z", ""), i % 2 ? "#ffe6a8" : "#e6dcff", 1.6 * s, 'opacity="0.85"') + stroke(outer.replace("Z", ""), i % 2 ? "#ffd98a" : "#b9a6ff", 0.9, 'opacity="0.6"'));
    }

    // Two profiles, brow to brow; the space between them is a third face.
    const face = profile();
    const half = (fill, edge) => path(face, fill) + stroke(face, edge, 1.6, 'opacity="0.9"') + path(face, "url(#tex-hatch-light)", 'opacity="0.35"');
    k.live(`<g class="breathe">${at(250, 66, half(k.lin([[0, "#ffe6c0", 0.75], [1, "#ffe6c0", 0.05]], 1, 0, 0, 0.5), "#fff0d0"), { s: 0.88 })}${at(550, 66, half(k.lin([[0, "#cdbcff", 0.75], [1, "#cdbcff", 0.05]], 1, 0, 0, 0.5), "#e9e0ff"), { s: 0.88, flip: true })}</g>`);
    const thread = (y0, c, cls) => k.live(`<g class="shimmer ${cls}">${stroke(`M318 ${y0}C360 ${y0 - 34} 372 ${y0 + 30} 400 ${y0}S444 ${y0 + 34} 482 ${y0}`, c, 1.3, 'opacity="0.8"')}</g>`);
    thread(108, "#ffe6a8", ""); thread(122, "#d6c8ff", "alt"); thread(138, "#a8f0ff", "");
    glyphs(k, 9, 22, { x0: 60, x1: 740, y0: 20, y1: 280, chars: "✦✧·⚓", colors: ["#ffe6c0", "#d6c8ff", "#a8f0ff"], sMin: 8, sMax: 20 });
    k.layer(0.4, "");
    k.layer(0.6, texPath("M-60 300Q400 272 860 300V350H-60Z", "#1a1040", "stone") + stroke("M-60 300Q400 272 860 300", "#e6dcff", 1.2, 'opacity="0.6"') + k.pool(400, 296, 220, 12, "#ffd9a0", 0.55, ""));
    return k.finish({ fog: "#d0a0d8", density: 0.6, aurora: 0.3, auroraColors: ["#ffd9a0", "#b48cff"] });
}

export function alphabet_vault() {
    const k = makeKit("av");
    let back = wall(k, { top: "#33277a", bottom: "#0c0828", texture: "stone" });
    const plates = batch();
    for (let x = -60; x < 860; x += 46) for (let y = -10; y < 300; y += 46) { plates.line(x, y, x + 46, y, "#07041a", 1.6, 0.8); plates.line(x, y, x, y + 46, "#07041a", 1.6, 0.8); plates.line(x + 1, y + 1.4, x + 45, y + 1.4, "#8a7ce0", 0.6, 0.45); [[5, 5], [41, 5], [5, 41], [41, 41]].forEach(([dx, dy]) => plates.rect(x + dx - 1, y + dy - 1, 2.2, 2.2, "#8a7ce0", 0.6)); }
    back += plates;

    // The round door, swung open, showing its bolts and clockwork.
    const cx = 400, cy = 142;
    const steel = k.lin([[0, "#d6ccff"], [0.3, "#7a6cc8"], [0.6, "#3c3088"], [1, "#a598f0"]], 0, 0, 1, 1);
    back += circle(cx, cy + 5, 142, "#05031a", 'opacity="0.6" filter="url(#fx-soft4)"') + circle(cx, cy, 136, steel) + circle(cx, cy, 136, "url(#tex-stone)", 'opacity="0.5"') + circle(cx, cy, 124, "#120c38") + circle(cx, cy, 120, steel) + circle(cx, cy, 108, "#0a0626") + circle(cx, cy, 106, k.rad([[0, "#8a74ff"], [0.4, "#3c2a9a"], [1, "#0f0934"]]));
    back += times(24, i => { const a = i * Math.PI / 12; return circle(cx + Math.cos(a) * 130, cy + Math.sin(a) * 130, 3.2, "#efe9ff") + circle(cx + Math.cos(a) * 130 + 0.7, cy + Math.sin(a) * 130 + 0.8, 2.6, "#5a4cb0"); }) + times(12, i => { const a = i * Math.PI / 6 + 0.13; return at(cx + Math.cos(a) * 113, cy + Math.sin(a) * 113, rect(-9, -4, 18, 8, "#8a7ce0", 'rx="2"') + rect(-9, -4, 18, 2, "#efe9ff", 'opacity="0.6"'), { rot: a * 57.3 }); });
    const gear = (x, y, r, teeth, c, cls) => k.live(`<g class="spin ${cls}">${path(times(teeth * 2, i => { const a = i * Math.PI / teeth, R = i % 2 ? r : r * 0.84; return `${i ? "L" : "M"}${r1(x + Math.cos(a - 0.08) * R)} ${r1(y + Math.sin(a - 0.08) * R)}L${r1(x + Math.cos(a + 0.12) * R)} ${r1(y + Math.sin(a + 0.12) * R)}`; }) + "Z", c, 'stroke="#ffe6a8" stroke-width="0.6"')}${circle(x, y, r * 0.56, "#1a1040")}${times(5, i => line(x, y, x + Math.cos(i * 1.257) * r * 0.7, y + Math.sin(i * 1.257) * r * 0.7, c, r * 0.13))}${circle(x, y, r * 0.18, "#ffe6a8")}</g>`);
    back += ellipse(568, 144, 48, 134, "#05031a", 'opacity="0.6" filter="url(#fx-soft4)"') + ellipse(562, cy, 46, 130, steel) + ellipse(556, cy, 40, 122, "#1a1248") + ellipse(556, cy, 40, 122, "url(#tex-stone)") + ellipse(556, cy, 40, 122, "none", 'stroke="#d6ccff" stroke-width="1.4"') + times(10, i => { const a = i * Math.PI / 5; return ellipse(556 + Math.cos(a) * 33, cy + Math.sin(a) * 106, 3, 7, "#a598f0"); }) + ellipse(556, cy, 15, 46, "none", 'stroke="#e0b659" stroke-width="4"') + stroke(`M556 ${cy - 46}V${cy + 46}M541 ${cy}H571M546 ${cy - 34}L566 ${cy + 34}M566 ${cy - 34}L546 ${cy + 34}`, "#e0b659", 2.4) + ellipse(556, cy, 4, 10, "#ffe6a8");
    gear(322, 84, 21, 12, "#c89a3a", ""); gear(352, 60, 13, 9, "#a87c2c", "rev"); gear(476, 88, 17, 11, "#c89a3a", "rev"); gear(336, 214, 15, 10, "#a87c2c", "rev");
    k.light(cx, 168, 130, "#7fdcff", { cls: "breathe", opacity: 0.6, strength: 1.5 });
    k.layer(0.06, back);

    // Shelves of the Royal Alphabet, every letter cast in brass or glass.
    const rand = rng(13);
    let mid = "";
    const letters = "ABCDEFGHIJKLMNOPQRSTUVXYZ";
    const CAST = [["#c9b0ff", "#4a3a9a"], ["#ffd98a", "#6a4414"], ["#a8f0ff", "#1f5a78"], ["#ffb0d8", "#6a2450"]];
    for (const [x0, x1] of [[-50, 246], [604, 860]]) {
        for (let row = 0; row < 5; row++) {
            const y = 54 + row * 52;
            mid += rect(x0, y - 44, x1 - x0, 48, "#0a0624", 'opacity="0.72"') + rect(x0, y - 44, x1 - x0, 14, "#000", 'opacity="0.35"');
            for (let x = x0 + 16; x < x1 - 8; x += 30) {
                if (rand() < 0.07) { mid += text(x, y - 2, "?", { size: 13, fill: "#5a4cb0", anchor: "middle" }); continue; }
                const ch = letters[Math.floor(rand() * 25)], [face, side] = CAST[Math.floor(rand() ** 1.6 * 4)], size = between(rand, 30, 37);
                mid += times(4, d => text(x + (4 - d) * 0.7, y - (4 - d) * 0.4, ch, { size, fill: side, anchor: "middle", extra: 'font-weight="bold"' })) + text(x, y, ch, { size, fill: face, anchor: "middle", extra: 'font-weight="bold"' }) + text(x - 0.5, y - 0.5, ch, { size, fill: "none", anchor: "middle", extra: 'font-weight="bold" stroke="#fff" stroke-width="0.5" stroke-opacity="0.65"' });
            }
            mid += texRect(x0, y + 1, x1 - x0, 7, "#3c2f8a", "wood") + rect(x0, y + 1, x1 - x0, 1.3, "#d6ccff", 'opacity="0.7"') + rect(x0, y + 8, x1 - x0, 4, "#000", 'opacity="0.45"');
        }
        const post = x0 < 0 ? x1 - 7 : x0;
        mid += texRect(post, -40, 8, 390, "#3c2f8a", "wood-v") + rect(post, -40, 1.4, 390, "#d6ccff", 'opacity="0.6"');
    }
    // The plinth, the velvet cushion, and W.
    mid += texPath("M366 296L374 226H426L434 296Z", "#2c2170", "stone") + texRect(364, 218, 72, 9, "#5a4cb0", "stone") + rect(364, 218, 72, 1.5, "#efe9ff", 'opacity="0.8"') + path("M370 219Q366 206 380 207Q400 203 420 207Q434 206 430 219Z", "#8a2248") + stroke("M374 210Q400 205 426 210", "#ff8fb4", 1, 'opacity="0.7"') + circle(370, 217, 2.4, "#e0b659") + circle(430, 217, 2.4, "#e0b659");
    k.live(`<g class="bob">${times(7, d => text(400 + (7 - d) * 0.8, 200 + (7 - d) * 0.6, "W", { size: 58, fill: "#0f5a86", anchor: "middle", extra: 'font-weight="bold"' }))}${text(400, 200, "W", { size: 58, fill: k.lin([[0, "#fff"], [0.5, "#a8f4ff"], [1, "#3fb8f0"]]), anchor: "middle", extra: 'font-weight="bold" stroke="#fff" stroke-width="0.8"' })}</g>`);
    k.layer(0.3, mid);
    k.layer(0.45, floor(k, 292, 350, { kind: "flags", near: "#1c1450", far: "#2c2170", shine: "#c9d6ff", seam: "#05031a", gloss: 0.4 }));

    const beam = (points, cls) => k.live(`<g class="sway ${cls}">${poly(points, k.lin([[0, "#fff6cf", 0.5], [1, "#fff6cf", 0]], points[0][0] < 400 ? 0 : 1, 0, points[0][0] < 400 ? 1 : 0, 0.6))}</g>`);
    beam([[146, 214], [146, 224], [430, 330], [300, 250]], ""); beam([[654, 214], [654, 224], [380, 330], [500, 250]], "alt");
    k.light(146, 219, 40, "#fff2b8", { opacity: 0.7, strength: 0.6 }); k.light(654, 219, 40, "#fff2b8", { opacity: 0.7, strength: 0.6 });
    k.layer(0.8, constable(108, 318, 182, 1) + constable(692, 318, 182, -1) + k.shade(-60, 250, 920, 100, "down", 0.5));
    return k.finish({ fog: "#8a90ff", density: 0.5, aurora: 0.2 });
}

export function old_bank() {
    const k = makeKit("ob2");
    let back = ashlar(29, -60, -30, 920, 370, ["#3a3268", "#332b5e", "#413974", "#2d2654"], "#120e2a") + k.shade(-60, -30, 920, 370, "down", 0.55);
    // The hole in the roof, and the night coming in.
    const hole = "M286 -40H524L510 14L486 6L468 30L436 12L404 38L372 14L346 30L328 8L302 18Z";
    back += k.clip(hole, dreamSky(k, 29, { stars: 90 }) + moon(k, 420, -2, 20)) + stroke(hole, "#d6ccff", 1.6, 'opacity="0.7"') + stroke("M302 18l-10 18M346 30l4 16M404 38l-3 20M468 30l8 14", "#0c0920", 3);
    k.live(poly([[312, 10], [500, 10], [640, 330], [190, 330]], k.lin([[0, "#d9deff", 0.44], [1, "#d9deff", 0.02]]), 'class="shimmer"'));
    back += texRect(-60, 60, 300, 26, "#2a2352", "stone") + texRect(560, 60, 300, 26, "#2a2352", "stone") + rect(-60, 60, 300, 1.6, "#a89ce8", 'opacity="0.6"') + rect(560, 60, 300, 1.6, "#a89ce8", 'opacity="0.6"') + text(100, 78, "FIDES · ET · RATIO", { size: 13, fill: "#8f84cc", anchor: "middle", extra: 'letter-spacing="3"' }) + text(700, 78, "ANNO · MDCCXCI", { size: 13, fill: "#8f84cc", anchor: "middle", extra: 'letter-spacing="3"' });
    for (const x of [32, 164, 588, 720]) back += column(k, x, 86, 48, 196, { cracked: x === 164 || x === 720 });
    k.layer(0.06, back);

    let mid = floor(k, 272, 350, { kind: "flags", near: "#2a2450", far: "#17122e", shine: "#d9deff", seam: "#07051a", gloss: 0.34 }) + k.pool(410, 300, 210, 16, "#d9deff", 0.5, "");
    mid += rect(66, 290, 668, 10, "#000", 'opacity="0.5" filter="url(#fx-soft4)"') + texRect(74, 194, 652, 104, "#2f1f34", "wood-v") + times(9, i => stroke(`M${84 + i * 72} 206h58v82h-58z`, "#0c0714", 2.4) + stroke(`M${87 + i * 72} 209h52v76h-52z`, "#8a6a9a", 0.8, 'opacity="0.6"')) + texRect(62, 184, 676, 12, k.lin([[0, "#c9c0e6"], [1, "#5a5088"]]), "stone") + rect(62, 184, 676, 1.4, "#fff", 'opacity="0.6"');
    // Tellers' grilles: scrolled brass, tarnished and bent.
    for (let i = 0; i < 6; i++) {
        const x = 94 + i * 106, bent = i === 3;
        mid += texRect(x - 8, 96, 8, 89, "#3a2740", "wood-v") + texRect(x + 78, 96, 8, 89, "#3a2740", "wood-v") + path(`M${x} 184V124Q${x + 39} 88 ${x + 78} 124V184`, "none", `stroke="${BRASS.base}" stroke-width="4"`) + stroke(`M${x - 1} 184V124Q${x + 38} 87 ${x + 77} 124`, BRASS.hi, 1, 'opacity="0.7"');
        for (let b = 1; b < 9; b++) { const bx = x + b * 8.7, top = 124 - Math.sin(Math.PI * b / 9) * 18; mid += stroke(bent && b > 3 && b < 7 ? `M${bx} ${top}q${(b - 5) * 7 + 5} 32 0 ${180 - top}` : `M${bx} ${top}V184`, BRASS.base, 1.5); }
        mid += stroke(`M${x} 160H${x + 78}M${x} 128H${x + 78}`, BRASS.base, 1.8) + times(4, j => circle(x + 10 + j * 19.5, 144, 6, "none", `stroke="${BRASS.base}" stroke-width="1.1"`)) + rect(x + 22, 100, 34, 10, "#1a1024") + text(x + 39, 107.6, ["LOANS", "BILLS", "CASH", "R. MOLLY", "BONDS", "GOLD"][i], { size: 7, fill: "#ffe0a0", anchor: "middle" });
    }
    mid += bookStack(k, 5, 216, 184, 4, 0.9) + openBook(k, 448, 185, 60) + bookStack(k, 8, 596, 184, 3, 0.9) + candle(k, 408, 184, 1);
    k.layer(0.34, mid);

    const web = (x, y, s, flip) => at(x, y, stroke(times(7, i => `M0 0L${r1(Math.cos(i * 0.262) * 120)} ${r1(Math.sin(i * 0.262) * 120)}`) + times(6, r => "M" + Array.from({ length: 7 }, (_, i) => `${r1(Math.cos(i * 0.262) * (18 + r * 17))} ${r1(Math.sin(i * 0.262) * (18 + r * 17))}`).join("Q0 0 ").replace(/Q0 0 /g, "L")), "#d9deff", 0.55, 'opacity="0.55"'), { s, flip });
    let front = web(-20, -10, 1.15, false) + web(820, -10, 0.95, true) + papers(29, 400, 308, 20, 380, { w: 26, h: 12 }) + papers(30, 300, 296, 8, 200, { w: 18, h: 8, opacity: 0.8 });
    front += at(676, 312, texPath("M-24 -46H22L20 -52H-22Z", "#5a2a34", "cloth") + rect(-22, -47, 42, 5, "#3a2030") + stroke("M-20 -44L-32 0M18 -44L26 0M-16 -46L-12 -96M16 -46L18 -92", "#3a2030", 4.4) + stroke("M-13 -92Q2 -102 19 -90M-13 -78Q2 -86 18 -76", "#3a2030", 5) + stroke("M-13 -94Q2 -104 19 -92", "#a88ab0", 1), { rot: 74 });
    front += texPath("M-60 350V296L-10 304L20 286L58 306L92 300L130 350Z", "#1c1638", "stone") + stroke("M-60 296L-10 304L20 286L58 306L92 300", "#a89ce8", 1, 'opacity="0.6"');
    k.layer(0.75, front);
    return k.finish({ fog: "#a9acea", density: 0.6, shafts: [{ x: 406, y: -10, w: 170, reach: 330, slant: 0, color: "#d0d6ff", strength: 0.8 }] });
}

export function ritual_chamber() {
    const k = makeKit("rc");
    let back = ashlar(19, -60, -30, 920, 370, ["#2c1f5e", "#261a52", "#34266a", "#20164a"], "#0a0620") + rect(-60, -30, 920, 370, k.rad([[0, "#8a6dff", 0.5], [0.5, "#1a0f40", 0.25], [1, "#000", 0.75]], 0.5, 0.62, 0.62));
    for (const x of [-34, 96, 602, 732]) back += path(archD(x - 8, 62, 108, 210), "#3c2d7c") + path(archD(x - 8, 62, 108, 210), "url(#tex-stone)") + stroke(archD(x - 8, 62, 108, 210), "#a58cff", 1.2, 'opacity="0.6"') + path(archD(x, 70, 92, 202), "#07041a") + times(5, i => ellipse(x + 46, 262 - i * 0.1, 46 - i * 8, 6, "#1a1040", 'opacity="0.5"'));
    // Hooded statues keep the alcoves.
    for (const x of [142, 648]) back += texPath(`M${x - 24} 268C${x - 28} 200 ${x - 18} 150 ${x - 9} 140C${x - 12} 118 ${x - 6} 108 ${x} 104C${x + 6} 108 ${x + 12} 118 ${x + 9} 140C${x + 18} 150 ${x + 28} 200 ${x + 24} 268Z`, "#4a3c8c", "stone") + path(`M${x - 6} 122Q${x} 110 ${x + 6} 122Q${x + 5} 138 ${x} 140Q${x - 5} 138 ${x - 6} 122Z`, "#07041a") + stroke(`M${x - 9} 142Q${x - 16} 200 ${x - 14} 266M${x + 9} 142Q${x + 16} 200 ${x + 14} 266M${x} 160V266M${x - 14} 172Q${x} 184 ${x + 14} 172`, "#160e38", 1.4, 'opacity="0.8"') + stroke(`M${x + (x < 400 ? 9 : -9)} 140C${x + (x < 400 ? 18 : -18)} 150 ${x + (x < 400 ? 28 : -28)} 200 ${x + (x < 400 ? 24 : -24)} 268`, "#c9b8ff", 1.4, 'opacity="0.8"');
    back += times(7, i => stroke(`M${-40 + i * 146} -30Q${33 + i * 146} 40 ${106 + i * 146} -30`, "#120b30", 10) + stroke(`M${-40 + i * 146} -26Q${33 + i * 146} 44 ${106 + i * 146} -26`, "#8a74e0", 1, 'opacity="0.5"'));
    back += floor(k, 214, 350, { kind: "flags", near: "#241a50", far: "#3c2d7c", shine: "#c9b8ff", seam: "#07041a", gloss: 0.35 });
    k.layer(0.06, back);

    // The column of light, wound with two threads: hers and yours.
    const pillar = k.lin([[0, "#d6cbff", 0], [0.3, "#d6cbff", 0.75], [0.5, "#fff", 0.95], [0.7, "#a8ecff", 0.75], [1, "#8fe8ff", 0]], 0, 0, 1, 0);
    k.live(`<g class="breathe">${rect(340, -40, 120, 290, k.lin([[0, "#b9a6ff", 0], [0.5, "#b9a6ff", 0.4], [1, "#b9a6ff", 0]], 0, 0, 1, 0))}${rect(372, -40, 56, 292, pillar)}${ellipse(400, 252, 58, 10, "#fff", 'opacity="0.75" filter="url(#fx-soft4)"')}</g>`);
    const helix = phase => "M" + Array.from({ length: 70 }, (_, i) => `${r1(400 + Math.sin(i * 0.32 + phase) * 34)} ${r1(252 - i * 4.2)}`).join("L");
    k.live(`<g class="shimmer">${stroke(helix(0), "#ffd98a", 2.2)}</g><g class="shimmer alt">${stroke(helix(Math.PI), "#8a6dff", 2.2)}</g>`);
    k.light(400, 190, 190, "#a78cff", { cls: "breathe", opacity: 0.5, strength: 1.8 });
    k.layer(0.22, "");

    // Chalked circle: rings, runes, compass star. It turns.
    const ringY = 256, flat = 0.17;
    const rings = [[298, 2.2], [286, 0.9], [234, 1.4], [226, 0.7], [160, 1.3], [84, 1.6], [76, 0.7]].map(([r, w]) => ellipse(400, ringY, r, r * flat, "none", `stroke="${VIOLET}" stroke-width="${w}"`)).join("");
    const P = (a, r) => `${r1(400 + Math.cos(a) * r)} ${r1(ringY + Math.sin(a) * r * flat)}`;
    const star = "M" + Array.from({ length: 8 }, (_, i) => P(i * 3 * Math.PI / 4 + 0.39, 226)).join("L") + "Z";
    let mid = `<g filter="url(#fx-soft2)" opacity="0.8">${rings}</g>${rings}${stroke(star, "#ffd98a", 1.3, 'opacity="0.85"')}${stroke(times(48, i => `M${P(i * 0.1309, 286)}L${P(i * 0.1309, i % 4 ? 292 : 298)}`), VIOLET, 1)}`;
    const runes = "ᚱᛟᚷᛖᚱᛗᛟᛚᛚᛃ";
    mid += times(8, i => { const [x, y] = P(i * Math.PI / 4 + 0.39, 226).split(" ").map(Number); return circle(x, y, 7, "#1a1040", 'stroke="#ffd98a" stroke-width="1.2"') + circle(x, y, 2.4, "#ffd98a"); });
    k.live(times(20, i => { const [x, y] = P(i * Math.PI / 10, 260).split(" ").map(Number); return `<g class="twinkle${i % 2 ? " alt" : ""}">${text(x, y + 5, runes[i % runes.length], { size: 15 + Math.sin(i * Math.PI / 10) * 4, fill: "#efe6ff", family: SERIF, anchor: "middle" })}</g>`; }));
    k.layer(0.4, mid);

    const rand = rng(19);
    let front = "";
    for (let i = 0; i < 11; i++) {
        const t = Math.PI * (0.04 + (i / 10) * 0.92);
        front += candle(k, 400 - Math.cos(t) * 372, 288 + Math.sin(t) * 20, 1.1 + Math.sin(t) * 0.5, { wax: "#d9cdf4", waxLo: "#5a4a8a", h: between(rand, 9, 22), holder: false, glowR: 44 });
    }
    k.layer(0.78, front);
    return k.finish({ fog: "#9a80ff", density: 0.75, aurora: 0.35, shafts: [{ x: 400, y: -30, w: 90, reach: 300, slant: 0, color: "#cbb8ff", strength: 0.9 }] });
}

export function conceptual_seas() {
    const k = makeKit("cs");
    let back = skyFill(k, [[0, "#171046"], [0.32, "#4a2a80"], [0.56, "#b0527e"], [0.74, "#ff9c6a"], [0.8, "#ffd59a"], [1, "#5a2a5a"]]) + nebula(k, "M-60 20Q200 -40 460 40T860 10V90Q560 130 340 90T-60 120Z", "#ff6fc4", "#6a7aff", 0.35) + starfield(k, 3, 170, { y1: 130 });
    k.light(566, 226, 210, "#ff9c62", { cls: "breathe", opacity: 0.8, strength: 1.4 });
    back += circle(566, 222, 38, k.lin([[0, "#fffbe6"], [1, "#ffc478"]])) + cloudBank(k, 31, -70, 168, 380, 56, { top: "#ffb48a", bottom: "#7a3a78", opacity: 0.75 }) + cloudBank(k, 32, 590, 150, 280, 42, { top: "#ffd0a0", bottom: "#a04a78", opacity: 0.7 }) + stroke("M430 196H700M470 206H640M500 186H610", "#ffe6b8", 2.4, 'opacity="0.45" filter="url(#fx-soft1)"');
    k.layer(0.05, back);
    // Far islands: a question mark, a crown, an open book.
    k.layer(0.12, texPath("M640 236Q660 204 690 210Q712 176 742 206Q790 208 800 236Z", "#5a2f6e", "stone") + stroke("M640 236Q660 204 690 210Q712 176 742 206Q790 208 800 236", "#ffc9a0", 1.2, 'opacity="0.7"') + texPath("M30 236L40 206L56 222L70 196L84 222L100 206L110 236Z", "#4a2a68", "stone") + stroke("M30 236L40 206L56 222L70 196L84 222L100 206L110 236", "#ffb48a", 1, 'opacity="0.6"'));

    sea(k, 230, 246, { rows: 3, far: "#a8507c", near: "#2c1658", crest: "#ffd6b0", seed: 3, glitter: { x: 566, w: 74, color: "#fff0c8" } });
    k.layer(0.25, "");
    k.live(`<g class="rock">${ship(k, 306, 252, 0.94)}</g>`);
    k.light(420, 200, 34, "#ffd27a", { opacity: 0.5, strength: 0.4 });
    k.layer(0.4, "");
    glyphs(k, 3, 14, { x0: 20, x1: 780, y0: 262, y1: 296, colors: ["#ffe6b8", "#d6c8ff", "#a8f0ff"], sMin: 11, sMax: 24 });
    sea(k, 262, 292, { rows: 3, far: "#4a2a78", near: "#0e0830", crest: "#ffc9b0", seed: 4, glitter: { x: 566, w: 130, color: "#ffdca8" } });
    k.layer(0.78, "");
    return k.finish({ fog: "#ffb48a", density: 0.4, aurora: 0.25, auroraColors: ["#ff8fd4", "#8a7aff"] });
}

export function dream_ledger() {
    const k = makeKit("dl");
    k.layer(0.04, dreamSky(k, 97, { top: "#0c0930", mid: "#2e2070", bottom: "#0a0624", stars: 260 }));
    const rand = rng(97);
    const page = (x, y, s, rot) => at(x, y, texPath("M-13 -17Q0 -21 13 -17V17Q0 13 -13 17Z", "#f3ebff", "paper") + times(6, l => line(-9, -10 + l * 4, l === 5 ? 1 : 9, -11 + l * 4, "#4a3a78", 0.7, 'opacity="0.65"')) + stroke("M-13 -17Q0 -21 13 -17V17", "#fff", 0.7), { s, rot });
    // Drifting pages, each a life; far ones small and faint.
    for (let i = 0; i < 34; i++) { const s = between(rand, 0.3, 0.6); k.live(`<g class="bob${i % 2 ? " alt" : ""}" opacity="${r1(0.25 + s * 0.6)}">${page(rand() * 860 - 30, rand() * 290, s, rand() * 90 - 45)}</g>`); }
    k.layer(0.16, k.glow(400, 160, 300, "#a78cff", 0.4));
    for (let i = 0; i < 16; i++) { const x = i % 2 ? between(rand, -20, 200) : between(rand, 600, 820); k.live(`<g class="bob${i % 3 ? " alt" : ""}">${page(x, between(rand, 10, 280), between(rand, 0.8, 1.4), rand() * 80 - 40)}</g>`); }
    k.layer(0.4, "");

    // The Ledger itself: every name in England, and one word struck through.
    const leaf = dir => `M400 112C${400 + dir * 58} 88 ${400 + dir * 150} 92 ${400 + dir * 216} 114L${400 + dir * 222} 260C${400 + dir * 150} 238 ${400 + dir * 58} 236 400 262Z`;
    k.light(400, 170, 200, "#ffe6b8", { cls: "breathe", opacity: 0.35, strength: 1.2 });
    let front = ellipse(400, 292, 250, 14, "#000", 'opacity="0.5" filter="url(#fx-soft9)"') + texPath("M164 116L156 276Q280 258 400 286Q520 258 644 276L636 116Z", "#5a2030", "stone") + stroke("M164 116L156 276Q280 258 400 286Q520 258 644 276L636 116", "#e0b659", 2.4) + [[164, 124], [636, 124], [162, 266], [638, 266]].map(([x, y]) => circle(x, y, 9, BRASS.base) + circle(x - 2, y - 2, 3.4, BRASS.hi)).join("");
    front += times(7, i => stroke(`M${178 - i * 1.6} ${262 + i * 1.8}C250 ${244 + i * 2} 340 ${242 + i * 2.4} 400 ${264 + i * 2.6}C460 ${242 + i * 2.4} 550 ${244 + i * 2} ${622 + i * 1.6} ${262 + i * 1.8}`, i % 2 ? "#a8936a" : "#f0e4c4", 1.6));
    front += texPath(leaf(-1), k.lin([[0, "#d9c79a"], [0.12, "#f8efd6"], [0.8, "#f2e6c6"], [1, "#a8936a"]], 0, 0, 1, 0), "paper") + texPath(leaf(1), k.lin([[0, "#a8936a"], [0.2, "#f2e6c6"], [0.88, "#f8efd6"], [1, "#d9c79a"]], 0, 0, 1, 0), "paper");
    const names = [["Alderton, J.", "baker"], ["Bright, S.", "dreamer"], ["Cole, W.", "sweep"], ["Hale, E.", "witness"], ["Marsh, T.", "lodger"], ["Molly, R.", "clerk"], ["Pryce, A.", "poet"], ["Quill, M.", "—"], ["Vane, A.", "kite"], ["Wren, C.", "bird"]];
    const rowY = i => 130 + i * 11.6;
    front += times(10, i => stroke(`M192 ${rowY(i) + 3}Q300 ${rowY(i) - 14} 388 ${rowY(i) + 5}M412 ${rowY(i) + 5}Q500 ${rowY(i) - 14} 608 ${rowY(i) + 3}`, "#8a7ab0", 0.6, 'opacity="0.6"')) + stroke("M318 103L320 244M480 103L478 244", "#c0504a", 0.7, 'opacity="0.6"');
    front += names.map(([n, what], i) => at(204, rowY(i) - 1, text(0, 0, n, { size: 9.4, fill: "#2a1d3a", extra: 'font-style="italic"' }), { rot: -3 }) + at(328, rowY(i) - 4.4, text(0, 0, what, { size: 8.6, fill: "#5a4a7a", extra: 'font-style="italic"' }), { rot: 3 })).join("");
    front += at(424, 128, text(0, 0, "Concepts, Common & Uncommon", { size: 8.6, fill: "#5a4a7a" }), { rot: -2 }) + [["PARASOL", 146], ["PATIENCE", 163], ["PIRATE", 189], ["PORRIDGE", 212], ["PROMISE", 229]].map(([w, y]) => at(428, y, text(0, 0, w, { size: w === "PIRATE" ? 21 : 11.5, fill: "#2a1d10", extra: 'font-weight="bold"' }), { rot: -2 })).join("");
    k.live(`<g class="shimmer">${stroke("M420 185Q470 176 528 180", "#c0202c", 3.4)}${stroke("M424 189Q472 180 522 184", "#c0202c", 1.4, 'opacity="0.7"')}${path("M524 182q5 8 2 16q-5 -6 -2 -16Z", "#c0202c")}</g>`);
    front += path("M400 112C396 160 396 216 400 262C404 216 404 160 400 112Z", "#5a4222", 'opacity="0.7"') + path("M386 108L392 292L400 282L406 294L402 110Z", "#8a2248") + stroke("M388 112L394 288", "#ff9ab4", 0.8, 'opacity="0.6"');
    k.layer(0.55, front);
    k.live(`<g class="bob">${at(588, 118, path("M0 0C10 -30 40 -70 92 -100C92 -66 60 -26 10 -6Z", "#efe6ff") + path("M0 0C26 -36 56 -66 92 -100C92 -66 60 -26 10 -6Z", "#8a7ac0", 'opacity="0.6"') + stroke("M-10 14Q26 -34 91 -99", "#4a3a78", 1.4) + times(9, i => line(12 + i * 8, -10 - i * 9, 24 + i * 7, -9 - i * 7.6, "#6a5a9a", 0.7)))}</g>`);
    k.layer(0.72, mist(k, 250, 100, "#8a74e0", 0.35));
    return k.finish({ fog: "#9a86f0", density: 0.55, aurora: 0.5 });
}

// One picture per ending. Each draws into the card's window (x 22-178, y 44-270)
// and borrows the stage's props, people and scenery, scaled to fit.
import { rng, between, times } from "../random.js";
import { rect, path, poly, stroke, line, circle, ellipse, text, at, texPath, texRect, r1 } from "../svg.js";
import { skyFill, starfield, moon, cloudBank, sea, tree, nebula } from "../nature.js";
import { wall, floor, bricks, archD, curtain, rooftops, archWindow } from "../architecture.js";
import { bookshelf, bookStack, openBook, candle, desk, quill, inkwell, chalkboard, projection, papers, glyphs, waxSeal, clockFace, gaslamp, CHALK, BRASS } from "../props.js";
import { person } from "../figures.js";
import { ship } from "../ship.js";
import { profile } from "../portraits/anatomy.js";
import { molly, pip } from "../portraits/cast.js";

const FACE = profile();
const box = (k, stops) => rect(22, 44, 156, 226, k.lin(stops));
/** Seas and stars are animated on stage; on a card they are painted in place. */
const water = (k, ...args) => { sea(k, ...args); return k.takeLive(); };
const stars = (k, ...args) => starfield(k, ...args) + k.takeLive();
const glow = (k, x, y, r, color, o = 0.7) => k.glow(x, y, r, color, o);

/** A face made of light, turned left or right. */
const spirit = (k, x, y, s, color, flip = false) => at(x, y, path(FACE, k.lin([[0, color, 1], [0.5, color, 0.75], [1, color, 0.1]], 0.9, 0, 0, 0.5)) + path(FACE, "url(#tex-hatch-light)", 'opacity="0.5"') + stroke(FACE, "#fff", 2, 'opacity="0.85"') + stroke("M122 102Q131 94 140 98M119 91Q131 84 144 88M154 140Q147 142 139 139", "#fff", 1.4, 'opacity="0.7"'), { s, flip });

const sparks = (seed, n, x0, x1, y0, y1, color) => { const rand = rng(seed); return times(n, () => circle(between(rand, x0, x1), between(rand, y0, y1), between(rand, 0.5, 1.7), color, `opacity="${r1(between(rand, 0.4, 1))}"`)); };

function pirate_life(k) {
    const waves = water(k, 222, 262, { rows: 4, far: "#4a3aa0", near: "#0b0628", crest: "#c9b8ff", seed: 2, glitter: { x: 100, w: 40, color: "#fff0d0" } });
    return skyFill(k, [[0, "#150e44"], [0.5, "#4a2f8e"], [0.8, "#c86a90"]]) + nebula(k, "M0 70Q80 30 200 90V150Q90 110 0 150Z", "#ff6fc4", "#4f7aff", 0.5) + stars(k, 7, 60, { y1: 170, scale: 0.8 }) + moon(k, 100, 82, 17, { haloR: 3 }) + k.takeLive() + glow(k, 100, 146, 60, "#fff0d0", 0.6)
        + waves + spirit(k, -25, 82, 0.72, "#7a4ff0") + spirit(k, 225, 82, 0.72, "#f0a040", true) + stroke("M91 170C96 162 104 178 109 170M91 178C96 170 104 186 109 178", "#fff", 0.9, 'opacity="0.7"') + ship(k, 100, 244, 0.2);
}

function peaceful_merger(k) {
    const river = (d, c0, c1) => path(d, k.lin([[0, c1], [1, c0]]));
    return skyFill(k, [[0, "#5a3a86"], [0.32, "#e8907a"], [0.46, "#ffd9a0"], [1, "#4a3a5a"]]) + glow(k, 100, 128, 90, "#fff0c0", 0.9) + circle(100, 126, 19, "#fffbe8") + cloudBank(k, 3, 14, 96, 90, 20, { top: "#ffc9a0", bottom: "#b0607a", opacity: 0.7 }) + cloudBank(k, 4, 108, 84, 84, 18, { top: "#ffd6b0", bottom: "#b0607a", opacity: 0.6 })
        + texPath("M10 150L48 118L72 140L96 128L128 142L156 112L190 148V180H10Z", "#8a5a86", "stone") + stroke("M10 150L48 118L72 140L96 128L128 142L156 112L190 148", "#ffd9b0", 1, 'opacity="0.7"') + texPath("M10 160Q60 142 100 154Q150 142 190 160V280H10Z", "#4a6a4e", "cloth") + texPath("M10 200Q50 180 84 206Q100 216 118 204Q150 182 190 202V280H10Z", "#2c4a3c", "cloth")
        + river("M104 148C96 160 110 168 98 182C92 192 90 200 78 212C62 228 46 244 34 276H78C80 250 92 232 102 214C110 202 108 192 106 184C116 170 100 160 108 148Z", "#2fb8e8", "#d6c8ff") + river("M106 184C112 196 122 204 134 214C152 230 164 248 170 276H124C120 250 112 234 102 214C98 200 100 192 106 184Z", "#e8a83a", "#d6c8ff")
        + stroke("M97 184Q93 198 84 210M80 218Q68 230 60 244M86 222Q72 238 66 256M52 256l-7 14M111 194Q117 204 126 212M130 222Q144 234 150 250M112 218Q122 232 126 250M138 254l5 14", "#fff", 1.1, 'opacity="0.65"') + tree(5, 40, 214, 62, { color: "#1c2230", hi: "#ffd0a0", leaves: ["#7fd0c8", "#b8f0e0", "#4a9a98"] }) + tree(8, 162, 214, 60, { color: "#1c2230", hi: "#ffd0a0", leaves: ["#f0b04a", "#ffe09a", "#c8782a"] });
}

function approved_psychic(k) {
    const bars = times(11, i => { const t = i / 10 * 2 - 1, x = 100 + t * 46; return stroke(`M100 84Q${r1(100 + t * 52)} 92 ${r1(x)} 134V222`, BRASS.base, 2) + stroke(`M100 84Q${r1(100 + t * 52)} 92 ${r1(x)} 134V222`, BRASS.hi, 0.6); });
    return wall(k, { top: "#5a3024", bottom: "#1a0c0a" }) + times(6, r => times(5, c => at(32 + c * 34 + (r % 2) * 17, 60 + r * 36, path("M0 -9C5 -4 5 4 0 9C-5 4 -5 -4 0 -9ZM-9 0C-5 -3 -3 -3 0 0C-3 3 -5 3 -9 0ZM9 0C5 -3 3 -3 0 0C3 3 5 3 9 0Z", "#c98a5a", 'opacity="0.22"'))))
        + curtain(k, 12, 34, 44, 250, { color: "#6a1c26", gather: 1 }) + curtain(k, 144, 34, 44, 250, { color: "#6a1c26", gather: -1 }) + stroke("M100 44V74", BRASS.base, 2) + circle(100, 78, 5, "none", `stroke="${BRASS.hi}" stroke-width="2"`)
        + glow(k, 100, 172, 66, "#f0cf7a", 0.65) + projection(k, "cube", 100, 172, 25, "#ffe6a0", { fill: 0.3, w: 2 }) + bars + [134, 178].map(y => stroke(`M54 ${y}Q100 ${y + 10} 146 ${y}`, BRASS.base, 2.6) + stroke(`M54 ${y - 0.6}Q100 ${y + 9.4} 146 ${y - 0.6}`, BRASS.hi, 0.8)).join("") + texPath("M48 220Q100 234 152 220V230Q100 246 48 230Z", BRASS.base, "wood") + stroke("M48 220Q100 234 152 220", BRASS.hi, 1.3)
        + texRect(22, 246, 156, 30, "#3a2012", "wood") + rect(22, 246, 156, 1.4, "#d0905a") + at(62, 258, rect(-24, -9, 48, 17, "#f4e8c8") + text(0, 3, "APPROVED", { size: 6.6, fill: "#a3262b", anchor: "middle", extra: 'font-weight="bold"' }) + rect(-21, -6.4, 42, 12, "none", 'stroke="#a3262b" stroke-width="0.9"'), { rot: -5 }) + waxSeal(136, 256, 7);
}

function teacher_ending(k) {
    return wall(k, { top: "#3f5a50", bottom: "#16241f" }) + chalkboard(k, 4, 34, 62, 132, 92, text(100, 84, "Lesson the First", { size: 11, fill: CHALK, anchor: "middle", extra: 'font-style="italic"' }) + stroke("M60 90H140", CHALK, 0.8) + projection(k, "hat", 100, 118, 22, CHALK, { fill: 0.08 }) + text(142, 146, "?", { size: 13, fill: CHALK }))
        + bookshelf(k, 5, 22, 168, 34, 104, { shelves: 4 }) + bookshelf(k, 6, 146, 168, 34, 104, { shelves: 4 }) + person(100, 236, 74, { coat: "#4a3a6a", hair: "#3a2418", held: "" }) + desk(k, 40, 214, 120, 66) + bookStack(k, 4, 50, 214, 4, 0.55) + candle(k, 78, 214, 0.7) + inkwell(k, 132, 214, 0.55) + quill(133, 206, 0.5) + openBook(k, 104, 214, 34) + circle(146, 209, 4.6, "#c0302c") + circle(144.6, 207.4, 1.4, "#ff9a8a") + stroke("M146 205q1 -3 3 -4", "#3a5a2a", 1);
}

function friends_ending(k) {
    const deck = "M10 232Q100 128 190 232V250Q100 152 10 250Z";
    const waves = water(k, 236, 266, { rows: 3, far: "#5a4a8a", near: "#120c30", crest: "#ffd6b0", seed: 9, glitter: { x: 100, w: 40, color: "#ffe6c0" } });
    return skyFill(k, [[0, "#1f1650"], [0.4, "#8a4a86"], [0.7, "#f0a070"]]) + stars(k, 3, 34, { x0: 90, x1: 190, y1: 130, scale: 0.8 }) + moon(k, 150, 78, 13, { haloR: 3 }) + rooftops(k, 11, 200, 10, 84, { color: "#3a2438", edge: "#ffb88a", minH: 14, maxH: 44, base: 262 }) + tree(13, 160, 206, 72, { color: "#241844", hi: "#c9b8ff", leaves: ["#ff8fcf", "#ffc9e6", "#c98fff"] })
        + waves + glow(k, 100, 162, 54, "#ffe0a0", 0.65) + texPath(deck + "M10 250Q100 152 190 250V280H164V250Q100 186 36 250V280H10Z", "#6a5878", "stone", 1) + times(17, i => { const t = i / 16, x = 10 + 180 * t, y = 232 - 208 * t * (1 - t); return line(x, y, x + (x - 100) * 0.03, y + 17, "#1a1024", 1); }) + stroke("M10 232Q100 128 190 232", "#ffd9b0", 1.8) + times(15, i => { const t = 0.06 + i * 0.063, x = 10 + 180 * t, y = 232 - 208 * t * (1 - t); return rect(x - 1.4, y - 9, 2.8, 9, "#4a3c58"); }) + stroke("M10 223Q100 119 190 223", "#4a3c58", 3) + stroke("M10 222Q100 118 190 222", "#ffd9b0", 0.8)
        + person(84, 178, 46, { coat: "#3a4a7a", hair: "#5a3018" }) + person(116, 178, 46, { hat: "tricorn", coat: "#6a3ac0", flip: true, rim: "#c9b8ff" }) + stroke("M91 157L109 157", "#ffe6c0", 2.2) + gaslamp(k, 40, 168, 0.42, { post: 60, glowR: 40 });
}

function informant(k) {
    return wall(k, { top: "#3a3026", bottom: "#120c08" }) + archWindow(k, 8, 96, 56, 66, 118, { rain: true, sky: ["#4a5a7a", "#141a2c"] }) + `<g opacity="0.55">${at(16, 64, molly(k), { s: 0.56 })}</g>` + rect(22, 44, 110, 160, k.lin([[0, "#120c08", 0], [1, "#120c08", 0.92]])) + path("M94 120q6 11 0 16q-6 -5 0 -16Z", "#bfe4ff", 'opacity="0.9"')
        + desk(k, 14, 204, 172, 76, { wood: "#4a2c18" }) + ellipse(100, 214, 62, 12, "#000", 'opacity="0.5" filter="url(#fx-soft4)"') + openBook(k, 92, 222, 104, { rows: 9 }) + candle(k, 158, 204, 1) + inkwell(k, 146, 224, 0.8) + quill(112, 210, 0.95, { rot: 8 }) + waxSeal(58, 212, 5.4) + text(118, 218, "I saw", { size: 6, fill: "#2a1d10", extra: 'font-style="italic"' });
}

function silenced(k) {
    const iron = k.lin([[0, "#e0e6ee"], [0.35, "#8a929e"], [0.7, "#3c424c"], [1, "#7c8490"]]);
    return bricks(6, 14, 40, 172, 236, { tones: ["#5a646e", "#525c66", "#626c76", "#4c555f"], mortar: "#22282e", bw: 24, bh: 12 }) + k.shade(22, 44, 156, 226, "down", 0.6) + texRect(74, 58, 52, 40, "#9ab0c8", "cloud") + times(5, i => rect(78 + i * 10, 56, 3, 44, "#22282e")) + stroke("M74 58H126V98H74Z", "#22282e", 4) + poly([[78, 98], [122, 98], [160, 270], [40, 270]], "#cfe0f4", 'opacity="0.13"')
        + texRect(22, 214, 156, 60, "#4a525c", "stone") + rect(22, 214, 156, 1.4, "#c0ccd8", 'opacity="0.7"') + ellipse(100, 226, 68, 12, "#000", 'opacity="0.55" filter="url(#fx-soft4)"')
        + ellipse(100, 172, 60, 23, "none", 'stroke="#20242c" stroke-width="22"') + ellipse(100, 172, 60, 23, "none", `stroke="${iron}" stroke-width="18"`) + path("M40 172A60 23 0 0 0 160 172V194A60 25 0 0 1 40 194Z", iron) + path("M40 172A60 23 0 0 0 160 172V194A60 25 0 0 1 40 194Z", "url(#tex-stone)") + stroke("M40 172A60 23 0 0 0 160 172", "#f4f8fc", 1.4) + stroke("M40 194A60 25 0 0 0 160 194", "#14181e", 2)
        + times(8, i => { const a = Math.PI * (0.14 + i * 0.103), x = 100 + Math.cos(a) * 60, y = 183 + Math.sin(a) * 24; return Math.abs(x - 100) < 17 ? "" : text(x, y + 5, "ᚾᛁᛖᛏᚺᛚᛋᚦ"[i], { size: 12, fill: "#a8ecff", anchor: "middle" }); }) + times(5, i => circle(52 + i * 24, 156 - (i === 2 ? 4 : i % 4 ? 2 : -2), 1.8, "#f4f8fc"))
        + at(100, 216, path("M-8 -14V-24Q0 -37 8 -24V-14", "none", 'stroke="#aab2be" stroke-width="4.4"') + texRect(-15, -16, 30, 27, "#8a929e", "stone") + rect(-15, -16, 30, 1.8, "#f4f8fc") + circle(0, -5, 3.4, "#14181e") + path("M-1.6 -5L-3 5H3L1.6 -5Z", "#14181e") + [[-11, -12], [11, -12], [-11, 7], [11, 7]].map(([x, y]) => circle(x, y, 1.5, "#f4f8fc")).join(""))
        + stroke("M84 156C78 136 96 130 88 112C82 98 96 92 92 78M112 154C120 138 104 128 114 112", "#b9a0ff", 2.6, 'opacity="0.55" filter="url(#fx-soft2)"') + stroke("M84 156C78 136 96 130 88 112C82 98 96 92 92 78", "#e6dcff", 0.9, 'opacity="0.6"');
}

function ritual_consumed(k) {
    const mask = "M58 104Q100 74 142 104Q152 152 128 188Q112 212 100 218Q88 212 72 188Q48 152 58 104Z";
    return box(k, [[0, "#2a0f3a"], [1, "#07030c"]]) + glow(k, 100, 146, 110, "#a03a9a", 0.7) + `<g opacity="0.42">${at(-2, 40, molly(k), { s: 0.98 })}</g>` + ellipse(100, 250, 82, 17, "none", 'stroke="#c99aff" stroke-width="1.4"') + ellipse(100, 250, 70, 14, "none", 'stroke="#c99aff" stroke-width="0.7"') + times(12, i => text(100 + Math.cos(i * 0.524) * 76, 253 + Math.sin(i * 0.524) * 15.5, "ᚱᛟᚷᛖᚱᛗ"[i % 6], { size: 8, fill: "#e6ccff", anchor: "middle" }))
        + path(mask, "#000", 'opacity="0.6" filter="url(#fx-soft9)"') + texPath(mask, k.lin([[0, "#fff8ff"], [0.55, "#d8c8e2"], [1, "#6a4a80"]], 1, 0, 0, 1), "paper") + path("M58 104Q48 152 72 188Q88 212 100 218V88Q76 92 58 104Z", "url(#tex-hatch)", 'opacity="0.4"') + [[80, -1], [120, 1]].map(([x, d]) => path(`M${x - 16} 134Q${x} ${120} ${x + 16} 134Q${x} ${148} ${x - 16} 134Z`, "#0a0410") + ellipse(x, 134, 5, 5.6, "#c86aff") + ellipse(x, 134, 2.2, 2.6, "#fff") + stroke(`M${x - 17 * d} ${116}Q${x} ${106} ${x + 18 * d} 120`, "#5a3a6a", 2.4)).join("")
        + stroke("M100 128Q94 158 92 164Q100 170 108 164", "#7a5a8a", 1.6) + path("M82 186Q100 174 118 186Q100 192 82 186Z", "#4a1838") + stroke("M82 186Q100 180 118 186", "#14060e", 1.3) + stroke("M104 86L96 106L108 122L99 140M96 106L84 112M108 122L122 124L130 112M99 140L106 158L98 172M106 158L122 164L134 156M84 112L76 104", "#1c0a24", 2) + stroke("M104 86L96 106L108 122L99 140M108 122L122 124M99 140L106 158L98 172M106 158L122 164", "#e09aff", 0.7)
        + path("M132 156L142 150L146 166L136 172Z", "#efe4f4") + path("M134 176L141 180L136 188Z", "#d8c8e2") + candle(k, 40, 256, 0.9, { holder: false, wax: "#e6dcf4" }) + candle(k, 160, 256, 0.9, { holder: false, wax: "#e6dcf4" }) + candle(k, 58, 264, 0.8, { holder: false, wax: "#e6dcf4" }) + candle(k, 144, 264, 0.8, { holder: false, wax: "#e6dcf4" });
}

function three_day_weekend(k) {
    const waves = water(k, 226, 262, { rows: 3, far: "#b0607a", near: "#3a1c50", crest: "#ffe0b0", seed: 6, glitter: { x: 100, w: 46, color: "#fff0c8" } });
    const page = "M52 92H148V188L140 182L132 192L122 183L112 194L101 184L90 195L80 185L70 193L60 184L52 190Z";
    return skyFill(k, [[0, "#6a3a86"], [0.45, "#f08a70"], [0.72, "#ffd890"]]) + glow(k, 100, 224, 80, "#fff0b8", 0.8) + circle(100, 226, 22, "#fffbe0") + cloudBank(k, 12, 16, 176, 60, 18, { top: "#ffe0b0", bottom: "#c0607a", opacity: 0.8 }) + cloudBank(k, 13, 128, 164, 64, 18, { top: "#ffe0b0", bottom: "#c0607a", opacity: 0.8 })
        + waves + at(0, 0, path(page, "#000", 'opacity="0.35" filter="url(#fx-soft4)" transform="translate(3 5)"') + texPath(page, "#fbf2d8", "paper") + texRect(52, 84, 96, 27, "#a3262b", "cloth") + rect(52, 84, 96, 1.6, "#ff9a8a") + text(100, 103, "MONDAY", { size: 16, fill: "#fff2d8", anchor: "middle", extra: 'font-weight="bold" letter-spacing="1"' }) + [66, 100, 134].map(x => circle(x, 86, 3, "#2a120c") + stroke(`M${x} 86V78`, BRASS.hi, 2.2)).join("") + text(100, 166, "?", { size: 56, fill: "#3a2412", anchor: "middle", extra: 'opacity="0.42" font-weight="bold"' }) + stroke("M62 122L138 176M138 122L62 176", "#a3262b", 3, 'opacity="0.7"') + stroke(page, "#8a6a3a", 0.8), { rot: 0 })
        + at(100, 82, path("M-20 -4C-20 -22 -8 -28 2 -27C14 -26 20 -16 20 -4Z", "#1b1624") + texPath("M-46 -8C-34 -14 -26 -22 -12 -20C0 -18 10 -18 22 -21C32 -22 40 -14 48 -5C38 2 30 2 24 0C8 -6 -10 -4 -24 6C-34 6 -42 0 -46 -8Z", "#2c2438", "cloth") + stroke("M-46 -8C-34 -14 -26 -22 -12 -20C0 -18 10 -18 22 -21C32 -22 40 -14 48 -5", BRASS.hi, 1.5) + circle(3, -11, 3.4, "#fff") + circle(1.9, -11.4, 0.9, "#120a20") + circle(4.4, -11.4, 0.9, "#120a20"))
        + ship(k, 56, 236, 0.15) + clockFace(k, 152, 214, 13, { hour: 12, minute: 0 }) + stroke("M152 200V188Q140 180 144 168", BRASS.base, 1.2);
}

function vane_unbound(k) {
    return skyFill(k, [[0, "#4a86c8"], [0.45, "#a8d0ec"], [0.75, "#ffe6c0"]]) + cloudBank(k, 5, 10, 124, 96, 32, { top: "#fff", bottom: "#a8c4dc", opacity: 0.95 }) + cloudBank(k, 6, 104, 92, 92, 26, { top: "#fff", bottom: "#b8d0e4", opacity: 0.9 }) + cloudBank(k, 7, 90, 196, 110, 30, { top: "#fff4e0", bottom: "#d8c0b8", opacity: 0.9 }) + rooftops(k, 9, 236, 10, 190, { color: "#6a6a86", edge: "#fff0d8", minH: 10, maxH: 30, base: 280, litChance: 0 }) + texPath("M10 252Q60 226 104 246Q150 262 190 250V290H10Z", "#5a8a50", "cloth") + stroke("M10 252Q60 226 104 246Q150 262 190 250", "#e8ffc0", 1.4)
        + stroke("M118 138C108 164 128 178 108 196C94 210 82 212 71 217", "#5a2018", 1) + at(120, 94, poly([[0, -42], [28, -6], [0, 44], [-28, -6]], "#c8323a") + poly([[0, -42], [28, -6], [0, -6]], "#f0685c") + poly([[-28, -6], [0, -6], [0, 44]], "#8a1c28") + poly([[0, -42], [28, -6], [0, 44], [-28, -6]], "url(#tex-paper)") + stroke("M0 -42V44M-28 -6H28", "#3a0c10", 1.6) + stroke("M0 -42L28 -6L0 44L-28 -6Z", "#fff0d8", 1.1) + path("M-9 8Q0 18 9 8", "none", 'stroke="#fff0d8" stroke-width="1.6"') + circle(-8, -14, 2, "#fff0d8") + circle(8, -14, 2, "#fff0d8"), { rot: 14 })
        + [[113, 154], [117, 172], [110, 190]].map(([x, y], i) => at(x, y, path("M0 0L-8 -5V5ZM0 0L8 -5V5Z", i % 2 ? "#ffd98a" : "#e84a4a"), { rot: 24 * (i - 1) })).join("") + person(62, 252, 50, { coat: "#7a828c", skirt: true, hair: "#2a2c34", held: "" }) + stroke("M66 220L72 216", "#7a828c", 3) + stroke("M58 208C48 204 42 210 34 206M58 211C48 211 44 217 36 216", "#2a2c34", 1.8) + papers(3, 140, 256, 5, 40, { w: 14, h: 8 });
}

function lending_library(k) {
    return wall(k, { top: "#2a1d5c", bottom: "#120c30", texture: "stone" }) + bookshelf(k, 11, 18, 58, 42, 214, { shelves: 7, wood: "#3a2412", hi: "#a0703c" }) + bookshelf(k, 12, 140, 58, 42, 214, { shelves: 7, wood: "#3a2412", hi: "#a0703c" }) + path(archD(58, 52, 84, 230), "#4a3420") + path(archD(65, 60, 70, 220), k.lin([[0, "#ffe9b0"], [1, "#c8783a"]])) + stroke(archD(65, 60, 70, 220), "#ffe9b0", 1.4) + stroke("M100 60V188M65 96H135M65 134H135M78 70V188M122 70V188", "#5a3a1c", 1.8) + glow(k, 100, 128, 88, "#ffe6a0", 0.6)
        + projection(k, "cube", 82, 112, 10, "#8a6dff", { fill: 0.4 }) + projection(k, "sphere", 119, 90, 10, "#1f8ac0", { fill: 0.4 }) + `<g opacity="0.94">${at(73, 122, molly(k), { s: 0.33 })}</g>` + desk(k, 40, 206, 120, 74, { wood: "#5a3418" }) + bookStack(k, 9, 48, 206, 5, 0.55) + openBook(k, 116, 206, 32) + candle(k, 146, 206, 0.7) + at(82, 206, rect(-7, -4, 14, 4, "#3a3f48") + rect(-3, -13, 6, 9, "#6a7280") + circle(0, -15, 4.4, "#7a2f2a")) + at(100, 240, texRect(-36, -9, 72, 20, "#e8d8ac", "paper") + text(0, -0.4, "FINES", { size: 7.6, fill: "#2a1d10", anchor: "middle", extra: 'font-weight="bold"' }) + text(0, 7.4, "are terrifying", { size: 6.6, fill: "#5a3a20", anchor: "middle", extra: 'font-style="italic"' })) + glyphs(k, 15, 7, { x0: 34, x1: 166, y0: 66, y1: 180, colors: ["#d6c8ff", "#8a6dff"], sMin: 7, sMax: 13 });
}

function ledger_burned(k) {
    const flame = (s, c, o = 1, dx = 0) => at(100 + dx, 220, path("M-40 0C-52 -34 -22 -50 -30 -88C-10 -74 -8 -56 -4 -44C2 -72 18 -90 12 -126C38 -96 44 -64 40 -40C48 -46 50 -58 50 -66C62 -40 54 -14 42 0Z", c, `opacity="${o}"`), { s });
    return box(k, [[0, "#1c0806"], [0.6, "#5a1c0a"], [1, "#120403"]]) + glow(k, 100, 178, 130, "#ff8a30", 0.85) + stroke("M70 120C50 96 92 80 72 52M126 106C146 86 112 70 134 46", "#c8a090", 9, 'opacity="0.24" filter="url(#fx-soft4)"') + flame(1.12, "#a82a10", 0.9) + flame(0.94, "#e85a18", 1, 3) + flame(0.7, "#ffa02c", 1, -2) + flame(0.46, "#ffe07a", 1, 2) + flame(0.25, "#fffbe0", 1)
        + at(100, 232, texPath("M-72 -14C-48 -28 -16 -26 0 -10C16 -26 48 -28 72 -14L76 20C50 6 18 8 0 26C-18 8 -50 6 -76 20Z", "#3a1510", "stone") + texPath("M-66 -18C-44 -30 -16 -28 0 -12C16 -28 44 -30 66 -18L64 -8L68 2L62 12C44 2 18 4 0 20C-18 4 -44 2 -62 12L-67 4L-63 -6Z", k.lin([[0, "#ffd98a"], [1, "#d08a4a"]]), "paper") + stroke("M-66 -18L-63 -6L-67 4L-62 12M66 -18L64 -8L68 2L62 12", "#1c0a06", 4) + stroke("M-64 -17L-61 -6L-65 4M64 -17L62 -8L66 2", "#ff7a20", 1.3) + stroke("M0 -12V20", "#6a3a1c", 1.4) + times(4, i => stroke(`M-54 ${-12 + i * 6}Q-26 ${-22 + i * 6} -8 ${-9 + i * 6}M54 ${-12 + i * 6}Q26 ${-22 + i * 6} 8 ${-9 + i * 6}`, "#5a2a14", 0.8, 'opacity="0.7"')) + text(30, 4, "PIRATE", { size: 9, fill: "#3a120a", anchor: "middle", extra: 'font-weight="bold"' }))
        + [[52, 92, -30], [146, 84, 24], [128, 128, 50]].map(([x, y, rot]) => at(x, y, path("M-9 -11L8 -12L10 6L4 12L-3 8L-10 12Z", "#e8b878") + stroke("M10 6L4 12L-3 8L-10 12", "#ff7a20", 2) + stroke("M-6 -6H6M-6 -2H7M-6 2H4", "#5a2a14", 0.7), { rot, s: 0.9 })).join("") + sparks(4, 46, 28, 172, 52, 206, "#ffd070");
}

function exposed(k) {
    const column = (x, y, n, w) => times(n, i => line(x, y + i * 4, x + (i % 5 === 4 ? w * 0.6 : w), y + i * 4, "#2a2620", 1.1, 'opacity="0.62"'));
    const sheet = (rot, dx, dy) => at(100 + dx, 156 + dy, rect(-58, -86, 116, 172, "#000", 'opacity="0.35" filter="url(#fx-soft4)"') + texRect(-58, -86, 116, 172, "#f6efdc", "paper"), { rot });
    return texRect(14, 40, 172, 240, "#5a3a20", "wood") + sheet(9, 5, 3) + sheet(-10, -4, 4) + sheet(3, 2, 2) + at(100, 154, texRect(-60, -88, 120, 176, "#fbf5e4", "paper") + text(0, -70, "THE TIMES", { size: 18, fill: "#17120c", anchor: "middle", extra: 'font-weight="bold"' }) + stroke("M-54 -64H54M-54 -53H54", "#17120c", 0.9) + text(0, -56, "LONDON · TUESDAY · ONE PENNY", { size: 5, fill: "#17120c", anchor: "middle" }) + text(0, -39, "THE BOARD'S", { size: 14, fill: "#17120c", anchor: "middle", extra: 'font-weight="bold"' }) + text(0, -25, "SECRET WARD", { size: 14, fill: "#17120c", anchor: "middle", extra: 'font-weight="bold"' }) + text(0, -16, "The Hollow Ones Were Made", { size: 7, fill: "#17120c", anchor: "middle", extra: 'font-style="italic"' })
        + at(0, 0, rect(-54, -10, 66, 46, "#d8ccb0") + poly([[-46, 30], [-46, 6], [-21, -5], [4, 6], [4, 30]], "#4a4438") + times(5, i => rect(-42 + i * 9.4, 10, 5, 8, "#f6efdc") + rect(-42 + i * 9.4, 21, 5, 9, i === 2 ? "#17120c" : "#f6efdc")) + rect(-54, 30, 66, 6, "#6a6250") + rect(-54, -10, 66, 46, "url(#tex-hatch)", 'opacity="0.55"') + stroke("M-54 -10H12V36H-54Z", "#17120c", 0.9)) + column(18, -8, 23, 36) + column(-54, 44, 10, 31) + column(-18, 44, 10, 31) + rect(18, 60 + 24 - 8, 36, 1, "#17120c"), { rot: -4 })
        + circle(152, 236, 15, "none", 'stroke="#6a3a18" stroke-width="2.4" opacity="0.5"') + at(144, 226, stroke("M-26 26L20 -20", "#1a120a", 7) + circle(26, -26, 16, "#dff0ff", 'opacity="0.35"') + circle(26, -26, 16, "none", `stroke="${BRASS.base}" stroke-width="4"`) + stroke("M16 -34A13 13 0 0 1 28 -39", "#fff", 2.4, 'opacity="0.8"'), { s: 0.95 });
}

function hollow(k) {
    return wall(k, { top: "#b8c8c0", bottom: "#4a5a54" }) + times(11, i => line(22 + i * 15.6, 44, 22 + i * 15.6, 226, "#5a6c64", 0.8, 'opacity="0.6"')) + times(12, i => line(22, 44 + i * 15.6, 178, 44 + i * 15.6, "#5a6c64", 0.8, 'opacity="0.6"')) + archWindow(k, 3, 98, 58, 60, 104, { sky: ["#eaf4f8", "#a8bcc0"], frame: "#3a4844", stone: "#7a8a84", stoneHi: "#dce8e2" }) + times(5, i => rect(103 + i * 12, 66, 2.6, 94, "#2a3632")) + poly([[98, 160], [158, 160], [120, 270], [16, 270]], "#fff", 'opacity="0.2"')
        + floor(k, 226, 290, { kind: "flags", near: "#4a5a54", far: "#6a7c74", shine: "#eef8f4", seam: "#26302c" }) + at(8, 82, path(FACE, "#e8f2ee", 'opacity="0.16"') + `<g filter="url(#fx-chalk)">${stroke(FACE, "#16201c", 3.4)}${stroke(FACE, "#fff", 1.2, 'transform="translate(1.6 1)" stroke-dasharray="26 8"')}${stroke("M122 102Q131 97 140 101M154 140Q147 141 139 140.4M91 97C84 93 78 99 80 108C82 118 87 127 92 125", "#16201c", 1.8)}</g>` + path("M66 96C76 76 110 70 126 84C118 102 116 128 104 146C88 154 70 140 64 122Z", "#0c1412", 'opacity="0.72" filter="url(#fx-soft2)"') + stroke("M86 92L92 132M100 92L98 128", "#fff", 0.8, 'opacity="0.3"'), { s: 0.84 })
        + sparks(12, 26, 96, 150, 90, 190, "#fff") + at(150, 246, rect(-20, -14, 40, 4, "#dce8e2") + stroke("M-17 -10V14M17 -10V14", "#dce8e2", 2.6) + rect(-8, -23, 13, 9, "#fff"));
}

function pips_teacher(k) {
    return wall(k, { top: "#33463f", bottom: "#121c18" }) + chalkboard(k, 7, 32, 58, 136, 96, text(100, 80, "Not a cube.", { size: 13, fill: CHALK, anchor: "middle", extra: 'font-style="italic"' }) + at(62, 116, stroke("M-15 12C-20 0 -10 -8 0 -8C10 -8 20 0 15 12ZM-9 -7A5 5 0 1 1 1 -8M1 -8A5 5 0 1 1 10 -6M-8 4Q0 9 8 4M-15 12L-21 14M15 12L21 14", "#a8f0a0", 1.7)) + at(136, 116, stroke("M-14 -4L0 -11L14 -4L0 3ZM-14 -4V12L0 19V3M14 -4V12L0 19", CHALK, 1.1, 'opacity="0.6"') + stroke("M-18 -12L18 20M18 -12L-18 20", "#ff8a80", 2.4)))
        + glow(k, 100, 214, 78, "#7bd389", 0.45) + at(39, 126, pip(k), { s: 0.62 }) + projection(k, "sphere", 160, 178, 10, "#a8f0a0", { fill: 0.25 }) + projection(k, "hat", 40, 178, 11, "#ffe0a0", { fill: 0.25 });
}

function brass_bird(k) {
    const wing = flip => at(100, 150, times(7, i => at(0, 0, path("M0 0C26 -16 60 -20 86 -8C62 6 28 10 0 6Z", i % 2 ? BRASS.base : "#e0b24a") + stroke("M4 1Q44 -10 84 -8", BRASS.hi, 1) + stroke("M0 0C26 -16 60 -20 86 -8C62 6 28 10 0 6Z", "#4a300a", 0.7), { rot: -66 + i * 13, s: 0.92 - i * 0.05 })) + times(5, i => at(0, 0, path("M0 0C14 -9 30 -10 42 -3C30 5 14 6 0 4Z", BRASS.hi) + stroke("M0 0C14 -9 30 -10 42 -3C30 5 14 6 0 4Z", "#6a4a10", 0.6), { rot: -60 + i * 16 })), { flip });
    const gear = (x, y, r) => at(x, y, times(10, i => at(0, 0, rect(-1.5, -r - 2, 3, 4, "#8a5c18"), { rot: i * 36 })) + circle(0, 0, r, "#8a5c18") + circle(0, 0, r * 0.68, BRASS.hi) + circle(0, 0, r * 0.3, "#3a2408"));
    return box(k, [[0, "#2a1c40"], [0.6, "#4a2c1c"], [1, "#140a06"]]) + times(18, i => at(100, 146, poly([[-3, -40], [3, -40], [9, -170], [-9, -170]], "#ffe0a0", 'opacity="0.1"'), { rot: i * 20 })) + glow(k, 100, 146, 104, "#ffd98a", 0.85) + stars(k, 8, 26, { x0: 20, x1: 180, y0: 48, y1: 130, scale: 0.7 }) + wing(true) + wing(false)
        + path("M88 176L74 226L88 216L100 232L112 216L126 226L112 176Z", "#a87c24") + stroke("M92 180L82 216M100 182V226M108 180L118 216", BRASS.hi, 1.2) + ellipse(100, 160, 21, 28, k.rad([[0, "#ffe9a8"], [0.55, BRASS.base], [1, "#5a3a0c"]], 0.38, 0.32, 0.75)) + times(5, r => times(5, c => stroke(`M${86 + c * 6} ${144 + r * 8}q3 4 6 0`, "#6a4410", 0.8))) + circle(100, 166, 11, "#1c1006") + gear(97, 164, 5.4) + gear(105, 171, 4) + circle(100, 166, 11, "none", `stroke="${BRASS.hi}" stroke-width="1.6"`)
        + circle(101, 124, 14, k.rad([[0, "#fff0b8"], [0.6, BRASS.base], [1, "#5a3a0c"]], 0.38, 0.32, 0.75)) + path("M113 120L129 125L113 130Z", "#8a5c18") + stroke("M113 125H127", "#3a2408", 0.9) + circle(106, 121, 4, "#120a04") + circle(106, 121, 4, "none", `stroke="${BRASS.hi}" stroke-width="1"`) + circle(107, 119.8, 1.4, "#fff") + stroke("M96 111Q92 100 84 98M100 110Q100 98 94 92M104 111Q108 100 104 92", BRASS.hi, 1.8) + stroke("M93 186L90 200L84 203M90 200L92 205M107 186L110 200L116 203M110 200L108 205", "#c8962c", 2)
        + texPath("M22 206C60 200 140 200 178 206V280H22Z", "#5a3a22", "cloth") + k.shade(22, 206, 156, 70, "down", 0.6) + stroke("M22 206C60 200 140 200 178 206", "#e0a870", 1.3) + text(100, 250, "Tuppence", { size: 17, fill: "#ffe6a8", anchor: "middle", extra: 'font-style="italic"' }) + sparks(6, 30, 30, 170, 60, 200, "#ffe6a0");
}

function true_ending(k) {
    const fleet = [[54, 128, 0.12], [146, 122, 0.12], [100, 142, 0.17], [76, 92, 0.09], [128, 86, 0.09], [42, 86, 0.07], [160, 78, 0.07], [100, 66, 0.06]];
    return skyFill(k, [[0, "#0d0834"], [0.5, "#3f2a86"], [0.85, "#a0508a"]]) + nebula(k, "M10 60Q90 30 190 100V180Q90 120 10 170Z", "#ff8fd0", "#4f9aff", 0.55) + stars(k, 11, 80, { y1: 200, scale: 0.8, colors: ["#fff", "#ffe6c0"] }) + poly([[60, 206], [140, 206], [190, 40], [10, 40]], k.lin([[0, "#ffe6b0", 0], [1, "#ffe6b0", 0.55]])) + glow(k, 100, 200, 92, "#ffe6b0", 0.85)
        + stroke("M100 200C70 176 130 160 100 138C74 120 128 104 100 66", "#ffe6b0", 1.6, 'opacity="0.55"') + fleet.map(([x, y, s]) => ship(k, x, y, s)).join("") + glyphs(k, 6, 12, { x0: 30, x1: 170, y0: 56, y1: 190, colors: ["#ffe6a8", "#d6c8ff"], sMin: 6, sMax: 13 })
        + at(100, 224, texPath("M-76 -12C-50 -28 -16 -26 0 -8C16 -26 50 -28 76 -12L80 30C52 14 18 16 0 36C-18 16 -52 14 -80 30Z", "#5a2030", "stone") + stroke("M-76 -12L-80 30C-52 14 -18 16 0 36C18 16 52 14 80 30L76 -12", BRASS.hi, 1.3) + texPath("M-70 -16C-46 -30 -16 -28 0 -11C16 -28 46 -30 70 -16L73 22C48 8 18 10 0 29C-18 10 -48 8 -73 22Z", k.lin([[0, "#fffbe8"], [1, "#e8d09a"]]), "paper") + stroke("M0 -11V29", "#8a6a3a", 1.5) + times(5, i => stroke(`M-60 ${-9 + i * 6}Q-28 ${-20 + i * 6} -8 ${-6 + i * 6}M60 ${-9 + i * 6}Q28 ${-20 + i * 6} 8 ${-6 + i * 6}`, "#6a4a2a", 0.8, 'opacity="0.55"')))
        + spirit(k, 24, 186, 0.26, "#8a5cff") + spirit(k, 176, 186, 0.26, "#e8963a", true) + quill(104, 214, 0.6, { rot: 10, color: "#fff" });
}

/** Ending id → ribbon colour and picture. */
export const PICTURES = {
    pirate_life: { accent: "#5b3fd9", draw: pirate_life },
    peaceful_merger: { accent: "#7a5cf0", draw: peaceful_merger },
    approved_psychic: { accent: "#8a6a12", draw: approved_psychic },
    teacher_ending: { accent: "#2f6b4f", draw: teacher_ending },
    friends_ending: { accent: "#1f7fb0", draw: friends_ending },
    informant: { accent: "#6a4a2a", draw: informant },
    silenced: { accent: "#4a4f5c", draw: silenced },
    ritual_consumed: { accent: "#7a1f3a", draw: ritual_consumed },
    three_day_weekend: { accent: "#a0522d", draw: three_day_weekend },
    vane_unbound: { accent: "#9a1f24", draw: vane_unbound },
    lending_library: { accent: "#2f6b4f", draw: lending_library },
    ledger_burned: { accent: "#c0571f", draw: ledger_burned },
    exposed: { accent: "#2a2a2a", draw: exposed },
    hollow: { accent: "#4a5752", draw: hollow },
    pips_teacher: { accent: "#3a8a4a", draw: pips_teacher },
    brass_bird: { accent: "#8a6a12", draw: brass_bird },
    true_ending: { accent: "#b8860b", draw: true_ending }
};

// Neither the Board's nor Molly's: Grace's places, London, and the spaces between.
import { rng, lerp, between, times } from "../random.js";
import { rect, path, poly, line, stroke, circle, ellipse, text, at, texRect, texPath, texPoly, r1 } from "../svg.js";
import { makeKit } from "../kit.js";
import { wall, floor, archWindow, windowBeam, curtain, bricks, ladder, rooftops, cathedral, cobbles, framed, cornice, railings } from "../architecture.js";
import { gaslamp, candle, deskLamp, pendant, bookshelf, bookStack, openBook, papers, quill, inkwell, chalkboard, CHALK, armillary, globe, bottle, skull, hourglass, waxSeal, glyphs, projection, BRASS } from "../props.js";
import { skyFill, starfield, moon, cloudBank, nebula, sea, birds } from "../nature.js";
import { person } from "../figures.js";

const OAK = { wood: "#14282a", hi: "#5a8a80" };
const SEA_BOOKS = ["#2c5a54", "#3a6a5c", "#234a48", "#4a7a62", "#6a6a48", "#2a4a5a", "#5a4a3a"];

export function library() {
    const k = makeKit("li");
    let back = wall(k, { top: "#24504c", bottom: "#0b1c1d" });
    const moonlit = moon(k, 418, 58, 11, { haloR: 4 }) + cloudBank(k, 3, 350, 96, 110, 20, { top: "#cfeee4", bottom: "#4a8a80", opacity: 0.5 });
    back += archWindow(k, 7, 350, 14, 100, 160, { sky: ["#4f9088", "#1b3f42"], stone: "#1c3a39", stoneHi: "#79b5a6", frame: "#0a1718", glint: "#d6fff2", view: moonlit });
    windowBeam(k, 360, 150, 80, 170, 40, "#b6ffe9", 0.26);
    back += bookshelf(k, 1, -60, 34, 200, 178, { shelves: 6, ...OAK, colors: SEA_BOOKS, dim: 0.22 }) + bookshelf(k, 2, 146, 34, 182, 178, { shelves: 6, ...OAK, colors: SEA_BOOKS, dim: 0.22 }) + bookshelf(k, 3, 472, 34, 182, 178, { shelves: 6, ...OAK, colors: SEA_BOOKS, dim: 0.22 }) + bookshelf(k, 4, 660, 34, 200, 178, { shelves: 6, ...OAK, colors: SEA_BOOKS, dim: 0.22 });
    // Gallery rail above, with busts looking down.
    back += texRect(-60, 14, 400, 12, "#1c3a38", "wood") + texRect(460, 14, 400, 12, "#1c3a38", "wood") + times(60, i => { const x = -56 + i * 15; return x > 336 && x < 462 ? "" : rect(x, -6, 2.4, 20, "#2f5e58"); }) + rect(-60, -9, 400, 4, "#4a8a80") + rect(460, -9, 400, 4, "#4a8a80") + rect(-60, 14, 400, 1.2, "#8fd4c4", 'opacity="0.6"') + rect(460, 14, 400, 1.2, "#8fd4c4", 'opacity="0.6"');
    back += [330, 462].map((x, i) => at(x + 4, 212, `${rect(-9, -56, 18, 56, "#2f5a56")}${rect(-9, -56, 2, 56, "#8fd4c4", 'opacity="0.5"')}${rect(-12, -60, 24, 5, "#3c6e68")}${path("M-9 -60Q-10 -68 -4 -70V-75C-10 -82 -7 -93 1 -93C9 -93 10 -84 8 -80L10 -77L7 -76C7 -72 4 -71 3 -71V-69Q10 -68 9 -60Z", "#a9cfc4")}${path("M-9 -60Q-10 -68 -4 -70V-75C-10 -82 -7 -93 1 -93C-4 -86 -3 -74 1 -66Z", "#123", 'opacity="0.35"')}`, { flip: i === 1 })).join("");
    k.layer(0.1, back);

    let mid = floor(k, 212, 345, { near: "#1f3532", far: "#0c1a1a", shine: "#9fe8d4", gloss: 0.22, seam: "#040a0a" });
    mid += texPath("M250 224H550L640 330H160Z", "#1b4a4c", "cloth") + stroke("M262 230H538L618 322H182Z", "#c9a65a", 1.6, 'opacity="0.65"') + stroke("M272 236H528L596 314H204Z", "#c9a65a", 0.8, 'opacity="0.5"');
    mid += bookshelf(k, 11, -52, -14, 186, 320, { shelves: 7, wood: "#120d0a", hi: "#6a5238" }) + bookshelf(k, 12, 668, -14, 186, 320, { shelves: 7, wood: "#120d0a", hi: "#6a5238" });
    mid += [[100, "HUME"], [690, "LOCKE"]].map(([x, label]) => rect(x - 22, -8, 44, 11, BRASS.base, 'rx="1"') + text(x, 0.5, label, { size: 8, fill: "#1a0f05", anchor: "middle" })).join("");
    mid += ladder(158, -20, 226, 300, 30, { color: "#22140b", hi: "#9a6c3e" }) + pendant(k, 520, -40, 100, 1.25) + pendant(k, 280, -40, 82, 0.95);
    mid += globe(k, 610, 262, 26);
    k.layer(0.35, mid);

    let front = texRect(212, 236, 392, 13, "#4a3018", "wood") + rect(212, 236, 392, 1.6, "#f0b878", 'opacity="0.7"') + rect(222, 249, 372, 12, "#24150a") + [234, 562].map(x => texPath(`M${x} 261h18l-4 26q6 6 2 14l-2 44h-10l-2 -44q-4 -8 2 -14Z`, "#2e1c0e", "wood-v") + stroke(`M${x + 1} 262l4 26q-5 7 -1 14l1 40`, "#c08a54", 1, 'opacity="0.6"')).join("");
    front += deskLamp(k, 312, 236, 1.4) + bookStack(k, 21, 440, 236, 4, 0.95) + openBook(k, 530, 238, 92) + bookStack(k, 25, 250, 236, 2, 0.8) + candle(k, 392, 236, 0.9) + papers(4, 366, 233, 3, 22) + inkwell(k, 582, 237, 0.8) + quill(585, 224, 0.5);
    k.layer(0.75, front);
    return k.finish({ fog: "#8fd4c0", density: 0.45, shafts: [{ x: 400, y: 20, w: 90, reach: 280, slant: 40, color: "#a6ffe2", strength: 0.45 }] });
}

export function grace_hideout() {
    const k = makeKit("gh");
    let back = bricks(31, -60, -30, 920, 370) + k.shade(-60, -30, 920, 370, "down", 0.45);
    back += times(3, i => { const y = [6, 16, 28][i], c = ["#8a5a34", "#4a6a62", "#6a4a34"][i]; return rect(-60, y, 920, 7 - i, c) + rect(-60, y + 0.8, 920, 1.4, "#fff", 'opacity="0.3"') + rect(-60, y + 5 - i, 920, 1.6, "#000", 'opacity="0.4"') + times(6, j => rect(20 + j * 150 + i * 30, y - 1.5, 7, 10 - i, c) + rect(20 + j * 150 + i * 30, y - 1.5, 1.4, 10 - i, "#fff", 'opacity="0.35"')); });
    const work = stroke("M480 92a32 32 0 1 0 64 0a32 32 0 1 0 -64 0M512 92a32 32 0 1 0 64 0a32 32 0 1 0 -64 0", CHALK, 1.6) + text(494, 95, "R.M.", { size: 9, fill: CHALK, anchor: "middle" }) + text(562, 95, "M.R.", { size: 9, fill: CHALK, anchor: "middle" }) + text(528, 96, "?", { size: 17, fill: CHALK, anchor: "middle" })
        + text(528, 146, "R.M. + M.R. = ?", { size: 13, fill: CHALK, anchor: "middle" }) + stroke("M606 62v22M600 70h12M594 78c0 12 24 12 24 0", CHALK, 1.6) + text(606, 104, "anchor", { size: 9, fill: CHALK, anchor: "middle", extra: 'font-style="italic"' }) + text(606, 116, "witness", { size: 9, fill: CHALK, anchor: "middle", extra: 'font-style="italic"' }) + text(606, 128, "both certain", { size: 7.5, fill: CHALK, anchor: "middle", extra: 'font-style="italic"' }) + projection(k, "cube", 454, 74, 11, CHALK, { w: 0.9, fill: 0.03 }) + stroke("M443 62L466 88", CHALK, 1.6);
    back += chalkboard(k, 3, 430, 42, 224, 114, work);
    // A web of evidence: pinned notes joined by red thread.
    const pins = [[284, 62], [330, 50], [372, 78], [304, 104], [354, 122], [392, 40]];
    back += texRect(268, 32, 142, 112, "#7a5a38", "stone") + stroke("M264 28h150v120h-150z", "#3a2413", 6) + stroke("M262 26h154", "#a87848", 1) + pins.map(([x, y], i) => at(x, y, texRect(-12, -4, 24, i % 2 ? 26 : 20, ["#efe4c6", "#d9e6dc", "#f0d9a8"][i % 3], "paper") + (i === 2 ? projection(k, "hat", 0, 9, 6, "#3a2a5a", { w: 0.7 }) : times(4, l => line(-9, 3 + l * 3.6, l === 3 ? 2 : 9, 3 + l * 3.6, "#3a3020", 0.6))), { rot: (i * 37) % 13 - 6 })).join("") + stroke(`M${pins.map(p => p.join(" ")).join("L")}M330 50L304 104M372 78L284 62`, "#d2403c", 0.9) + pins.map(([x, y]) => circle(x, y, 1.9, "#ff6a5a")).join("");
    back += texRect(26, 92, 216, 7, "#3a2616", "wood") + rect(26, 92, 216, 1.2, "#c08a54", 'opacity="0.6"') + [44, 218].map(x => path(`M${x} 99v18q-8 0 -8 -18Z`, "#24150b")).join("");
    back += times(6, i => bottle(k, 46 + i * 25, 92, 0.8 + (i % 3) * 0.16, ["#3fae9e", "#c98a3a", "#5aa0ff", "#a86ad0"][i % 4])) + skull(k, 200, 92, 0.85) + bookStack(k, 6, 222, 92, 2, 0.42);
    k.light(96, 78, 46, "#5fd0ff", { opacity: 0.22, strength: 0.4, cls: "breathe" });
    k.layer(0.1, back);

    let mid = floor(k, 246, 345, { near: "#2c2a20", far: "#0d1212", shine: "#8fe0ff", gloss: 0.12 });
    mid += armillary(k, 196, 156, 52);
    mid += bookStack(k, 44, 664, 262, 7, 1.15) + bookStack(k, 45, 742, 262, 4, 1.1) + globe(k, 742, 230, 16) + texPath("M586 262V206H636V262Z", "#4a3018", "wood") + stroke("M590 210H632V258H590ZM590 210L632 258M632 210L590 258", "#1a0e06", 1.4) + rect(586, 206, 50, 1.4, "#d9a468", 'opacity="0.6"') + candle(k, 611, 206, 1);
    k.layer(0.4, mid);

    let front = texRect(-60, 250, 920, 13, "#4a3018", "wood") + rect(-60, 250, 920, 1.5, "#e0a868", 'opacity="0.7"') + texRect(-60, 263, 920, 90, "#1c1008", "wood", 0.8);
    front += openBook(k, 432, 251, 104) + candle(k, 534, 250, 1.35, { h: 19 }) + candle(k, 556, 250, 1, { h: 11, holder: false }) + papers(31, 330, 246, 6, 46, { w: 36, h: 12 }) + inkwell(k, 366, 250, 0.85) + quill(369, 237, 0.6) + hourglass(k, 588, 250, 0.9) + skull(k, 268, 250, 1);
    front += rect(290, 246, 20, 3.4, CHALK, 'rx="1.6" transform="rotate(-9 300 248)"') + rect(306, 248, 9, 3, "#8fd0ff", 'rx="1.4"');
    k.layer(0.75, front);
    return k.finish({ fog: "#7ab8c8", density: 0.42 });
}

export function writing_desk() {
    const k = makeKit("wd");
    let back = wall(k, { top: "#2f4548", bottom: "#0e1a1c" });
    for (let x = -50; x < 860; x += 34) back += stroke(`M${x} -20V230`, "#4a686a", 0.7, 'opacity="0.35"') + times(6, i => stroke(`M${x + 17} ${8 + i * 40 + (x % 68 ? 20 : 0)}c-6 -7 -6 -13 0 -17c6 4 6 10 0 17v7M${x + 17} ${8 + i * 40 + (x % 68 ? 20 : 0)}q-7 0 -8 -5M${x + 17} ${8 + i * 40 + (x % 68 ? 20 : 0)}q7 0 8 -5`, "#6a9490", 0.8, 'opacity="0.35"'));
    const view = skyFillBox(k, 446, 18, 212, 180) + starfield(k, 53, 60, { x0: 446, x1: 658, y0: 18, y1: 120, scale: 0.8 }) + moon(k, 612, 58, 15, { crescent: "#1d2850" }) + cathedral(520, 168, 0.62, "#131a38", "#6a7ab8") + rooftops(k, 5, 180, 440, 664, { color: "#0c1126", edge: "#5a6a9a", minH: 6, maxH: 34, smoke: "#aab6e0" });
    back += rect(430, 4, 244, 208, "#0a0f10") + texRect(434, 8, 236, 200, "#38504e", "wood") + k.clip("M446 18H658V198H446Z", view) + [446, 552].map(x => rect(x, 18, 106, 180, "none", 'stroke="#223332" stroke-width="5"')).join("") + stroke("M446 78H658M446 138H658", "#223332", 4) + stroke("M446 76.6H658M446 136.6H658M550 18V198", "#8fb8b0", 0.9, 'opacity="0.6"') + poly([[460, 198], [520, 18], [544, 18], [484, 198]], "#dfe9ff", 'opacity="0.07"') + texRect(424, 206, 256, 8, "#4a6864", "wood") + rect(424, 206, 256, 1.2, "#b6ddd4", 'opacity="0.6"');
    back += curtain(k, 384, -8, 70, 232, { gather: -1, color: "#2a4a5a", hi: "#6a98a8", lo: "#0a1820" }) + curtain(k, 650, -8, 70, 232, { gather: 1, color: "#2a4a5a", hi: "#6a98a8", lo: "#0a1820" }) + rect(372, -10, 360, 6, BRASS.base);
    back += framed(k, 232, 34, 98, 66, skyFillBox(k, 232, 34, 98, 66, ["#7a8fc0", "#e6c08a"]) + path("M232 84Q280 78 330 84V100H232Z", "#2a4a6a") + at(281, 86, path("M-16 0L16 -1L11 7H-11Z", "#2a1810") + stroke("M-6 0V-28M6 0V-24", "#2a1810", 1.6) + path("M-5 -27Q8 -18 -5 -8ZM7 -23Q17 -15 7 -6Z", "#f4ead2"))) + framed(k, 116, 52, 52, 64, rect(116, 52, 52, 64, "#d9ccb0") + at(142, 116, path("M-19 0C-18 -14 -10 -17 0 -17S18 -14 19 0Z", "#2a1c24") + ellipse(0, -30, 9, 12, "#caa184") + path("M-10 -30C-12 -50 12 -50 10 -30C7 -40 -7 -40 -10 -30Z", "#3a2418")), { gilt: "#6a4a20" });
    back += bookshelf(k, 57, -60, 126, 132, 100, { shelves: 3 });
    k.layer(0.1, back);

    let mid = texRect(-60, 208, 920, 140, k.lin([[0, "#7a4e2a"], [0.35, "#4a2c16"], [1, "#1a0d06"]]), "wood") + rect(-60, 208, 920, 1.8, "#ffcf90", 'opacity="0.6"');
    mid += k.pool(300, 238, 260, 46, "#ffcf7a", 0.42, "") + k.pool(552, 230, 150, 20, "#9fb8ff", 0.2, "");
    k.layer(0.4, mid);

    let front = texPoly([[352, 236], [534, 226], [552, 292], [360, 302]], "#1f4a40", "cloth") + stroke("M358 240L530 231L545 288L365 297Z", "#c9a65a", 1, 'opacity="0.7"');
    front += poly([[366, 236], [522, 226], [536, 284], [374, 294]], "#000", 'opacity="0.4" filter="url(#fx-soft2)"') + texPoly([[362, 230], [520, 221], [533, 280], [371, 290]], "#f6ecd0", "paper") + poly([[362, 230], [520, 221], [524, 238], [364.5, 247]], "#fff", 'opacity="0.3"');
    front += at(380, 246, text(0, 0, "Dear friend,", { size: 10, fill: "#2a1c3a", extra: 'font-style="italic"' }), { rot: -3.4 }) + times(5, i => stroke(`M${383 + i} ${255 + i * 6.2}${times(11, j => `q3 ${j % 2 ? 1.6 : -2.2} 6 -0.4 t5 ${j % 3 ? -0.4 : 0.6}`)}`, "#2a1c3a", 0.8, `opacity="0.75" stroke-dasharray="${i === 4 ? "14 3 9 3 12 200" : "14 3 9 3 21 3 6 3"}"`));
    front += at(488, 272, stroke("M-12 2L12 1L8 7H-8ZM-4 1V-14M5 1V-11M-4 -13Q6 -8 -4 -2M5 -10Q12 -6 5 -1", "#5a3fa8", 1), {}) + waxSeal(516, 270, 9);
    front += candle(k, 292, 236, 2.1, { h: 18, glowR: 74 }) + inkwell(k, 598, 254, 1.5) + quill(566, 262, 1.35, { rot: 3 }) + bookStack(k, 61, 176, 254, 4, 1.35) + openBook(k, 700, 268, 112) + papers(66, 440, 306, 3, 60, { w: 44, h: 16 });
    front += at(236, 276, circle(0, 0, 15, BRASS.lo) + circle(0, -1, 14, BRASS.base) + circle(0, -1, 11.4, "#f3e7c9") + times(12, i => line(Math.sin(i * 0.5236) * 8.6, -1 - Math.cos(i * 0.5236) * 8.6, Math.sin(i * 0.5236) * 10.4, -1 - Math.cos(i * 0.5236) * 10.4, "#2a1c0e", 0.8)) + stroke("M0 -1V-8M0 -1L5 2", "#1a120a", 1.1) + stroke("M0 -16q-4 -6 4 -6t2 6M14 -6q20 -4 26 6t24 4", BRASS.base, 1.8) + stroke("M-9 -8Q-4 -13 4 -12", "#fff", 1.4, 'opacity="0.6"'));
    k.layer(0.65, front);
    return k.finish({ fog: "#a9b8b0", density: 0.3, shafts: [{ x: 552, y: 30, w: 150, reach: 260, slant: -120, color: "#9fb4ff", strength: 0.35 }] });
}

const skyFillBox = (k, x, y, w, h, [a, b] = ["#141b3c", "#4a4a7e"]) => rect(x, y, w, h, k.lin([[0, a], [1, b]]));

export function between_worlds() {
    const k = makeKit("bw");
    // Left: London at dusk. Right: the Dreamspace. The sky tears between them.
    let back = rect(-60, -40, 480, 400, k.lin([[0, "#3a2c2c"], [0.4, "#8a5638"], [0.8, "#eaa45c"], [1, "#ffd08a"]]));
    back += cloudBank(k, 4, -70, 90, 260, 50, { top: "#ffc58a", bottom: "#7a4a3c", opacity: 0.6 }) + cloudBank(k, 5, 130, 130, 240, 36, { top: "#ffd9a0", bottom: "#a8643e", opacity: 0.55 }) + birds(3, 220, 70, 8, "#2a1a14");
    back += cathedral(96, 236, 0.95, "#4a2e26", "#c98a5a") + rooftops(k, 61, 244, -60, 400, { color: "#2c1b18", edge: "#b07850", minH: 14, maxH: 66, smoke: "#ffdcb0" });
    const dream = rect(380, -40, 480, 400, k.lin([[0, "#0f0a30"], [0.5, "#33206e"], [1, "#6a4ab8"]])) + nebula(k, "M400 60Q560 -20 860 70V150Q600 80 400 170Z", "#ff6fc4", "#3fd6ff", 0.42) + starfield(k, 62, 170, { x0: 400, y1: 220 }) + moon(k, 700, 62, 24);
    back += k.clip("M404 -40L416 20L396 58L420 96L400 140L414 190L398 250V340H860V-40Z", dream);
    k.live(`<g class="shimmer">${stroke("M404 -40L416 20L396 58L420 96L400 140L414 190L398 250", "#fff", 7, 'opacity="0.35" filter="url(#fx-soft4)"')}${stroke("M404 -40L416 20L396 58L420 96L400 140L414 190L398 250", "#ff9ae0", 3, 'filter="url(#fx-soft1)"')}${stroke("M404 -40L416 20L396 58L420 96L400 140L414 190L398 250", "#fff", 1.2)}</g>`);
    k.light(406, 100, 120, "#ffb0ea", { opacity: 0.4, cls: "breathe" });
    k.layer(0.05, back);

    sea(k, 246, 262, { rows: 2, far: "#4a3a72", near: "#1a1238", crest: "#ffd6b0", seed: 61, glitter: { x: 700, w: 60, color: "#efe6ff" } });
    k.layer(0.2, "");

    // The bridge: stone voussoirs on the London side turning to starlight.
    const arc = (t, r) => [lerp(110, 690, t), 262 - Math.sin(Math.PI * t) * r];
    let mid = "";
    for (let i = 0; i < 34; i++) {
        const [a, b] = [i / 34, (i + 1) / 34], pts = [arc(a, 116), arc(b, 116), [arc(b, 86)[0], arc(b, 86)[1] + 12], [arc(a, 86)[0], arc(a, 86)[1] + 12]];
        mid += texPoly(pts, i < 17 ? ["#5a4438", "#4c382e", "#66503f"][i % 3] : ["#2c2260", "#382c78", "#241a50"][i % 3], "stone") + stroke(`M${pts.map(p => p.map(r1).join(" ")).join("L")}Z`, i < 17 ? "#1a100c" : "#a58cff", 0.8, `opacity="${i < 17 ? 0.8 : 0.45}"`);
    }
    mid += path("M70 340V262H112Q116 256 124 252Q150 262 150 340Z", "#3a2a22") + path("M730 340V262H688Q684 256 676 252Q650 262 650 340Z", "#1c1444");
    const rail = times(46, i => { const [x, y] = arc((i + 0.5) / 46, 116); return stroke(`M${r1(x)} ${r1(y)}v-15`, i < 23 ? "#3a2a22" : "#7a68c8", 2.6) + stroke(`M${r1(x - 0.8)} ${r1(y)}v-15`, i < 23 ? "#e0a878" : "#d8ccff", 0.6, 'opacity="0.7"'); });
    const top = "M" + Array.from({ length: 41 }, (_, i) => { const [x, y] = arc(i / 40, 116); return `${r1(x)} ${r1(y - 16)}`; }).join("L");
    mid += rail + stroke(top, k.lin([[0, "#5a4438"], [0.48, "#6a5040"], [0.52, "#8a78e0"], [1, "#4a3c98"]], 0, 0, 1, 0), 4.6) + stroke(top, "#fff", 0.7, 'opacity="0.4" transform="translate(0 -2)"');
    mid += person(388, 148, 42, { hat: "cap", coat: "#2a1a1e", rim: "#ffcf90" }) + `<g opacity="0.85">${person(414, 148, 46, { hat: "none", coat: "#5a3fa8", rim: "#e6d6ff", hair: "#3a1420", flip: true })}</g>` + path("M405 108L418 104L431 108Q418 101 405 108Z", "#0c0816");
    mid += gaslamp(k, 152, 186, 1.15, { post: 78, glowR: 72 }) + `<g>${line(650, 262, 650, 200, "#7a68c8", 3)}</g>`;
    k.live(`<g class="pulse">${k.glow(650, 190, 44, "#8fe8ff", 0.7)}${path("M650 178L656 190L650 202L644 190Z", "#e6fbff")}</g>`);
    k.layer(0.35, mid);

    sea(k, 288, 300, { rows: 2, far: "#241a44", near: "#0c0820", crest: "#c9b8ff", seed: 63, glitter: { x: 660, w: 130, color: "#c9b8ff" } });
    glyphs(k, 61, 9, { x0: 470, x1: 800, y0: 40, y1: 210, colors: ["#d6c8ff", "#a8f0ff", "#ffb0e0"] });
    k.layer(0.7, texPath("M-60 300Q120 286 330 312V350H-60Z", "#1c100c", "stone") + railings(-60, 250, 262, 60, { color: "#120a08", hi: "#c98a5a" }));
    return k.finish({ fog: "#d9a4c0", density: 0.5, aurora: 0.45, auroraColors: ["#ff8fd4", "#6fd6ff"] });
}

/** One shopfront: fascia, glazed bays full of goods, awning or gas globe, rooms above. */
function shopfront(k, seed, x, w, { sign, paint, trim, goods }) {
    const rand = rng(seed);
    const brick = ["#5a3c34", "#4e342e", "#64463a"].map((c, i) => (seed % 2 ? ["#4a4440", "#554e48", "#403a38"][i] : c));
    let out = bricks(seed, x, 40, w, 86, { tones: brick, mortar: "#241816", bw: 15, bh: 6.4 }) + texRect(x - 1, 35, w + 2, 6, "#8a7868", "stone") + rect(x - 1, 35, w + 2, 1.2, "#ffd9b0", 'opacity="0.7"');
    out += bricks(seed + 1, x + w * 0.78, 8, 24, 27, { tones: brick, mortar: "#241816", bw: 9, bh: 5 }) + times(3, i => rect(x + w * 0.78 + 2 + i * 7.4, 0, 5.4, 9, "#a05a3a"));
    out += times(3, i => {
        const wx = x + w * (0.12 + i * 0.29), ww = w * 0.18, on = rand() < 0.6;
        return rect(wx - 3, 48, ww + 6, 46, trim, 'opacity="0.55"') + rect(wx, 51, ww, 41, on ? k.lin([[0, "#ffe0a0"], [1, "#d08a3c"]]) : "#1c1a28") + (on ? "" : poly([[wx, 92], [wx + ww * 0.6, 51], [wx + ww, 51], [wx + ww * 0.4, 92]], "#fff", 'opacity="0.1"')) + stroke(`M${wx + ww / 2} 51v41M${wx} 71h${ww}`, "#1a1210", 1.6) + (on ? path(`M${wx} 51h${ww * 0.35}q-2 26 ${-ww * 0.35} 30Z`, "#a8544a", 'opacity="0.7"') : "") + texRect(wx - 5, 92, ww + 10, 4, "#a8968a", "stone");
    });
    out += texRect(x, 110, w, 164, paint, "wood", 0.5) + cornice(x, 106, w, { color: paint, hi: trim }) + texRect(x + 6, 124, w - 12, 24, "#140c0a", "wood") + stroke(`M${x + 8} 126h${w - 16}v20h${16 - w}z`, trim, 1);
    out += text(x + w / 2, 142, sign, { size: Math.min(15, (w - 30) / sign.length * 1.5), fill: "#ffd98a", anchor: "middle", extra: 'font-weight="bold" letter-spacing="1"' });
    const door = 34, bayW = (w - door - 26);
    out += rect(x + 9, 154, bayW, 80, k.lin([[0, "#ffe6ac"], [0.6, "#f0ac50"], [1, "#a8642a"]])) + goods(k, rand, x + 9, 234, bayW) + times(5, i => line(x + 9 + bayW * i / 4, 154, x + 9 + bayW * i / 4, 234, paint, i % 4 ? 2 : 4)) + line(x + 9, 178, x + 9 + bayW, 178, paint, 2) + rect(x + 9, 154, bayW, 80, "none", `stroke="${trim}" stroke-width="1" opacity="0.7"`) + poly([[x + 16, 234], [x + 50, 154], [x + 66, 154], [x + 32, 234]], "#fff", 'opacity="0.13"');
    out += rect(x + 7, 238, bayW + 4, 30, paint) + stroke(`M${x + 12} 243h${bayW - 6}v20h${6 - bayW}z`, trim, 0.9, 'opacity="0.6"') + rect(x + w - door - 8, 154, door, 114, "#1a0f0c") + texRect(x + w - door - 5, 157, door - 6, 111, paint, "wood-v") + rect(x + w - door, 163, door - 16, 46, "#ffd98a", 'opacity="0.8"') + stroke(`M${x + w - door} 218h${door - 16}v42h${16 - door}z`, trim, 0.9, 'opacity="0.7"') + circle(x + w - 15, 214, 1.8, BRASS.hi);
    k.live(k.glow(x + 9 + bayW / 2, 196, bayW * 0.62, "#ffc46a", 0.3, seed % 2 ? "flicker alt" : "flicker") + k.pool(x + 9 + bayW / 2, 276, bayW * 0.7, 9, "#ffc46a", 0.5, ""));
    k.light(x + 9 + bayW / 2, 200, 40, "#ffc46a", { opacity: 0.05, strength: 0.5 });
    return `<g>${out}</g>`;
}

const GOODS = {
    boots: (k, rand, x, y, w) => times(6, i => at(x + 10 + i * (w - 14) / 6, y - 2, path("M0 0V-15H6V-6L14 -3V0Z", ["#2a1410", "#4a2a18", "#120c0a"][i % 3]) + line(1, -14, 1, -2, "#fff", 0.7, 'opacity="0.35"'))) + line(x, y - 30, x + w, y - 30, "#5a3418", 2) + times(6, i => at(x + 10 + i * (w - 14) / 6, y - 31, path("M0 0V-15H6V-6L14 -3V0Z", ["#4a2a18", "#2a1410"][i % 2]))),
    bottles: (k, rand, x, y, w) => [0, 26, 52].map(up => line(x, y - up, x + w, y - up, "#5a3418", 2) + times(7, i => bottle(k, x + 8 + i * (w - 10) / 7, y - up - 1, between(rand, 0.5, 0.68), ["#2f6a44", "#7a2a34", "#3a5a8a"][Math.floor(rand() * 3)]))).join(""),
    tools: (k, rand, x, y, w) => times(6, i => at(x + 12 + i * (w - 16) / 6, y - 50, i % 2 ? line(0, 0, 0, 24, "#6a4020", 3) + rect(-7, -5, 14, 8, "#5a6068") : path("M-7 0H7L3 30H-1Z", "#8a9098") + rect(-7, -9, 14, 9, "#6a4020", 'rx="3"'))) + bookStack(k, 3, x + w * 0.3, y, 2, 0.6) + rect(x + w * 0.55, y - 14, 30, 13, "#6a4a2a"),
    ale: (k, rand, x, y, w) => person(x + w * 0.3, y + 16, 62, { hat: "cap", coat: "#4a2a1a" }) + person(x + w * 0.62, y + 16, 66, { hat: "top", coat: "#2a2436", flip: true }) + rect(x, y - 16, w, 18, "#4a2814") + times(3, i => rect(x + 12 + i * 26, y - 25, 7, 9, "#e6b04a") + rect(x + 12 + i * 26, y - 27, 7, 3, "#fff6e0")),
    papers: (k, rand, x, y, w) => times(3, i => texRect(x + 6 + i * (w - 6) / 3, y - 62, (w - 18) / 3, 40, "#f2e8cc", "paper") + rect(x + 9 + i * (w - 6) / 3, y - 58, (w - 34) / 3, 4, "#2a1c10") + times(6, l => line(x + 9 + i * (w - 6) / 3, y - 50 + l * 4, x + (w - 26) / 3 + 9 + i * (w - 6) / 3, y - 50 + l * 4, "#4a3a24", 0.7, 'opacity="0.7"'))) + bookStack(k, 9, x + w / 2, y, 2, 0.8)
};

export function london_street() {
    const k = makeKit("ls");
    let back = skyFill(k, [[0, "#3a3450"], [0.35, "#8a5a5c"], [0.62, "#e0965e"], [1, "#ffc98a"]]) + cloudBank(k, 7, -70, 46, 420, 60, { top: "#ffb48a", bottom: "#6a4658", opacity: 0.6 }) + cloudBank(k, 8, 460, 34, 420, 50, { top: "#ffc49a", bottom: "#6a4658", opacity: 0.6 });
    back += cathedral(400, 62, 0.72, "#6a4650", "#e0a080") + rooftops(k, 107, 60, -60, 860, { color: "#5a3c48", edge: "#e09a7a", minH: 10, maxH: 34, smoke: "#ffe0c4" });
    k.layer(0.06, back);

    // The shopfronts, each missing its W.
    const shops = [
        [-44, 190, { sign: "HITE HART", paint: "#5a241c", trim: "#d9a05a", goods: GOODS.ale }],
        [148, 168, { sign: "ORKSHOP", paint: "#2c4438", trim: "#a8c49a", goods: GOODS.tools }],
        [318, 200, { sign: "BOOTS & ELLINGTONS", paint: "#3c2244", trim: "#c79ad0", goods: GOODS.boots }],
        [520, 158, { sign: "INE CELLARS", paint: "#1f3a50", trim: "#8ab8d4", goods: GOODS.bottles }],
        [680, 170, { sign: "NE SPAPERS", paint: "#5a3a1c", trim: "#e0b068", goods: GOODS.papers }]
    ];
    let mid = shops.map(([x, w, shop], i) => shopfront(k, 300 + i, x, w, shop)).join("");
    mid += texRect(-60, 268, 920, 9, "#8a7868", "stone") + rect(-60, 268, 920, 1.4, "#ffe0b0", 'opacity="0.6"') + rect(-60, 277, 920, 3, "#1a1210", 'opacity="0.7"');
    mid += person(168, 274, 84, { hat: "bonnet", skirt: true, coat: "#4a2a4c" }) + person(505, 274, 90, { hat: "top", coat: "#22222e", flip: true }) + person(530, 274, 80, { hat: "bonnet", skirt: true, coat: "#6a3a2a", flip: true });
    k.layer(0.3, mid);

    let front = cobbles(k, 6, 278, 350) + k.pool(330, 292, 120, 8, "#ffc46a", 0.4, "") + ellipse(420, 306, 60, 4, "#ffd6a0", 'opacity="0.3"');
    front += gaslamp(k, 112, 146, 1.6, { post: 150, glowR: 74 });
    // A newspaper boy, and a carriage bearing the Board's seal.
    front += person(262, 304, 66, { hat: "cap", coat: "#5a3a24", held: at(17, -50, texRect(-2, -10, 18, 22, "#f4ead0", "paper") + rect(0, -8, 14, 3, "#1a120a") + times(4, i => line(0, -2 + i * 3, 13, -2 + i * 3, "#3a2c1a", 0.8)), { rot: -8 }) });
    k.layer(0.55, front);
    const wheel = (x, r) => circle(x, 312 - r, r, "none", 'stroke="#0c0806" stroke-width="5"') + circle(x, 312 - r, r - 1, "none", 'stroke="#d9a04a" stroke-width="1"') + times(12, i => line(x, 312 - r, x + Math.cos(i * 0.5236) * r, 312 - r + Math.sin(i * 0.5236) * r, "#5a2a1c", 2)) + circle(x, 312 - r, 4.5, BRASS.base);
    const carriage = ellipse(630, 313, 110, 5, "#000", 'opacity="0.5"') + texPath("M556 288V226Q556 202 584 202H672Q700 202 700 228V276Q692 290 672 290Z", k.lin([[0, "#3a3e4a"], [0.3, "#1a1c24"], [1, "#07080c"]]), "stone", 0.4) + stroke("M558 286V227Q559 204 584 204H672Q698 205 698 228V275", "#aab4c8", 1.2, 'opacity="0.7"') + rect(580, 214, 40, 34, "#0a0c14", 'rx="3"') + rect(642, 214, 40, 34, "#0a0c14", 'rx="3"') + poly([[584, 248], [598, 214], [608, 214], [594, 248]], "#cfdcff", 'opacity="0.25"') + path("M646 248V222Q652 214 660 226Q668 214 678 220V248Z", "#5a1a24", 'opacity="0.8"') + rect(578, 212, 44, 38, "none", 'stroke="#d9a04a" stroke-width="1.2" rx="3"') + rect(640, 212, 44, 38, "none", 'stroke="#d9a04a" stroke-width="1.2" rx="3"')
        + stroke("M618 268Q630 256 642 268Q630 280 618 268Z", "#e2b550", 1.6) + circle(630, 268, 3.4, "#e2b550") + rect(552, 290, 160, 5, "#0c0806") + path("M700 262H740L746 288H712Z", "#14161c") + wheel(586, 25) + wheel(690, 21) + person(726, 268, 64, { hat: "top", coat: "#23262e" }) + stroke("M738 238Q762 236 790 246", "#1a100a", 1.4);
    k.layer(0.75, carriage + gaslamp(k, 548, 222, 0.6, { glowR: 60 }) + k.shade(-60, 270, 920, 80, "down", 0.4));
    return k.finish({ fog: "#e0b48c", density: 0.6 });
}

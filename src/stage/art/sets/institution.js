// The Board's world: Ridgewell and Whitehall. Brass, dark timber, gaslight.
import { rng, lerp, between, times } from "../random.js";
import { batch, rect, path, poly, line, stroke, circle, ellipse, text, at, texRect, texPath, texPoly, r1 } from "../svg.js";
import { makeKit } from "../kit.js";
import { wall, panelling, cornice, floor, archWindow, windowBeam, curtain, corridor as corridorSpace, corridorDoor, railings, rooftops, ladder, framed, bricks } from "../architecture.js";
import { gaslamp, deskLamp, bookshelf, bookStack, openBook, papers, quill, inkwell, desk, wingChair, chalkboard, CHALK, projection, floatingProjection, globe, clockFace, cabinets, waxSeal, skull, hourglass, pendant, BRASS } from "../props.js";
import { skyFill, starfield, cloudBank, tree, ivy, birds } from "../nature.js";
import { audienceRow, boardMember, person } from "../figures.js";

const NIGHT_GLASS = ["#54719f", "#182238"];

/** The Board's emblem: an unblinking eye over a ledger. */
const boardCrest = (x, y, s, color = "#e2b550") => at(x, y, `${stroke("M-38 0Q0 -30 38 0Q0 30 -38 0Z", color, 2)}${circle(0, 0, 11, "none", `stroke="${color}" stroke-width="2"`)}${circle(0, 0, 5, color)}
    ${times(9, i => { const a = Math.PI * (1.15 + i * 0.0875); return line(Math.cos(a) * 30, Math.sin(a) * 26, Math.cos(a) * 42, Math.sin(a) * 37, color, 1.4); })}
    ${stroke("M-32 34L0 42L32 34V52L0 60L-32 52ZM0 42V60M-26 40L-6 45M-26 45L-6 50M26 40L6 45M26 45L6 50", color, 1.5)}`, { s });

export function lecture_hall() {
    const k = makeKit("lh");
    let back = wall(k, { top: "#5a4128", bottom: "#1c120a" });
    back += cornice(-60, 4, 920) + panelling(k, -60, 176, 920, 60, { cols: 18 });
    [26, 124, 606, 704].forEach((x, i) => { back += archWindow(k, 100 + i, x, 34, 66, 132, { sky: NIGHT_GLASS }); });
    [26, 124, 606, 704].forEach((x, i) => windowBeam(k, x + 6, 160, 54, 150, i < 2 ? 60 : -60, "#bcd0ff", 0.24));
    k.layer(0.1, back);

    const chalk = projection(k, "cube", 322, 104, 26, CHALK, { fill: 0.05 }) + projection(k, "sphere", 402, 104, 23, CHALK, { fill: 0.05 })
        + projection(k, "hat", 494, 128, 17, CHALK, { fill: 0.04, w: 1.1 }) + stroke("M462 96L526 158M526 98L464 156", CHALK, 2.6, 'opacity="0.85"')
        + text(400, 64, "APPROVED FORMS", { size: 13, fill: CHALK, anchor: "middle", extra: 'letter-spacing="2"' }) + stroke("M330 69H470", CHALK, 1)
        + text(322, 146, "I. Cube", { size: 9.5, fill: CHALK, anchor: "middle" }) + text(402, 146, "II. Sphere", { size: 9.5, fill: CHALK, anchor: "middle" })
        + text(494, 92, "NO", { size: 11, fill: CHALK, anchor: "middle" }) + stroke("M296 130H282M296 78H282M285 81V127", CHALK, 0.8) + text(279, 108, "1 ft", { size: 7, fill: CHALK, anchor: "end" });
    let mid = chalkboard(k, 12, 254, 46, 292, 116, chalk);
    mid += gaslamp(k, 226, 84, 1.15) + gaslamp(k, 574, 84, 1.15, { side: 1 });
    mid += clockFace(k, 400, 20, 13, { hour: 8, minute: 52 });
    // The lectern and its lamp, on a low dais.
    mid += texRect(230, 214, 340, 10, "#4a301a", "wood") + rect(230, 214, 340, 1.4, "#d9a468", 'opacity="0.6"') + rect(230, 224, 340, 20, "#0e0804");
    mid += texPath("M372 214L378 172H422L428 214Z", "#3a2413", "wood-v") + texPath("M364 172L370 162H430L436 172Z", "#6a4526", "wood") + rect(370, 162, 60, 1.2, "#e8b878", 'opacity="0.7"') + boardCrest(400, 184, 0.24) + openBook(k, 400, 164, 34, { rows: 3 });
    mid += globe(k, 520, 214, 13) + bookStack(k, 5, 282, 214, 3, 0.6);
    k.layer(0.3, mid);

    k.layer(0.5, audienceRow(31, 232, { scale: 0.66, gap: 40, rim: "#ffd59a" }) + texRect(-60, 243, 920, 14, "#2e1c0f", "wood") + rect(-60, 243, 920, 1, "#b07c48", 'opacity="0.55"'));
    k.layer(0.75, audienceRow(47, 268, { scale: 0.95, gap: 44 }) + texRect(-60, 285, 920, 60, "#1a0f07", "wood") + rect(-60, 285, 920, 1.4, "#8a5c34", 'opacity="0.55"') + rect(-60, 240, 920, 100, k.lin([[0, "#000", 0], [1, "#000", 0.6]])));
    return k.finish({ fog: "#b99a72", density: 0.4, shafts: [{ x: 60, y: 60, w: 50, reach: 230, slant: 90, color: "#9fb8ff", strength: 0.3 }, { x: 740, y: 60, w: 50, reach: 230, slant: -90, color: "#9fb8ff", strength: 0.3 }] });
}

export function practice_rooms() {
    const k = makeKit("pr");
    let back = wall(k, { top: "#4f3c22", bottom: "#241809" }) + cornice(-60, 2, 920) + panelling(k, -60, 126, 920, 74, { cols: 14, wood: "#4a321b" });
    for (let x = -30; x < 840; x += 128) back += stroke(`M${x} 30h108v84h-108z`, "#7d6034", 1.4, 'opacity="0.55"') + stroke(`M${x + 4} 34h100v76h-100z`, "#1a1006", 1, 'opacity="0.6"');
    back += clockFace(k, 400, 58, 24, { hour: 4, minute: 25 });
    back += framed(k, 566, 38, 142, 72, texRect(566, 38, 142, 72, "#ecdcb4", "paper") + boardCrest(637, 55, 0.24, "#7a5a20") + text(637, 82, "APPROVED FORMS ONLY", { size: 9.6, fill: "#2a1a0c", anchor: "middle", extra: 'font-weight="bold"' }) + stroke("M592 86H682", "#7a5a2a", 0.7) + text(637, 97, "By Order of the Board", { size: 8, fill: "#4a321a", anchor: "middle", extra: 'font-style="italic"' }));
    back += framed(k, 98, 40, 76, 66, texRect(98, 40, 76, 66, "#d8c79c", "paper") + projection(k, "cube", 124, 70, 14, "#4a321a", { w: 0.9 }) + stroke("M110 94H160M148 56V84M142 56H154M142 84H154", "#4a321a", 0.7) + text(136, 103, "FIG. 1", { size: 6, fill: "#4a321a", anchor: "middle" }));
    back += gaslamp(k, 262, 66, 1) + gaslamp(k, 520, 66, 1, { side: 1 });
    k.layer(0.1, back);

    let mid = floor(k, 200, 345, { near: "#5a3d20", far: "#22150a", gloss: 0.3 });
    mid += stroke("M400 246m-150 0a150 26 0 1 0 300 0a150 26 0 1 0 -300 0M400 246m-138 0a138 22 0 1 0 276 0a138 22 0 1 0 -276 0", CHALK, 1.1, 'opacity="0.5"') + times(12, i => { const a = i * Math.PI / 6; return line(400 + Math.cos(a) * 138, 246 + Math.sin(a) * 22, 400 + Math.cos(a) * 150, 246 + Math.sin(a) * 26, CHALK, 1, 'opacity="0.6"'); });
    k.layer(0.3, mid);

    let near = "";
    [[168, 120, "cube", 21], [292, 100, "sphere", 19], [400, 158, "cube", 30], [520, 142, "cube", 18], [648, 146, "sphere", 21]].forEach(([x, y, kind, s], i) => {
        floatingProjection(k, kind, x, y, s, "#ffd97a", i % 2);
        near += k.pool(x, 246, s * 2, 7, "#ffd97a", 0.3);
        k.light(x, y, 54, "#ffd97a", { opacity: 0.12, strength: 0.4, cls: "breathe" });
    });
    k.layer(0.42, near);

    const bench = (x, w) => texRect(x, 262, w, 9, "#4a2f18", "wood") + rect(x, 262, w, 1.2, "#d49a5c", 'opacity="0.6"') + [x + 10, x + w - 20].map(lx => texRect(lx, 271, 10, 70, "#2a190c", "wood-v") + rect(lx, 271, 1.2, 70, "#a87440", 'opacity="0.5"')).join("");
    k.layer(0.75, bench(40, 190) + bookStack(k, 8, 92, 262, 3, 0.75) + papers(9, 170, 257, 3, 26) + bench(590, 170) + skull(k, 640, 262, 0.7) + hourglass(k, 700, 262, 0.75));
    return k.finish({ fog: "#c9a468", density: 0.35 });
}

export function worthington_office() {
    const k = makeKit("wo");
    let back = wall(k, { top: "#4a3522", bottom: "#1a1008" });
    for (let x = -50; x < 850; x += 22) back += stroke(`M${x} 18V200`, "#6a4c2e", 0.8, 'opacity="0.35"') + times(7, i => circle(x + 11, 30 + i * 26 + (Math.round(x / 22) % 2) * 13, 1.7, "#8a6438", 'opacity="0.35"'));
    back += cornice(-60, 0, 920) + panelling(k, 200, 164, 660, 70, { cols: 10 });
    back += archWindow(k, 24, 566, 34, 116, 150, { sky: ["#3b4d6c", "#111827"], rain: true, view: rooftops(k, 9, 176, 556, 692, { color: "#0c111d", edge: "#4a5a7a", minH: 6, maxH: 34 }) });
    back += curtain(k, 530, 22, 46, 190, { gather: -1, color: "#4a2a1a", hi: "#94603a", lo: "#180b05" }) + curtain(k, 674, 22, 46, 190, { gather: 1, color: "#4a2a1a", hi: "#94603a", lo: "#180b05" }) + rect(520, 18, 210, 5, BRASS.base, 'rx="2"') + circle(520, 20.5, 5, BRASS.base) + circle(730, 20.5, 5, BRASS.base);
    // A stern predecessor in oils.
    back += framed(k, 366, 30, 72, 92, rect(366, 30, 72, 92, "#2a2016") + k.glow(402, 66, 46, "#8a6a40", 0.6) + path("M372 124C374 96 390 92 402 92S430 96 432 124Z", "#0e0a08") + path("M396 92L402 108L408 92Z", "#d8ccb0") + ellipse(402, 72, 13, 17, "#b98d68") + path("M389 72C386 52 418 52 415 72C413 62 408 59 402 59S391 62 389 72Z", "#8a8478") + path("M390 76C390 92 396 96 402 96S414 92 414 76C411 86 408 87 402 85S393 86 390 76Z", "#8a8478") + circle(397, 70, 1.2, "#120a06") + circle(407, 70, 1.2, "#120a06") + stroke("M394 66L400 67M410 66L404 67", "#5a5448", 1.2) + rect(366, 30, 72, 92, "url(#tex-hatch-fine)", 'opacity="0.35"'));
    back += rect(384, 126, 36, 7, BRASS.base, 'rx="1"') + framed(k, 466, 48, 38, 30, rect(466, 48, 38, 30, "#c9b88c") + stroke("M472 70Q480 56 486 66T500 60", "#4a3a22", 0.8));
    k.layer(0.1, back);

    k.layer(0.2, bookshelf(k, 23, -44, 8, 256, 240, { shelves: 7 }) + texRect(-60, 236, 920, 110, "#1c1109", "wood") + texPath("M150 262Q400 236 690 262L760 340H60Z", "#5a1f1c", "cloth") + stroke("M164 266Q400 242 676 266M184 276Q400 254 656 276", "#d9a45a", 1.4, 'opacity="0.6"'));

    let mid = wingChair(k, 356, 236, 86, 116);
    mid += desk(k, 196, 182, 330, 100) + deskLamp(k, 312, 182, 1.25) + globe(k, 236, 182, 20) + papers(6, 398, 178, 5, 30, { w: 34, h: 11 }) + inkwell(k, 462, 182, 0.95) + quill(465, 166, 0.55) + bookStack(k, 14, 500, 182, 3, 0.62);
    mid += rect(424, 193, 34, 12, "#5a3d20") + rect(426, 194.6, 30, 9, "#120a05") + stroke("M430 202C438 194 446 194 452 197", "#ffd98a", 1.8) + stroke("M434 200l-2 -3M438 198l-1 -3M442 196.6l0 -3M446 196l1 -2.6", "#ffd98a", 0.7); // the drawer, and the brass feather
    k.layer(0.35, mid);

    // The open door, with someone waiting beyond the frosted glass.
    let front = texRect(-60, -30, 156, 380, "#2a190d", "wood-v") + rect(94, -30, 3, 380, "#a06c3c", 'opacity="0.6"') + rect(6, 30, 72, 132, "#120a05");
    front += rect(10, 34, 64, 124, k.lin([[0, "#ffdf9a"], [1, "#a8702c"]]), 'opacity="0.75"') + `<g opacity="0.7" filter="url(#fx-soft1)">${person(42, 172, 118, { hat: "bonnet", skirt: true, coat: "#2a1a10", rim: "#ffe0a0" })}</g>` + rect(10, 34, 64, 124, "url(#tex-paper)") + text(42, 58, "PROF. A.", { size: 7.5, fill: "#2a1808", anchor: "middle" }) + text(42, 68, "WORTHINGTON", { size: 7.5, fill: "#2a1808", anchor: "middle" });
    front += stroke("M10 176H74V286H10Z", "#0e0703", 2) + stroke("M14 180H70V282H14Z", "#7a5030", 0.9, 'opacity="0.6"') + ellipse(87, 184, 5, 8, BRASS.lo) + circle(87, 180, 4.6, BRASS.base) + circle(85.6, 178.4, 1.6, BRASS.hi);
    k.layer(0.75, front);
    return k.finish({ fog: "#a98a5e", density: 0.32, shafts: [{ x: 620, y: 60, w: 90, reach: 230, slant: -170, color: "#7f9acb", strength: 0.35 }] });
}

export function corridor() {
    const k = makeKit("co");
    const place = corridorSpace(k, { x0: 346, x1: 454, y0: 92, y1: 176 });
    const { far, wallAt, quad, floorAt, ceilingAt } = place;
    const joints = batch();
    let back = rect(-60, -45, 920, 390, "#0d0804");
    back += poly([ceilingAt(0, 0), ceilingAt(1, 0), ceilingAt(1, 1), ceilingAt(0, 1)], k.lin([[0, "#2c1e11"], [1, "#5a3e22"]]));
    for (const side of [-1, 1]) {
        back += texPoly(quad(side, 0, 1, 0, 1), k.lin([[0, "#5a4025"], [1, "#33220f"]], side < 0 ? 0 : 1, 0, side < 0 ? 1 : 0, 0), "plaster", 0.9);
        back += texPoly(quad(side, 0, 1, 0.62, 1), "#2e1c0e", "wood-v", 0.9);
        for (const [v, c, w] of [[0.62, "#c08a50", 2], [0.65, "#0a0502", 2], [0.94, "#7a5430", 1.4], [0.06, "#c08a50", 1.6], [0.09, "#0a0502", 1.6]]) back += line(...wallAt(side, 0, v), ...wallAt(side, 1, v), c, w, 'opacity="0.7"');
    }
    // Ribs of the vault, and a chequered floor.
    for (let i = 0; i < 9; i++) {
        const t = 1 - (1 - i / 9) ** 1.5;
        const [x0, y0] = wallAt(-1, t, 0.12), [x1, y1] = wallAt(1, t, 0.12), [, cy] = ceilingAt(0.5, t), w = lerp(9, 1.6, t);
        back += stroke(`M${r1(x0)} ${r1(y0)}Q${r1((x0 + x1) / 2)} ${r1(cy - lerp(40, 4, t))} ${r1(x1)} ${r1(y1)}`, "#1a0f07", w) + stroke(`M${r1(x0)} ${r1(y0 + w * 0.4)}Q${r1((x0 + x1) / 2)} ${r1(cy - lerp(40, 4, t) + w * 0.5)} ${r1(x1)} ${r1(y1 + w * 0.4)}`, "#b07c48", w * 0.14, 'opacity="0.8"');
    }
    const T = i => 1 - (1 - i / 14) ** 1.7;
    for (let r = 0; r < 14; r++) for (let c = 0; c < 10; c++) {
        const [a, b, u0, u1] = [T(r), T(r + 1), c / 10, (c + 1) / 10];
        const corner = (u, t) => floorAt(u, t).map(r1).join(" ");
        joints.d(`M${corner(u0, a)}L${corner(u1, a)}L${corner(u1, b)}L${corner(u0, b)}Z`, (r + c) % 2 ? "#6d5232" : "#1c1209");
    }
    back += joints + poly([floorAt(0, 0), floorAt(1, 0), floorAt(1, 1), floorAt(0, 1)], "url(#tex-stone)", 'opacity="0.6"') + poly([floorAt(0, 0), floorAt(1, 0), floorAt(1, 1), floorAt(0, 1)], k.lin([[0, "#ffcf7a", 0.34], [1, "#000", 0.45]]));
    // The far wall and its lit doorway.
    back += texRect(far.x0, far.y0, 108, 84, "#5a3f22", "plaster") + texRect(376, 108, 48, 68, "#1a0e06", "wood-v") + rect(380, 112, 40, 64, k.lin([[0, "#ffe9b4"], [1, "#d08f3c"]])) + path("M380 118A20 20 0 0 1 420 118V112H380Z", "#1a0e06") + line(400, 112, 400, 118, "#1a0e06", 1);
    for (const [t, w] of [[0.1, 0.13], [0.36, 0.1], [0.565, 0.075], [0.73, 0.05]]) for (const side of [-1, 1]) back += corridorDoor(place, side, t, t + w, { glow: side < 0 && t < 0.4 ? "#ffd07a" : "" });
    k.layer(0.05, back);

    let mid = "";
    for (const t of [0.29, 0.5, 0.67, 0.81]) {
        const s = lerp(1.9, 0.42, t);
        for (const side of [-1, 1]) {
            const [x, y] = wallAt(side, t, 0.36);
            mid += gaslamp(k, x - side * 22 * s, y, s, { side, glowR: 72 });
        }
        mid += k.pool(400, floorAt(0, t)[1] - 6, lerp(240, 40, t), lerp(20, 3, t), "#ffcf7a", 0.3);
    }
    mid += person(400, 175, 50, { hat: "bonnet", skirt: true, coat: "#1a1214", rim: "#ffe0a0" }) + path("M392 176L330 262H470L408 176Z", "#000", 'opacity="0.28" filter="url(#fx-soft2)"');
    k.layer(0.25, mid);
    return k.finish({ fog: "#d0a062", density: 0.5 });
}

export function ridgewell_exterior(variant = "later") {
    const rainy = variant === "after";
    const k = makeKit("rx" + variant);
    const stoneC = rainy ? "#363c48" : "#4c3640", hi = rainy ? "#8d99ad" : "#f0a878", lo = "#0a080c";
    let back = skyFill(k, rainy ? [[0, "#2c3340"], [0.6, "#59657a"], [1, "#7d8796"]] : [[0, "#241c46"], [0.35, "#6a3a5c"], [0.65, "#d47a52"], [1, "#ffcf86"]]);
    if (!rainy) { back += starfield(k, 41, 60, { y1: 80 }); k.light(640, 214, 220, "#ffd08a", { cls: "breathe", opacity: 0.6, strength: 0.8 }); back += circle(640, 214, 26, "#fff0c4") + birds(4, 560, 90, 9, "#2a1a2c"); }
    const cloud = rainy ? { top: "#8b95a6", bottom: "#3a4250" } : { top: "#ffb48a", bottom: "#6a3a5a" };
    back += cloudBank(k, 1, -70, 92, 330, 64, { ...cloud, opacity: rainy ? 0.9 : 0.6 }) + cloudBank(k, 2, 470, 74, 380, 54, { ...cloud, opacity: rainy ? 0.9 : 0.55 }) + (rainy ? cloudBank(k, 3, 180, 46, 420, 60, { ...cloud, opacity: 0.8 }) : "");
    back += rooftops(k, 42, 236, -60, 860, { color: rainy ? "#2b313d" : "#4a2c40", edge: rainy ? "#7c879a" : "#c07a66", minH: 8, maxH: 48, smoke: rainy ? "#c8d0dc" : "#ffd6b0" });
    k.layer(0.05, back);

    const rand = rng(rainy ? 41 : 42);
    const face = (x, y, w, h) => bricks(x + 7, x, y, w, h, { tones: [stoneC, rainy ? "#3d4452" : "#573e46", rainy ? "#303641" : "#432f3a"], mortar: rainy ? "#1c2028" : "#24161e", bw: 17, bh: 7 });
    let mid = face(150, 122, 500, 182);
    const quoin = x => times(12, i => rect(x - (i % 2) * 3, 124 + i * 15, 9 + (i % 2) * 6, 13.6, hi, 'opacity="0.22"'));
    mid += quoin(150) + quoin(640) + [168, 212, 256].map(y => rect(146, y, 508, 3, hi, 'opacity="0.34"') + rect(146, y + 3, 508, 2, lo, 'opacity="0.5"')).join("");
    mid += texPath("M136 124L400 66L664 124Z", rainy ? "#252a34" : "#33222c", "stone") + times(8, i => line(150 + i * 30, 121 - i * 6.6, 650 - i * 30, 121 - i * 6.6, lo, 0.8, 'opacity="0.5"')) + stroke("M136 124L400 66L664 124", hi, 1.6, 'opacity="0.65"') + rect(134, 122, 532, 5, stoneC) + rect(134, 122, 532, 1.2, hi, 'opacity="0.6"');
    for (const cx of [206, 262, 538, 594]) mid += face(cx, 74, 18, 40) + rect(cx - 2, 72, 22, 4, stoneC) + rect(cx - 2, 72, 22, 1, hi, 'opacity="0.6"') + times(3, i => rect(cx + 2 + i * 5, 64, 4, 9, "#7a4030"));
    // Windows: some lit, with glazing bars, sills and the odd figure working late.
    for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) {
        const x = 170 + c * 47, y = 134 + r * 44 + (r ? 2 : 0), on = rand() < (rainy ? 0.35 : 0.55), w = 20, h = 28;
        if ((c === 4 || c === 5) && r === 2) continue;
        if (c === 4 || c === 5) { if (r === 0) continue; }
        mid += rect(x - 3, y - 3, w + 6, h + 5, hi, 'opacity="0.26"') + rect(x, y, w, h, on ? k.lin([[0, "#ffe2a0"], [1, "#e09a42"]]) : rainy ? "#1b2230" : "#2a1c2c") + (on ? "" : poly([[x, y + h], [x + w * 0.6, y], [x + w, y], [x + w * 0.4, y + h]], hi, 'opacity="0.13"')) + (on && rand() < 0.3 ? path(`M${x + 6} ${y + h}v-10q0 -4 4 -4v-1a3 3 0 1 1 3 0v1q4 0 4 4v10Z`, "#3a2214", 'opacity="0.85"') : "") + stroke(`M${x + w / 2} ${y}v${h}M${x} ${y + h / 3}h${w}M${x} ${y + h * 2 / 3}h${w}`, lo, 1.1) + rect(x - 4, y + h + 1, w + 8, 2.6, hi, 'opacity="0.4"');
        if (on) k.live(k.glow(x + w / 2, y + h / 2, 26, "#ffc86a", 0.3, c % 2 ? "flicker alt" : "flicker"));
    }
    // Clock tower and portico.
    mid += face(364, 26, 72, 108) + rect(358, 22, 84, 6, stoneC) + rect(358, 22, 84, 1.4, hi, 'opacity="0.7"') + texPath("M360 22L400 -34L440 22Z", rainy ? "#252a34" : "#33222c", "stone") + stroke("M360 22L400 -34L440 22", hi, 1.4, 'opacity="0.7"') + line(400, -34, 400, -50, lo, 2) + stroke("M392 -44H410L406 -41", lo, 2);
    mid += clockFace(k, 400, 66, 20, { hour: rainy ? 4 : 6, minute: rainy ? 40 : 15, ring: stoneC }) + times(4, i => rect(376 + i * 13, 98, 7, 20, lo, 'opacity="0.7"'));
    mid += texPath("M340 212L400 188L460 212Z", stoneC, "stone") + stroke("M340 212L400 188L460 212", hi, 1.4, 'opacity="0.7"') + rect(340, 212, 120, 7, stoneC) + rect(340, 212, 120, 1.2, hi, 'opacity="0.6"') + rect(352, 219, 96, 82, "#120a0c") + rect(380, 232, 40, 70, k.lin([[0, "#ffdf9a"], [1, "#b8702c"]])) + texRect(380, 240, 19, 62, "#3a1e14", "wood-v") + texRect(401, 240, 19, 62, "#3a1e14", "wood-v") + [346, 366, 424, 444].map(x => rect(x, 219, 10, 78, k.lin([[0, lo], [0.4, hi], [1, stoneC]], 0, 0, 1, 0), 'opacity="0.9"')).join("") + times(3, i => rect(334 - i * 7, 288 + i * 5, 132 + i * 14, 6, stoneC) + rect(334 - i * 7, 288 + i * 5, 132 + i * 14, 1, hi, 'opacity="0.55"'));
    mid += text(400, 208, "RIDGEWELL", { size: 7.5, fill: hi, anchor: "middle", extra: 'letter-spacing="1.6"' });
    mid += ivy(6, 152, 300, 70, 130) + ivy(8, 590, 300, 62, 110);
    k.layer(0.25, mid);

    const leaves = rainy ? null : ["#c0562a", "#e08a3a", "#8a3a24", "#f0a848"];
    let trees = tree(15, 74, 300, 290, { color: "#0f0a10", hi, leaves }) + tree(29, 742, 302, 270, { color: "#0f0a10", hi, leaves, lean: -0.08 });
    trees += rect(-60, 292, 920, 60, rainy ? "#1a1e24" : "#24161a") + path("M340 345L384 292H416L470 345Z", rainy ? "#4a515e" : "#7a5444") + path("M340 345L384 292H416L470 345Z", "url(#tex-stone)") + (rainy ? ellipse(420, 318, 34, 4, "#aeb9cb", 'opacity="0.5"') + ellipse(250, 312, 46, 4, "#aeb9cb", 'opacity="0.35"') : times(60, () => ellipse(between(rand, -40, 840), between(rand, 294, 318), 2, 1, "#d0702e", 'opacity="0.8"')));
    k.layer(0.5, trees);

    let front = railings(-60, 330, 232, 90, { hi }) + railings(474, 860, 232, 90, { hi });
    for (const x of [330, 456]) front += texRect(x, 214, 18, 130, stoneC, "stone") + rect(x, 214, 2, 130, hi, 'opacity="0.5"') + rect(x - 4, 208, 26, 7, stoneC) + rect(x - 4, 208, 26, 1.4, hi, 'opacity="0.7"') + circle(x + 9, 199, 9, stoneC) + circle(x + 6.4, 196, 3.4, hi, 'opacity="0.5"');
    front += gaslamp(k, 288, 178, 1.25, { glowR: 84, post: 140 }) + (rainy ? k.pool(288, 306, 80, 8, "#ffcf7a", 0.5) : "");
    k.layer(0.8, front);
    return k.finish(rainy ? { fog: "#a9b4c6", density: 0.75 } : { fog: "#f0a878", density: 0.4 });
}

export function hearing_room() {
    const k = makeKit("hr");
    let back = wall(k, { top: "#4a3825", bottom: "#1a110a", texture: "stone", strength: 0.8 });
    [-6, 104, 626, 736].forEach((x, i) => { back += archWindow(k, 70 + i, x, 30, 70, 132, { sky: NIGHT_GLASS }); windowBeam(k, x + 8, 156, 54, 150, i < 2 ? 70 : -70, "#bcd0ff", 0.2); });
    back += times(6, i => { const x = -50 + i * 180; return stroke(`M${x} -30Q${x + 90} 34 ${x + 180} -30`, "#1a0e06", 9) + stroke(`M${x} -26Q${x + 90} 38 ${x + 180} -26`, "#a87846", 1.1, 'opacity="0.6"'); });
    back += panelling(k, -60, 172, 920, 60, { cols: 16 });
    // The banner.
    back += rect(318, -6, 164, 6, BRASS.base) + texPath("M326 0H474V152L437 140L400 158L363 140L326 152Z", k.lin([[0, "#3a0c18"], [0.2, "#8a2238"], [0.38, "#5a1424"], [0.62, "#8a2238"], [0.8, "#4a101e"], [1, "#7a1c30"]], 0, 0, 1, 0), "cloth") + stroke("M333 6H467V143L437 132L400 149L363 132L333 143Z", "#e2b550", 1.8) + boardCrest(400, 66, 1.05) + times(24, i => line(328 + i * 6.3, 150 - Math.abs((i % 12) - 6) * 1.2, 328 + i * 6.3, 158 - Math.abs((i % 12) - 6) * 1.2, "#e2b550", 1));
    back += gaslamp(k, 250, 78, 1.25) + gaslamp(k, 550, 78, 1.25, { side: 1 });
    k.layer(0.08, back);

    let mid = texPath("M360 206V112Q362 92 384 90Q400 74 416 90Q438 92 440 112V206Z", "#4a1420", "cloth") + stroke("M364 206V113Q366 96 386 94Q400 80 414 94Q434 96 436 113V206", "#e2b550", 2) + circle(400, 86, 4, "#e2b550");
    for (let i = 0; i < 9; i++) if (i !== 4) mid += boardMember(200 + i, 148 + i * 63, 200, 1.02);
    // Lady Harrowgate in the chair: plum silk, pearls, a single plume.
    mid += path("M370 204C370 178 384 170 392 168H408C416 170 430 178 430 204Z", "#6a2440") + path("M392 168L400 186L408 168Z", "#e6c0a8") + times(9, i => circle(392 + i * 2, 172 + Math.sin(i / 8 * 3.14) * 6, 1.2, "#fff6e8")) + rect(396, 158, 8, 12, "#e0b898") + ellipse(400, 149, 10, 13, "#e6c0a8") + path("M388 150C382 118 418 118 412 150C410 140 406 137 400 137S390 140 388 150Z", "#d8d4e0") + path("M390 134C386 112 414 110 412 132C406 126 396 126 390 134Z", "#eceaf4") + path("M404 116C402 92 418 82 432 84C422 92 414 102 409 118Z", "#0c0a10") + stroke("M396 149h2M402 149h2", "#1a1010", 1.4) + stroke("M397 156Q400 157.4 403 156", "#8a2a3a", 1.2);
    mid += texRect(100, 196, 600, 9, "#2f6a48", "cloth") + rect(100, 196, 600, 1.2, "#9fe0b4", 'opacity="0.5"') + texRect(108, 205, 584, 84, k.lin([[0, "#24553a"], [1, "#0c2216"]]), "cloth") + times(30, i => stroke(`M${118 + i * 19.6} 206Q${114 + i * 19.6} 244 ${119 + i * 19.6} 288`, "#081a10", 1.6, 'opacity="0.5"')) + rect(108, 278, 584, 3, "#d9b04a", 'opacity="0.75"') + times(97, i => line(110 + i * 6, 281, 110 + i * 6, 288, "#d9b04a", 1, 'opacity="0.6"'));
    mid += papers(3, 230, 195, 4, 40, { w: 22, h: 7 }) + papers(4, 560, 195, 5, 60, { w: 22, h: 7 }) + inkwell(k, 330, 197, 0.6) + quill(332, 188, 0.36) + inkwell(k, 480, 197, 0.6) + quill(482, 188, 0.36) + bookStack(k, 2, 632, 197, 3, 0.5) + texPath("M436 197L440 190H458L462 197Z", "#5a3a1e", "wood") + rect(446, 182, 6, 9, "#7a5230");
    for (const x of [198, 292, 512, 604]) mid += path(`M${x} 197V181Q${x} 178 ${x + 3} 176V170H${x + 8}V176Q${x + 11} 178 ${x + 11} 181V197Z`, "#cfe2f4", 'opacity="0.55"') + line(x + 2.4, 194, x + 2.4, 182, "#fff", 0.9, 'opacity="0.8"');
    k.layer(0.28, mid);

    k.layer(0.55, floor(k, 280, 345) + audienceRow(71, 276, { scale: 0.86, gap: 45 }));
    k.layer(0.8, texRect(-60, 268, 920, 9, "#4a2f19", "wood") + rect(-60, 268, 920, 1.3, "#d8a064", 'opacity="0.7"') + times(47, i => texRect(-50 + i * 20, 277, 6, 70, "#2a180b", "wood-v", 0.6) + rect(-50 + i * 20, 277, 1, 70, "#a87040", 'opacity="0.5"')));
    return k.finish({ fog: "#b08c66", density: 0.42, shafts: [{ x: 400, y: -20, w: 110, reach: 300, slant: 0, color: "#ffdca0", strength: 0.28 }] });
}

export function quiet_ward() {
    const k = makeKit("qw");
    const place = corridorSpace(k, { x0: 352, x1: 448, y0: 96, y1: 172 });
    const { far, wallAt, quad, floorAt, ceilingAt } = place;
    const tiles = batch();
    const rand = rng(8);
    let back = rect(-60, -45, 920, 390, "#2c3a35");
    back += texPoly([ceilingAt(0, 0), ceilingAt(1, 0), ceilingAt(1, 1), ceilingAt(0, 1)], k.lin([[0, "#5f716a"], [1, "#8b9d95"]]), "plaster");
    const T = i => 1 - (1 - i / 34) ** 1.6;
    for (const side of [-1, 1]) {
        back += poly(quad(side, 0, 1, 0, 1), k.lin([[0, "#93a69e"], [1, "#b9cac2"]], side < 0 ? 0 : 1, 0, side < 0 ? 1 : 0, 0));
        // Glazed tiles: grout lines converge, a few tiles are cracked or stained.
        for (let i = 0; i < 34; i++) tiles.line(...wallAt(side, T(i), 0.02), ...wallAt(side, T(i), 1), "#5a6c65", 0.7, 0.65);
        for (let v = 0; v <= 18; v++) tiles.line(...wallAt(side, 0, v / 18), ...wallAt(side, 1, v / 18), "#5a6c65", 0.7, 0.65);
        for (let i = 0; i < 70; i++) {
            const c = Math.floor(rand() * 33), v = Math.floor(rand() * 18) / 18;
            tiles.d(`M${quad(side, T(c), T(c + 1), v, v + 1 / 18).map(p => p.map(r1).join(" ")).join("L")}Z`, rand() < 0.5 ? "#f2fffa" : "#40544c", r1(0.1 + rand() * 0.22));
        }
        tiles.d(`M${quad(side, 0, 1, 0.6, 0.6 + 1 / 18).map(p => p.map(r1).join(" ")).join("L")}Z`, "#2f5a50", 0.85);
    }
    back += tiles;
    const floorTiles = batch();
    for (let i = 0; i <= 22; i++) floorTiles.line(...floorAt(i / 22, 0), ...floorAt(i / 22, 1), "#3c4a45", 0.8, 0.7);
    for (let i = 0; i <= 20; i++) floorTiles.line(...floorAt(0, T(i * 1.7)), ...floorAt(1, T(i * 1.7)), "#3c4a45", 0.8, 0.7);
    const floorPts = [floorAt(0, 0), floorAt(1, 0), floorAt(1, 1), floorAt(0, 1)];
    back += texPoly(floorPts, k.lin([[0, "#a7bab2"], [1, "#5d6e67"]]), "stone", 0.8) + floorTiles + poly([floorAt(0.36, 0), floorAt(0.64, 0), floorAt(0.6, 1), floorAt(0.4, 1)], "#eafff6", 'opacity="0.22" filter="url(#fx-soft4)"');
    back += texRect(far.x0, far.y0, 96, 76, "#4a5a54", "stone") + rect(378, 110, 44, 62, "#1d2824") + rect(381, 113, 18, 59, "#37463f") + rect(401, 113, 18, 59, "#37463f") + rect(385, 118, 10, 12, "#d9f0e6", 'opacity="0.7"') + rect(405, 118, 10, 12, "#d9f0e6", 'opacity="0.7"') + text(400, 107, "QUIET WARD", { size: 5.6, fill: "#dcebe4", anchor: "middle", extra: 'letter-spacing="0.8"' });
    k.layer(0.05, back);

    let mid = "";
    let number = 1;
    for (const [t, w] of [[0.1, 0.13], [0.36, 0.1], [0.565, 0.075], [0.73, 0.052]]) for (const side of [-1, 1]) {
        const at2 = (f, v) => wallAt(side, lerp(t, t + w, f), v), q = (a, b, c, d) => [at2(a, c), at2(b, c), at2(b, d), at2(a, d)];
        const size = lerp(1, 0.24, t);
        mid += poly(q(-0.12, 1.12, 0.27, 1), "#2a3631") + texPoly(q(0, 1, 0.3, 1), "#5b6f67", "stone", 0.7) + stroke(`M${at2(0, 0.3).map(r1).join(" ")}L${at2(1, 0.3).map(r1).join(" ")}`, "#d9f0e6", 1, 'opacity="0.6"');
        mid += poly(q(0.2, 0.8, 0.38, 0.54), "#0c1412") + (number % 3 ? poly([at2(0.38, 0.54), at2(0.4, 0.45), at2(0.5, 0.41), at2(0.6, 0.45), at2(0.62, 0.54)], "#93a59d", 'opacity="0.55"') : "") + times(5, i => line(...at2(0.2 + (i + 0.5) * 0.12, 0.38), ...at2(0.2 + (i + 0.5) * 0.12, 0.54), "#b4c6be", Math.max(0.7, 2.6 * size))) + stroke(`M${q(0.2, 0.8, 0.38, 0.54).map(p => p.map(r1).join(" ")).join("L")}Z`, "#1a2420", 1.6);
        mid += [0.36, 0.62, 0.9].map(v => line(...at2(0.02, v), ...at2(0.98, v), "#2a3631", 2.4 * size + 0.6) + [0.08, 0.5, 0.92].map(f => circle(...at2(f, v), 1.7 * size + 0.3, "#c3d4cc")).join("")).join("");
        mid += poly(q(0.3, 0.7, 0.68, 0.74), "#1a2420") + circle(...at2(0.12, 0.66), 4 * size + 0.6, "#c9b26a");
        const [nx, ny] = at2(0.5, 0.34);
        mid += text(nx, ny + 2 * size, String(number++), { size: r1(15 * size + 2), fill: "#eafff6", anchor: "middle" });
    }
    // One cell has drawings of a cat, in burnt match, creeping out around its frame.
    const cat = (x, y, s) => at(x, y, stroke("M-9 0C-12 -10 -4 -14 2 -12L4 -17L7 -13L10 -17L11 -11C14 -7 11 -3 8 -4C9 -2 8 0 7 0ZM-9 0C-16 0 -16 -9 -12 -10M6 -9h0.5M9.6 -9h0.5", "#161a18", 1, 'opacity="0.7"'), { s });
    mid += cat(...wallAt(-1, 0.3, 0.8), 0.9) + cat(...wallAt(-1, 0.27, 0.72), 0.7) + cat(...wallAt(-1, 0.325, 0.7), 0.6);
    for (const t of [0.2, 0.52, 0.72]) {
        const [x, y] = ceilingAt(0.5, t), s = lerp(1.7, 0.4, t);
        mid += line(x, y - 4, x, y + 16 * s, "#22302a", 1.4) + path(`M${x - 5 * s} ${y + 16 * s}h${10 * s}l${13 * s} ${10 * s}h${-36 * s}Z`, "#22302a") + ellipse(x, y + 26 * s, 13 * s, 2.6 * s, "#f6fff8");
        k.light(x, y + 28 * s, 100 * s, "#e6fff2", { opacity: 0.55, strength: s });
    }
    mid += person(404, 171, 44, { coat: "#c9d6d0", skirt: true, hat: "none", hair: "#3a3430", rim: "#ffffff" });
    k.layer(0.25, mid);

    const trolley = `${rect(590, 236, 110, 5, "#c9d6d0")}${rect(590, 236, 110, 1.2, "#fff")}${rect(596, 278, 98, 4, "#9fb0a8")}${[596, 690].map(x => rect(x, 236, 3.4, 76, "#8a9c94") + circle(x + 1.7, 315, 5, "#22302a")).join("")}${times(4, i => rect(606 + i * 17, 224, 11, 12, "#eafff6", 'opacity="0.55"') + rect(606 + i * 17, 230, 11, 6, ["#8a6dff", "#c94a5a", "#3fbbff", "#e0b659"][i], 'opacity="0.8"') + rect(608 + i * 17, 220, 7, 4, "#4a3a2a"))}${papers(11, 640, 275, 4, 26, { w: 22, h: 7 })}`;
    k.layer(0.7, trolley + k.shade(-60, 220, 920, 130, "down", 0.5));
    return k.finish({ fog: "#d3e6dd", density: 0.55 });
}

export function board_archive() {
    const k = makeKit("ba");
    let back = wall(k, { top: "#3f2e1a", bottom: "#150d06" });
    back += cabinets(k, 83, -60, 330, 34, 196, { dim: 0.28, cell: 27, drawer: 16 }) + cabinets(k, 84, 470, 860, 34, 196, { dim: 0.28, cell: 27, drawer: 16 });
    back += archWindow(k, 12, 350, 18, 100, 160, { sky: ["#6a80a8", "#1c2740"] }) + cornice(-60, -4, 920) + rect(-60, 24, 920, 3, BRASS.base, 'opacity="0.7"');
    windowBeam(k, 362, 150, 76, 150, 0, "#cfdcff", 0.24);
    k.layer(0.08, back);

    let mid = floor(k, 228, 345, { kind: "flags", near: "#4a3a26", far: "#1e150b" });
    mid += cabinets(k, 85, -60, 190, -16, 300, { cell: 40, drawer: 27 }) + cabinets(k, 86, 612, 862, -16, 300, { cell: 40, drawer: 27 });
    mid += pendant(k, 262, -40, 104, 1, { metal: "#1a1008", hi: "#c79a5a" }) + pendant(k, 540, -40, 104, 1, { metal: "#1a1008", hi: "#c79a5a" });
    mid += ladder(196, -20, 256, 300, 28);
    mid += times(3, i => rect(560 - i * 3, 270 - i * 20, 52, 19, "#7a5a34") + rect(560 - i * 3, 270 - i * 20, 52, 1.2, "#d9b078", 'opacity="0.7"') + rect(576 - i * 3, 276 - i * 20, 20, 7, "#eadfbe") + text(586 - i * 3, 282 - i * 20, ["1843", "1844", "1845"][i], { size: 6, fill: "#3a2814", anchor: "middle" }));
    k.layer(0.35, mid);

    // The waking Ledger beneath its glass dome.
    k.light(400, 196, 120, "#ffe6a8", { cls: "breathe", opacity: 0.6, strength: 1.4 });
    let front = texRect(344, 238, 112, 110, "#3a2413", "wood-v") + panelling(k, 350, 250, 100, 70, { cols: 2 }) + texRect(334, 228, 132, 11, "#6a4526", "wood") + rect(334, 228, 132, 1.4, "#ffd9a0", 'opacity="0.7"') + ellipse(400, 228, 54, 7, BRASS.base) + ellipse(400, 226, 52, 6, "#1a0f08");
    front += openBook(k, 400, 222, 80, { rows: 6 });
    k.live(`<g class="pulse">${stroke("M372 188q6 -12 0 -22M388 184q8 -14 1 -28M414 184q-7 -13 1 -26M430 188q-6 -10 1 -20", "#ffe9b0", 1.4, 'opacity="0.8"')}</g>${times(6, i => `<g class="twinkle${i % 2 ? " alt" : ""}">${text(364 + i * 13, 182 - (i % 3) * 9, "ampirw"[i], { size: 10, fill: "#ffe9b0", extra: 'font-style="italic"' })}</g>`)}`);
    front += path("M350 226V176Q352 128 400 124Q448 128 450 176V226Z", k.lin([[0, "#dcebff", 0.2], [0.2, "#fff", 0.05], [0.8, "#fff", 0.04], [1, "#dcebff", 0.24]], 0, 0, 1, 0)) + stroke("M350 226V176Q352 128 400 124Q448 128 450 176V226", "#e6f0ff", 1.5, 'opacity="0.75"') + stroke("M359 214V178Q362 146 386 136", "#fff", 3, 'opacity="0.45"') + circle(400, 120, 5, BRASS.base) + circle(398.6, 118.4, 1.8, BRASS.hi);
    front += waxSeal(400, 262, 8) + papers(12, 320, 306, 4, 40) + papers(13, 500, 308, 5, 50);
    k.layer(0.7, front);
    return k.finish({ fog: "#d9b070", density: 0.45, shafts: [{ x: 400, y: 0, w: 80, reach: 290, slant: 0, color: "#cfdcff", strength: 0.4 }] });
}

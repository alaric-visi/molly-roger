// People who fill the scenes: passers-by, crowds, the Board, the grammar police.
// (The speaking cast are in portraits/.)
import { rng, between, pick, times } from "./random.js";
import { rect, path, stroke, line, circle, ellipse, at, r1 } from "./svg.js";

const SKIN = ["#c99a78", "#b07f5c", "#e0b898", "#8a5c3e", "#d6a888"];
const HAIR = ["#2a1a10", "#120c0a", "#5a3a1e", "#7a5a34", "#8c8478", "#3a2418"];

const HATS = {
    none: () => "",
    top: c => path("M-8 -101L-7 -121H8L9 -101Z", c) + rect(-8.4, -106, 17, 3.4, "#000", 'opacity="0.5"') + ellipse(0.5, -101, 14, 2.6, c) + line(5.6, -119, 6.4, -103, "#fff", 0.9, 'opacity="0.25"'),
    bonnet: c => path("M-10 -87C-13 -107 6 -112 13 -98C14 -94 12 -92 9 -94C4 -97 0 -92 -1 -86C-4 -83 -9 -83 -10 -87Z", c) + stroke("M-7 -85C-9 -101 4 -106 11 -97", "#fff", 0.8, 'opacity="0.25"') + stroke("M1 -85Q4 -80 6 -78", c, 1.6),
    tricorn: () => path("M-9 -97C-8 -110 8 -110 9 -97Z", "#1b1624") + path("M-19 -99C-11 -108 -4 -107 2 -106C9 -107 15 -104 20 -97C13 -94 9 -96 2 -97C-5 -97 -10 -93 -14 -94C-17 -95 -19 -97 -19 -99Z", "#100c18") + stroke("M-19 -99C-11 -108 -4 -107 2 -106C9 -107 15 -104 20 -97", "#e8b84a", 1.4),
    cap: c => path("M-9 -96C-9 -106 9 -107 10 -97L15 -95C13 -93 8 -94 -9 -93Z", c) + stroke("M-7 -98C-5 -104 6 -104 8 -99", "#fff", 0.7, 'opacity="0.3"'),
    helmet: c => path("M-10 -95C-10 -116 -4 -121 0 -122C5 -121 10 -115 11 -95L14 -92H-13Z", c) + circle(0, -123, 2, "#cfd8f0") + path("M1 -109l3 3.5l-3 4l-3 -4Z", "#e6ecff") + stroke("M-7 -97C-7 -112 -3 -118 0 -119", "#fff", 1, 'opacity="0.3"')
};

/**
 * One Victorian, full length, 100 units tall before scaling, facing right.
 * skirt: true for a full skirt. rim: colour of the light catching their edge.
 */
export function person(x, feet, height, { hat = "none", coat = "#1c1720", skirt = false, skin = SKIN[0], hair = HAIR[0], rim = "#ffcf8a", trousers = "#120e14", flip = false, back = false, held = "", opacity = 1 } = {}) {
    const legs = skirt
        ? path("M-9 -54C-13 -34 -22 -12 -23 -1Q0 3 23 -1C22 -14 13 -34 9 -54Z", coat) + stroke("M-6 -50C-9 -30 -14 -12 -15 -1M0 -50V0M6 -50C8 -30 13 -14 15 -1", "#000", 1, 'opacity="0.4"') + stroke("M9 -54C13 -34 22 -14 23 -1", rim, 1.1, 'opacity="0.7"')
        : path("M-8 -46L-9 -2H-1L0 -38L2 -2H10L8 -46Z", trousers) + path("M-10 -3H-1V0H-10ZM2 -3H12V0H2Z", "#050305") + stroke("M8 -44L10 -3", rim, 0.9, 'opacity="0.55"');
    const torso = path("M-11 -76C-13 -60 -11 -48 -12 -34H-2L0 -44L3 -34H12C11 -50 13 -60 11 -76Q6 -82 0 -82T-11 -76Z", coat) + (back ? stroke("M0 -80V-46", "#000", 0.8, 'opacity="0.5"') : path("M-2 -81L2 -62L6 -80Z", "#e8dec8") + path("M0 -79L2 -68L4 -79Z", "#7a2a2a") + stroke("M-3 -81L1 -60M7 -80L3 -60", "#000", 0.9, 'opacity="0.45"') + times(3, i => circle(3, -57 + i * 5, 0.7, "#e0b659")));
    const arm = path("M-9 -76C-14 -66 -14 -56 -11 -47L-7 -48C-8 -58 -7 -66 -5 -72Z", coat, 'stroke="#000" stroke-opacity="0.35" stroke-width="0.6"') + path("M9 -76C14 -66 15 -58 14 -48L10 -48C10 -58 8 -66 6 -72Z", coat) + circle(12, -46.5, 2.2, skin) + stroke("M10.6 -75C15 -66 15.6 -58 14.6 -49", rim, 1.1, 'opacity="0.8"');
    const face = back
        ? circle(0, -92, 8, hair)
        : path("M-7 -92C-7 -101 7 -102 8 -93L10 -89.6L8 -88.6C8 -84 5 -82 1 -82C-4 -82 -7 -86 -7 -92Z", skin) + path("M-8 -90C-10 -103 6 -104 8 -96C2 -98 -2 -95 -3 -90C-3 -86 -5 -84 -7 -85Z", hair) + circle(5, -92.4, 0.8, "#120a08") + stroke("M8 -97L10 -89.6L8 -88C8 -85 6 -82.6 3 -82", rim, 0.8, 'opacity="0.8"');
    return at(x, feet, `${ellipse(0, 0, 18, 2.4, "#000", 'opacity="0.35"')}${legs}${rect(-3.4, -84, 6.4, 6, skin)}${torso}${arm}${face}${HATS[hat](hat === "helmet" ? coat : "#17121a")}${held}`, { s: height / 100, flip, attrs: `opacity="${opacity}"` });
}

/** One head seen from behind, about 40 wide, neck at (0, 0). */
function headFromBehind(rand, { rim, coats }) {
    const hair = pick(rand, HAIR), coat = pick(rand, coats), style = Math.floor(rand() * 6), tilt = between(rand, -7, 7);
    const locks = times(7, i => `M${r1(-7 + i * 2.3)} -29Q${r1(-9 + i * 3)} -18 ${r1(-7 + i * 2.3)} -7`);
    const hairdo = [
        "", // short
        path("M-6 -30A6 6 0 1 1 6 -30Z", hair) + stroke("M-4 -33Q0 -37 4 -33", rim, 0.8, 'opacity="0.6"'), // bun
        stroke("M0 -10C-3 -2 3 4 0 12", hair, 5) + stroke("M-2 -7l4 3l-4 4l4 4l-4 4", rim, 0.7, 'opacity="0.4"') + rect(-3, 11, 6, 3, "#9a3a3a"), // plait
        path("M-15 -22Q0 -26 15 -22L13 -19Q0 -22 -13 -19Z", "#0c0a10") + path("M-10 -22L-9 -42Q0 -45 9 -42L10 -22Z", "#0c0a10") + stroke("M9 -41L10 -23", rim, 1, 'opacity="0.7"'), // top hat
        path("M-12 -20C-13 -36 13 -36 12 -20Q0 -24 -12 -20Z", "#2a2226") + stroke("M2 -31C9 -30 12 -26 12 -21", rim, 1, 'opacity="0.7"'), // cap
        path("M-11 -14C-16 -34 16 -34 11 -14Q8 -4 11 2H-11Q-8 -4 -11 -14Z", hair) // long
    ][style];
    return `<g transform="rotate(${r1(tilt)})">${rect(-4.5, -10, 9, 12, "#a87c5c")}${circle(-10.4, -17, 2.3, "#a87c5c")}${circle(10.4, -17, 2.3, "#a87c5c")}${path("M-10.5 -17C-12 -34 12 -34 10.5 -17C10.5 -9 6 -5 0 -5S-10.5 -9 -10.5 -17Z", hair)}${stroke(locks, "#fff", 0.5, 'opacity="0.1"')}${hairdo}${stroke("M1 -30C9 -29 11.4 -23 10.4 -14", rim, 1.1, 'opacity="0.75"')}</g>
        ${path("M-24 24C-23 6 -14 2 -5 0Q0 4 5 0C14 2 23 6 24 24Z", coat)}${path("M-7 -1Q0 5 7 -1L8 3Q0 9 -8 3Z", "#e6dcc8", 'opacity="0.85"')}${stroke("M6 1C15 3 22 8 23.4 22", rim, 1.1, 'opacity="0.6"')}${stroke("M0 7V24M-13 8Q-15 16 -14 24M13 8Q15 16 14 24", "#000", 0.8, 'opacity="0.4"')}`;
}

/** A row of an audience, seen from behind. Nearer rows want a larger scale. */
export function audienceRow(seed, y, { scale = 1, gap = 40, rim = "#ffc987", coats = ["#1f1a24", "#2a1c18", "#18222a", "#2c2430", "#1c2620"], x0 = -40, x1 = 840, skip = 0.04 } = {}) {
    const rand = rng(seed);
    const heads = [];
    for (let x = x0 + rand() * gap; x < x1; x += gap * scale * between(rand, 0.86, 1.16)) {
        const body = headFromBehind(rand, { rim, coats });
        if (rand() >= skip) heads.push(at(x, y - rand() * 5, body, { s: scale * between(rand, 0.92, 1.08) }));
    }
    return `<g>${heads.join("")}</g>`;
}

/** A member of the Board, seated behind the table: grey coat, spectacles, permanent mild disappointment. */
export function boardMember(seed, x, y, s = 1) {
    const rand = rng(seed);
    const skin = pick(rand, SKIN), hair = pick(rand, ["#8c8478", "#b8b0a0", "#5a5048", "#d8d0c0"]), bald = rand() < 0.4, whiskers = rand() < 0.5;
    return at(x, y, `${path("M-27 0C-27 -22 -17 -28 -7 -31H7C17 -28 27 -22 27 0Z", "#6a6e78")}${path("M-27 0C-27 -22 -17 -28 -7 -31H7C17 -28 27 -22 27 0Z", "url(#tex-cloth)")}${path("M-7 -31L0 -6L7 -31L3 -34H-3Z", "#eae2d0")}${path("M-3 -30L0 -10L3 -30Z", "#20242c")}${stroke("M-8 -31L-1 -3M8 -31L1 -3M-18 -18L-15 0M18 -18L15 0", "#2c3038", 1.2)}
        ${rect(-4, -38, 8, 8, skin)}${path("M-10 -48C-11 -62 11 -62 10 -48C10 -39 6 -34 0 -34S-10 -39 -10 -48Z", skin)}${path("M0 -61C9 -61 11 -54 10 -48C10 -40 6 -34 0 -34C5 -40 5 -54 0 -61Z", "#000", 'opacity="0.14"')}
        ${path(bald ? "M-10.6 -47C-12 -55 -9 -57 -8 -58C-8 -52 -9 -50 -9 -45ZM10.6 -47C12 -55 9 -57 8 -58C8 -52 9 -50 9 -45Z" : "M-10.6 -46C-13 -64 13 -65 10.6 -46C10 -53 7 -56 0 -56S-10 -53 -10.6 -46Z", hair)}${whiskers ? path("M-10 -46C-11 -38 -7 -34 -4 -35C-7 -39 -8 -42 -8 -46ZM10 -46C11 -38 7 -34 4 -35C7 -39 8 -42 8 -46Z", hair) : ""}
        ${[-4.4, 4.4].map(ex => circle(ex, -48.6, 3.1, "#dfeaf6", 'opacity="0.2"') + circle(ex, -48.6, 3.1, "none", 'stroke="#d8b45a" stroke-width="0.8"') + path(`M${ex - 2} -48.4Q${ex} -50.4 ${ex + 2} -48.4Q${ex} -47 ${ex - 2} -48.4Z`, "#f4ece0") + circle(ex, -48.6, 1, "#1a1412") + stroke(`M${ex - 2.2} -48.6Q${ex} -51 ${ex + 2.2} -48.6`, "#3a2418", 0.7) + line(ex - 2, -50.6, ex, -50, "#fff", 0.7)).join("")}${line(-1.3, -48.8, 1.3, -48.8, "#d8b45a", 0.8)}${stroke("M-7 -53.4L-2 -52.6M7 -53.4L2 -52.6", hair, 1.1)}${stroke("M0 -47L-1.2 -42.6H1", "#5a3a28", 0.7)}${stroke("M-3.4 -38.2Q0 -40 3.4 -38.2", "#6a3a30", 1)}`, { s });
}

/** Grammar policeman, from behind, holding a bullseye lantern. dir: which way the lantern points. */
export const constable = (x, feet, height, dir, { coat = "#141a38", rim = "#a9b6ff" } = {}) => at(x, feet, `
    ${path("M-11 -46L-12 -2H-2L0 -38L2 -2H12L11 -46Z", "#0b0f24")}${path("M-14 -78C-17 -60 -14 -44 -16 -28H16C14 -44 17 -60 14 -78Q8 -84 0 -84T-14 -78Z", coat)}${rect(-15, -50, 30, 4, "#0a0c1a")}${rect(-3, -51, 6, 6, "#c9a24a")}${stroke("M0 -82V-52M-9 -46L-10 -29M9 -46L10 -29", "#000", 0.8, 'opacity="0.5"')}
    ${path("M10 -78C19 -74 24 -66 25 -56L20 -54C18 -62 14 -66 9 -68Z", coat)}${rect(19, -58, 10, 12, "#2a2418", 'rx="2"')}${rect(28, -56, 4, 8, "#ffe9a8")}${path("M20 -58Q24 -66 28 -58", "none", 'stroke="#2a2418" stroke-width="1.6"')}${path("M-12 -78C-19 -68 -20 -56 -18 -46L-13 -46C-14 -58 -11 -66 -8 -72Z", coat)}
    ${rect(-4, -90, 8, 8, "#a87c5c")}${circle(0, -94, 8, "#2a1c14")}${HATS.helmet(coat)}${times(3, i => stroke(`M-17 ${-66 + i * 4}q2 -1.6 4 0`, "#e6ecff", 0.9))}${stroke("M13 -80C17 -60 14 -46 16 -29M9 -98C10 -112 6 -119 1 -121", rim, 1.2, 'opacity="0.8"')}`, { s: height / 100, flip: dir < 0 });

export { SKIN, HAIR };

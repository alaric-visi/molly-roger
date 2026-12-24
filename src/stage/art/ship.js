// The schooner Roger Molly drew in his margins: three masts, billowing canvas,
// gunports, rigging and a lit stern cabin. Drawn in a box about 300 wide,
// centred on the waterline.
import { lerp, times } from "./random.js";
import { path, stroke, line, circle, rect, at, texPath, r1 } from "./svg.js";

const HULL = "M-128 -34C-96 -20 60 -20 104 -40L122 -66L150 -70L142 -34C136 -8 124 10 108 16H-92C-112 6 -122 -12 -128 -34Z";

/** A square sail filled by the wind: seams, reef points and shading. */
function sail(k, x, y, w, h, { cloth, shadow, belly = 0.24 }) {
    const lw = w * 0.86, b = h * belly;
    const d = `M${r1(x - lw / 2)} ${y}Q${x} ${r1(y + b * 0.35)} ${r1(x + lw / 2)} ${y}Q${r1(x + w / 2 + b)} ${r1(y + h * 0.55)} ${r1(x + w / 2)} ${r1(y + h)}Q${r1(x + b * 0.5)} ${r1(y + h - b)} ${r1(x - w / 2)} ${r1(y + h)}Q${r1(x - w / 2 + b)} ${r1(y + h * 0.5)} ${r1(x - lw / 2)} ${y}Z`;
    const seams = times(6, i => {
        const t = (i + 1) / 7, sx = lerp(x - lw / 2, x + lw / 2, t), ex = lerp(x - w / 2, x + w / 2, t);
        return `M${r1(sx)} ${r1(y + 1)}Q${r1(lerp(sx, ex, 0.5) + b * 0.9)} ${r1(y + h * 0.5)} ${r1(ex + b * 0.2)} ${r1(y + h - b * 0.5)}`;
    });
    return texPath(d, k.lin([[0, shadow], [0.35, cloth], [0.75, cloth], [1, shadow]], 0, 0, 1, 0.35), "cloth", 0.7)
        + stroke(seams, shadow, 0.6, 'opacity="0.8"') + stroke(`M${r1(x - w * 0.42)} ${r1(y + h * 0.3)}Q${r1(x + b)} ${r1(y + h * 0.36)} ${r1(x + w * 0.5)} ${r1(y + h * 0.3)}`, shadow, 1.1, 'stroke-dasharray="1 4"')
        + line(x - w * 0.54, y - 1, x + w * 0.54, y - 1, "#1a0f08", 2.6) + line(x - w * 0.54, y - 1.9, x + w * 0.54, y - 1.9, "#a07850", 0.7);
}

const mast = (x, top) => line(x, -20, x, top, "#1a0f08", 4.6) + line(x - 1.2, -20, x - 1.2, top, "#b08558", 1);
const shrouds = (x, top, color) => [-1, 1].map(side => stroke(times(4, i => `M${x} ${top}L${x + side * (12 + i * 6)} -26`), color, 0.55)
    + stroke(times(9, r => { const t = 0.3 + r * 0.075; return `M${r1(x + side * 12 * t)} ${r1(lerp(top, -26, t))}H${r1(x + side * 30 * t)}`; }), color, 0.45)).join("");

const jollyRoger = (x, y, s) => at(x, y, path("M0 0C14 -6 24 6 42 -1C40 8 43 16 41 24C26 30 14 19 0 25Z", "#0b0912") + stroke("M4 3Q16 -2 26 4T40 3", "#5a5470", 0.8) + circle(20, 10, 4.6, "#f3ead4") + rect(17.4, 12.5, 5.2, 3.6, "#f3ead4") + circle(18.4, 10, 1.2, "#0b0912") + circle(21.8, 10, 1.2, "#0b0912") + stroke("M11 21L29 15M11 15L29 21", "#f3ead4", 1.7), { s });

export function ship(k, x, y, s = 1, { cloth = "#f3e6cb", shadow = "#a58c86", hull = "#2a1810", hullHi = "#8a5a38", rope = "#1f1418", lamp = "#ffd27a", rot = 0 } = {}) {
    const planks = times(6, i => `M${-124 + i * 5} ${-28 + i * 7}C-90 ${-15 + i * 6} 60 ${-15 + i * 6} ${128 - i * 3} ${-42 + i * 9}`);
    const gunports = times(8, i => { const gx = -82 + i * 23, gy = -7 + Math.abs(i - 3.5) * -0.7; return rect(gx, gy, 9, 8, "#0a0504") + rect(gx, gy - 3, 9, 3, "#8c2f2a") + circle(gx + 4.5, gy + 4.4, 2.4, "#3a3a44") + rect(gx, gy, 9, 0.8, hullHi); });
    const stern = times(4, i => rect(119 + i * 6, -60 - i * 0.8, 4.4, 10, lamp) + line(121.2 + i * 6, -60, 121.2 + i * 6, -50, "#3a1f10", 0.6)) + times(3, i => rect(118 + i * 7, -43 - i, 5, 7, lamp, 'opacity="0.85"'));
    const rail = times(26, i => { const rx = -118 + i * 8.6, ry = -31 + 9 * Math.sin(Math.PI * i / 25) - (i > 20 ? (i - 20) * 2 : 0); return `M${r1(rx)} ${r1(ry)}v-7`; });
    const body = `
        ${stroke("M-60 -196L-190 -66M-60 -150L-164 -56M20 -222L-60 -196M20 -222L88 -168M88 -168L146 -70M-60 -196L-34 -26M20 -222L48 -26", rope, 0.8)}
        ${path("M-124 -36L-196 -68L-194 -72L-120 -44Z", hull)}${line(-122, -43, -194, -71.5, hullHi, 0.9)}
        ${texPath("M-66 -158Q-104 -118 -150 -62Q-104 -66 -66 -58Z", k.lin([[0, cloth], [1, shadow]]), "cloth", 0.7)}${stroke("M-74 -140Q-100 -108 -134 -64M-70 -120Q-88 -94 -110 -64", shadow, 0.6)}
        ${mast(-60, -200)}${mast(20, -228)}${mast(88, -176)}${shrouds(-60, -140, rope)}${shrouds(20, -160, rope)}${shrouds(88, -124, rope)}
        ${sail(k, -60, -190, 44, 34, { cloth, shadow })}${sail(k, -58, -150, 66, 48, { cloth, shadow })}${sail(k, -56, -95, 80, 54, { cloth, shadow })}
        ${sail(k, 20, -216, 48, 36, { cloth, shadow })}${sail(k, 22, -174, 74, 54, { cloth, shadow })}${sail(k, 24, -112, 90, 64, { cloth, shadow })}
        ${sail(k, 88, -168, 38, 34, { cloth, shadow })}${sail(k, 90, -128, 56, 50, { cloth, shadow })}
        ${texPath(HULL, k.lin([[0, hullHi], [0.3, hull], [1, "#070304"]]), "wood", 1)}${stroke(planks, "#0c0605", 0.8, 'opacity="0.7"')}
        ${stroke("M-128 -33C-96 -19 60 -19 105 -39L122 -65", "#e0b050", 2)}${stroke("M-124 -22C-92 -9 60 -9 132 -36", "#e0b050", 1, 'opacity="0.8"')}
        ${gunports}${stern}${stroke(rail, hullHi, 1.2)}${stroke("M-120 -38C-90 -27 60 -27 100 -46", hullHi, 1.8)}
        ${path("M-126 -40C-138 -46 -146 -40 -150 -50C-142 -52 -134 -56 -124 -48Z", "#e0b050")}
        ${line(148, -70, 152, -88, hull, 2.4)}${circle(153, -91, 4, lamp)}${circle(-60, -201, 2, "#e0b050")}${circle(88, -177, 2, "#e0b050")}
        ${jollyRoger(20, -252, 1)}${line(20, -226, 20, -254, "#1a0f08", 2)}`;
    return at(x, y, body, { s, rot });
}


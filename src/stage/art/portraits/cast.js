// The nine characters. Each function draws one bust, back to front.
import { times } from "../random.js";
import { path, stroke, line, circle, ellipse, rect, text, at, texPath } from "../svg.js";
import { profile, head, lock, strands, spectacles, SKIN } from "./anatomy.js";
import { SHOULDERS, GOLD, garment, trim, buttons, pearls, feather } from "./wardrobe.js";

const STEEL = { base: "#8b929c", hi: "#f2f6fa", lo: "#40454d" };
const LINEN = ["#fffaf0", "#d8cdbc", "#8f8474"];

/** Shirt front and folded neckcloth showing between the lapels. */
const cravat = (k, [hi, mid, lo], knot = true) =>
    path("M96 200C108 206 124 204 132 196L150 262H96Z", k.lin([[0, hi], [1, lo]])) + path("M80 190C94 200 114 200 124 190L128 204C114 212 92 212 78 204Z", mid) + stroke("M82 196Q104 206 125 196M81 201Q104 211 127 201", lo, 0.9, 'opacity="0.7"') + stroke("M82 192Q104 201 124 191.6", hi, 1.2)
    + (knot ? path("M118 200C126 196 134 200 134 208C132 216 122 216 118 210Z", mid) + path("M120 212C116 226 118 240 124 252C132 244 138 228 132 211Z", k.lin([[0, hi], [1, mid]])) + stroke("M124 214Q121 232 125 248M129 213Q131 228 127 242", lo, 0.9, 'opacity="0.7"') : "");

export function molly(k) {
    const hair = ["#170d2e", "#4a2a78", "#b48cff"];
    const coat = ["#8a5ce0", "#4b2d96", "#1c1046"];
    const back = lock(k, 1, "M70 60C42 74 38 112 34 140C30 170 8 190 12 226C16 250 34 262 54 262C80 246 92 224 88 196C80 172 80 140 90 110Z",
        [[[72, 62, 34, 90, 40, 160, 14, 214], [88, 84, 74, 130, 94, 190, 60, 258]]], hair, { n: 46 })
        + strands(4, [48, 100, 28, 130, 34, 160, 4, 182], [56, 150, 44, 190, 10, 220, 2, 236], 8, [hair[1], hair[2]], { w: 1.4, stray: 5 });
    const collar = texPath("M58 214C50 192 56 176 70 164C80 184 100 200 122 206L112 232C90 232 70 226 58 214Z", k.lin([[0, coat[0]], [1, coat[2]]]), "cloth") + trim("M70 164C80 184 100 200 122 206", GOLD, 2.6);
    const lapels = texPath("M92 206C104 220 112 240 114 262H70C72 240 78 220 92 206Z", k.lin([[0, "#a07af0"], [1, "#3a2280"]], 0, 0, 1, 1), "cloth") + trim("M92 206C104 220 112 240 114 262", GOLD, 3) + texPath("M134 206C146 216 156 238 160 262H146C144 240 138 220 130 210Z", "#6a45bc", "cloth") + trim("M132 208C140 222 145 242 146 262", GOLD, 2.6)
        + buttons([[88, 226], [92, 243], [95, 259]]) + trim("M30 236Q46 214 66 212", GOLD, 5) + times(9, i => line(29 + i * 4, 237 - i * 2.7, 24 + i * 4.2, 249 - i * 2, i % 2 ? GOLD.hi : GOLD.base, 1.8));
    const front = lock(k, 7, "M78 70C98 62 128 64 143 72C132 80 116 82 110 92C104 104 110 116 102 130C98 142 90 148 88 158C78 140 74 100 78 70Z",
        [[[140, 72, 118, 78, 108, 90, 104, 128], [82, 72, 76, 100, 82, 130, 88, 156]]], hair, { n: 30 }) + stroke("M108 92C100 112 114 124 104 146C102 152 106 156 110 154", hair[1], 2.4) + stroke("M108 92C100 112 114 124 104 146C102 152 106 156 110 154", hair[2], 0.8);
    const earring = circle(93, 137, 7, "none", `stroke="${GOLD.base}" stroke-width="2.6"`) + stroke("M88 133A7 7 0 0 1 97 131.6", GOLD.hi, 1.2) + circle(93, 128.6, 1.6, GOLD.hi);
    const crown = "M66 62C66 28 92 12 118 16C140 18 150 38 148 62Z";
    const brim = "M26 62C44 50 58 34 80 36C104 38 122 40 146 34C164 32 178 48 190 66C172 78 156 78 146 74C118 62 88 64 62 84C46 84 32 76 26 62Z";
    const tricorn = texPath(crown, k.lin([[0, "#3a3148"], [1, "#0d0a14"]]), "cloth") + stroke("M80 30Q96 22 104 36M124 22Q134 32 130 42", "#000", 2, 'opacity="0.6"')
        + texPath(brim, k.lin([[0, "#4a4058"], [0.55, "#1b1624"], [1, "#0a0810"]]), "cloth") + path("M62 84C88 64 118 62 146 74C156 78 172 78 190 66C176 86 156 88 142 82C116 72 90 76 66 94Z", "#07050c")
        + trim("M26 62C44 50 58 34 80 36C104 38 122 40 146 34C164 32 178 48 190 66", GOLD, 2.8) + stroke("M44 60l7 8M160 46l-3 9 5 5M92 42l3 9", "#6a5f78", 1.3) + path("M100 40l5 5-3 4 5 3-9-2Z", "#000", 'opacity="0.6"')
        + at(116, 53, path("M-6 -3C-6 -11 6 -11 6 -3C6 0 4 1 3.4 4H-3.4C-4 1 -6 0 -6 -3Z", "#f4ecff") + circle(-2.3, -3, 1.8, "#120a20") + circle(2.5, -3, 1.8, "#120a20") + stroke("M-8 6L8 11M8 6L-8 11", "#f4ecff", 2));
    const plume = at(74, 44, feather(62, ["#3a1c74", "#8a5ce0", "#e6d4ff"], 0.6), { rot: -8 });
    return back + garment(k, coat) + head(k, SKIN.ghost, { shape: { nose: 1, chin: 1, brow: 1 }, iris: "#7dffd9", brow: { color: "#2a1658", weight: 1.5 }, lash: 2.2, showEar: false }) + cravat(k, LINEN) + collar + lapels
        + stroke("M118 116L128 122M121 121L126 115", SKIN.ghost.lo, 1.1) + front + earring + plume + tricorn;
}

export function worthington(k) {
    const grey = ["#5f5a56", "#a8a29a", "#f4efe6"];
    const tweed = ["#a87c4c", "#6e4a2a", "#2e1c10"];
    const waistcoat = path("M96 214L142 212L156 262H90Z", k.lin([[0, "#7a3a2c"], [1, "#3a1712"]])) + path("M96 214L142 212L156 262H90Z", "url(#tex-cloth)") + buttons([[133, 226], [137, 240], [140, 254]]) + trim("M137 242Q122 262 104 246", GOLD, 1.6);
    const lapels = texPath("M80 204L98 202L118 262H64C64 238 70 218 80 204Z", k.lin([[0, "#b88c58"], [1, "#4a2f1a"]], 0, 0, 1, 1), "cloth") + stroke("M98 202L118 262M82 222L92 218L90 210", tweed[2], 1.4) + texPath("M134 205L150 214L166 262H152Z", "#8a6038", "cloth");
    const weave = k.clip(SHOULDERS, stroke(times(16, i => `M${10 + i * 12} 200L${50 + i * 12} 262M${60 + i * 12} 200L${10 + i * 12} 262`), "#d8a868", 0.5, 'opacity="0.35"'));
    const brassFeather = at(84, 236, stroke("M-6 12Q0 -4 10 -16", GOLD.base, 1.8) + path("M-3 6C-8 -6 2 -18 12 -20C14 -8 8 4 -3 6Z", GOLD.base) + stroke("M-3 6Q4 -6 11 -18M0 0l-4 -4M3 -5l-4 -5M6 -9l-2 -5M1 0l7 -2M4 -6l6 -1", GOLD.hi, 0.8));
    const hair = lock(k, 3, "M104 60C74 54 46 72 46 104C46 128 54 146 64 162C74 160 80 148 84 132C78 118 78 100 90 92C98 86 104 74 104 60Z", [[[102, 62, 60, 60, 44, 110, 62, 160], [98, 80, 78, 92, 74, 124, 82, 134]]], grey, { n: 34 });
    const whiskers = lock(k, 9, "M93 118C98 128 104 130 110 138C122 146 134 150 138 160C142 172 134 184 118 186C102 184 90 164 84 134Z", [[[94, 120, 104, 134, 128, 148, 134, 182], [86, 132, 88, 156, 100, 176, 116, 186]]], grey, { n: 34 });
    const moustache = lock(k, 12, "M152 126C146 124 140 128 134 134C128 140 122 140 118 137C122 146 134 147 142 142C150 142 158 138 159 132C158 129 156 127 152 126Z", [[[153, 128, 142, 128, 134, 140, 119, 139], [157, 134, 148, 144, 134, 146, 121, 141]]], grey, { n: 13 });
    return garment(k, tweed) + weave
        + head(k, SKIN.ruddy, { shape: { nose: 3, noseDrop: 2, brow: 1 }, iris: "#6a7f8c", brow: { color: "#d8d2c8", weight: 2.8 }, age: 1, lips: 0.4 })
        + cravat(k, ["#fbf6ea", "#5a7a5c", "#24382a"]) + waistcoat + lapels + brassFeather
        + hair + whiskers + moustache + stroke("M112 53Q124 52 132 57M106 52Q118 48 128 53", grey[1], 0.9) + spectacles(GOLD.base, "#fff");
}

export function grace(k) {
    const brown = ["#2c1410", "#7a3f22", "#e09a5c"];
    const dress = ["#4f9ad8", "#24588f", "#0e2646"];
    const bun = lock(k, 5, "M66 74C44 60 22 72 22 94C24 114 46 120 64 108Z", [[[64, 76, 44, 62, 24, 76, 30, 104], [64, 106, 48, 112, 34, 100, 42, 84]]], brown, { n: 22 }) + stroke("M34 84Q46 74 58 84M30 96Q44 86 60 98", brown[0], 1.2);
    const pencil = at(44, 88, rect(-34, -2.4, 62, 4.8, "#e8a53a") + rect(-34, -2.4, 62, 1.4, "#ffe08a") + path("M28 -2.4L37 0L28 2.4Z", "#f0d4a8") + path("M34 -0.8L37 0L34 0.8Z", "#222") + rect(-38, -2.4, 4, 4.8, "#c8c8c8") + rect(-43, -2.4, 5, 4.8, "#d8706a"), { rot: -52 });
    const collar = path("M70 208C72 192 74 184 76 176C92 186 108 186 122 182C124 192 126 200 128 208C110 218 88 218 70 208Z", k.lin([[0, "#fff8ec"], [1, "#b8c4d4"]])) + times(11, i => stroke(`M${75 + i * 5} ${185 + Math.sin(i / 10 * Math.PI) * 4}l0.6 22`, "#8a9ab0", 0.8, 'opacity="0.7"')) + stroke("M76 176C92 186 108 186 122 182", "#fff", 2.4, 'stroke-dasharray="0.4 3.6"');
    const cameo = ellipse(117, 204, 7, 9, GOLD.base) + ellipse(117, 204, 5.2, 7.2, "#2a5a7a") + path("M115 210C113 205 113 199 117 198C120 199 120 202 121 204L119.6 205L120 208L118 210Z", "#fff4e6") + stroke("M111.6 199Q113 196 116 195.4", GOLD.hi, 1.1);
    const hair = lock(k, 8, "M142 68C132 46 102 38 78 50C56 60 48 82 54 108C58 120 64 128 70 132C76 122 78 112 82 100C92 94 98 88 104 82C118 80 134 76 142 68Z",
        [[[141, 67, 110, 50, 74, 60, 58, 96], [104, 82, 88, 92, 78, 104, 70, 130]]], brown, { n: 46 });
    const wisps = stroke("M104 82C100 94 106 104 101 116M107 81C108 92 112 96 108 106M70 132C74 142 68 150 73 160M140 67Q148 72 145 82", brown[1], 1.3) + stroke("M104 82C100 94 106 104 101 116M70 132C74 142 68 150 73 160", brown[2], 0.6);
    const yoke = stroke("M74 212Q80 238 76 262M128 209Q142 232 146 262", dress[2], 1.6) + stroke("M76 212Q82 238 78 262M130 209Q144 232 148 262", dress[0], 0.8) + buttons([[125, 220], [130, 234], [134, 248]], { base: "#e6eef8", hi: "#fff" }, 2.2)
        + path("M44 226Q58 218 66 232Q60 244 48 240Z", "#fff", 'opacity="0.28" filter="url(#fx-soft1)"') + path("M88 242q8 -5 12 1q-2 8 -9 7q-6 -2 -3 -8Z", "#0a1428", 'opacity="0.7"') + circle(104, 252, 1.6, "#0a1428") + circle(85, 256, 1.1, "#0a1428");
    return bun + pencil + garment(k, dress) + yoke
        + head(k, SKIN.fair, { shape: { nose: -2, noseDrop: -1.4, chin: -1, brow: -1 }, iris: "#3f8fbf", brow: { color: "#4a2418", weight: 0.8 }, lash: 2 }) + collar + cameo
        + path("M108 146q7 -4 11 1q-4 5 -10 3Z", "#1c2a48", 'opacity="0.55"') + stroke("M112 121L122 126M115 125L121 129", "#fff", 1.6, 'opacity="0.45"') + hair + wisps + circle(92, 128, 2, "#cfe8ff");
}

export function vane(k) {
    const iron = ["#17181d", "#3c3f48", "#aab2c0"];
    const wool = ["#a0a8b2", "#5d646e", "#24272d"];
    const collar = texPath("M64 214C62 194 68 180 76 170C92 184 112 186 126 180L134 210C112 222 86 222 64 214Z", k.lin([[0, wool[1]], [0.6, wool[0]], [1, "#c8d0d8"]], 0, 0, 1, 0), "cloth") + stroke("M76 170C92 184 112 186 126 180", "#e6ecf2", 1.4) + stroke("M122 182L130 212", wool[2], 1.6) + buttons([[119, 194], [122, 206]], STEEL, 2.8);
    const placket = path("M118 214L134 210L154 262H124Z", "#474d56") + stroke("M118 214L124 262", "#ccd4dc", 1, 'opacity="0.7"') + buttons([[130, 222], [134, 236], [138, 250]], STEEL, 3.2) + stroke("M40 224Q58 210 78 214", wool[2], 1.8) + at(80, 240, circle(0, 0, 9, STEEL.base) + circle(0, 0, 7, "#20242a") + path("M-5 0Q0 -5 5 0Q0 5 -5 0Z", STEEL.hi) + circle(0, 0, 1.8, "#20242a"));
    const hair = lock(k, 6, "M143 70C136 44 106 34 82 44C56 54 46 78 52 106C56 124 62 138 70 146C76 132 76 114 80 100C94 98 106 90 112 80C124 80 136 78 143 70Z",
        [[[142, 69, 112, 46, 66, 56, 54, 104], [112, 80, 94, 92, 80, 98, 70, 144]]], iron, { n: 54, w: 0.9 });
    const knot = lock(k, 16, "M74 52C58 26 24 30 24 56C26 78 50 84 64 72Z", [[[72, 54, 56, 34, 28, 38, 30, 62], [62, 70, 50, 76, 36, 66, 44, 52]]], iron, { n: 24 }) + stroke("M26 36L70 74", STEEL.base, 2.2) + circle(26, 36, 3.2, STEEL.hi);
    // One gloved hand, fastening the last button.
    const glove = path("M150 262C146 250 142 240 134 234C130 230 134 225 140 228C138 222 143 219 148 224C148 218 154 218 157 224C160 221 165 224 166 230C172 240 176 252 178 262Z", k.lin([[0, "#3a3f48"], [1, "#101216"]])) + stroke("M140 228Q146 232 150 238M148 224Q153 230 156 236M157 224Q161 231 162 237", "#07080a", 1.2) + stroke("M134 233Q132 229 139 228M142 222Q146 221 148 224M152 219.4Q155 220 157 224", "#aab2c0", 1);
    return knot + garment(k, wool)
        + head(k, SKIN.pale, { shape: { nose: 1, lips: -1.4, jaw: 1 }, iris: "#b8c4cc", brow: { color: "#24262c", weight: 0.7 }, age: 0.4, lash: 1.8, lips: 0.6 }) + placket + collar
        + hair + spectacles(STEEL.hi) + glove + circle(92, 128.6, 1.8, STEEL.hi);
}

export function pip(k) {
    const ginger = ["#6a2a0c", "#c0622a", "#ffba70"];
    const wool = ["#7ba06a", "#46683f", "#1c2c1c"];
    const jumper = garment(k, wool, "M42 262C44 238 62 224 84 220C104 216 130 218 142 224C158 230 164 246 168 262Z", "M60 262Q62 244 72 232M150 262Q148 246 142 234") + stroke(times(14, i => `M${50 + i * 8.5} 262q-2 -12 1 -24`), "#a8cc90", 0.8, 'opacity="0.5"');
    const scarf = texPath("M70 214C86 226 114 226 130 214L136 228C116 242 84 242 64 230Z", k.lin([[0, "#e8604c"], [1, "#7a1f1c"]]), "cloth") + [0, 1, 2, 3].map(i => path(`M${78 + i * 14} ${220 + Math.sin(i) * 2}l6 2l-3 15l-6 -2Z`, "#ffe0a0", 'opacity="0.8"')).join("") + texPath("M116 230L132 228L138 262H120Z", "#c8402f", "cloth") + rect(120, 244, 16, 5, "#ffe0a0", 'opacity="0.8"') + stroke("M70 214C86 226 114 226 130 214", "#ffb0a0", 1, 'opacity="0.7"');
    const face = at(17, 42, head(k, SKIN.fair, { shape: { nose: -5, noseDrop: -4, chin: -5, brow: -1, jaw: -2 }, iris: "#5a9a4a", brow: { color: "#a04a1c", weight: 1.1 }, freckles: true, lips: 0.45 }), { s: 0.86 });
    const hair = lock(k, 2, "M66 92C58 104 56 122 62 140C66 152 72 158 76 158C80 148 80 138 84 128C92 122 104 116 110 108C120 112 128 110 134 104C126 96 110 90 96 90Z",
        [[[120, 100, 96, 96, 74, 104, 62, 132], [130, 106, 106, 114, 86, 126, 76, 156]]], ginger, { n: 34 }) + stroke("M62 140l-8 6M64 148l-7 9M124 106l5 8M116 108l2 9M106 111l0 8", ginger[1], 2.2);
    const capTop = "M54 98C46 72 76 54 106 56C132 58 146 74 146 90C122 98 84 104 54 98Z";
    const cap = texPath(capTop, k.lin([[0, "#9a8468"], [1, "#3c2e22"]]), "cloth") + k.clip(capTop, stroke(times(9, i => `M${40 + i * 14} 50l10 56`) + times(5, i => `M40 ${62 + i * 9}h120`), "#e0c49a", 0.7, 'opacity="0.4"') + stroke(capTop, "currentColor", 2.4, 'opacity="0.6"')) + stroke("M104 58Q92 76 86 100M104 58Q124 70 132 92", "#2a1f16", 1.1, 'opacity="0.8"') + circle(104, 57, 3, "#b89c78")
        + texPath("M136 84C152 82 168 90 174 100C158 104 142 102 130 98Z", k.lin([[0, "#6e5a44"], [1, "#1f1610"]]), "cloth") + stroke("M137 84C152 82 168 90 174 100", "#e0c49a", 1.1, 'opacity="0.7"');
    // Admiral, who outranks everyone.
    const frog = `<g class="frog">${at(46, 222, ellipse(0, 12, 20, 3, "#000", 'opacity="0.4"') + path("M-19 12C-22 0 -12 -8 -2 -9C8 -12 20 -6 21 2C22 9 16 12 8 12Z", k.lin([[0, "#a8e87a"], [1, "#3a7a30"]])) + path("M4 12C8 6 16 5 21 4C21 9 16 12 8 12Z", "#e8f8c0") + circle(8, -10, 5, "#7cc458") + circle(15, -8, 4.4, "#8ad464") + circle(9, -10.6, 3.2, "#ffe88a") + circle(15.6, -8.6, 2.8, "#ffe88a") + ellipse(9.6, -10.4, 2, 1, "#141008") + ellipse(16, -8.4, 1.7, 0.9, "#141008") + stroke("M8 1Q16 4 21 0", "#1f4a1c", 1.1) + stroke("M-14 12C-18 2 -8 0 -4 8L-10 13", "#2c6426", 1.6) + circle(-8, -2, 1.8, "#3a7a30") + circle(-2, -4, 1.4, "#3a7a30") + circle(-13, 3, 1.3, "#3a7a30")
        + path("M2 -15Q10 -21 19 -13Q11 -13 2 -15Z", "#16244a") + path("M5 -15.4Q10 -24 16 -14.6Z", "#24386e") + stroke("M2 -15Q10 -14 19 -13", GOLD.hi, 1))}</g>`;
    return jumper + face + scarf + hair + cap + frog;
}

export function harrowgate(k) {
    const silver = ["#5a4660", "#b09ab8", "#fff4ff"];
    const silk = ["#c04a70", "#6e1e42", "#280818"];
    const tower = lock(k, 4, "M142 70C152 40 134 2 100 -8C64 -16 38 10 42 44C38 70 46 104 60 126C70 134 76 128 78 112C82 100 96 92 108 84C122 84 134 80 142 70Z",
        [[[140, 68, 142, 20, 104, 0, 74, 4], [108, 84, 86, 92, 76, 104, 68, 128]], [[74, 4, 44, 14, 42, 60, 56, 118], [104, 30, 74, 34, 64, 80, 72, 124]]], silver, { n: 46 })
        + [[104, 16, 15], [78, 28, 14], [60, 52, 12], [92, 46, 12], [120, 40, 11]].map(([x, y, r]) => circle(x, y, r, "none", `stroke="${silver[0]}" stroke-width="1.6" opacity="0.8"`) + stroke(`M${x - r * 0.7} ${y - r * 0.6}Q${x} ${y - r * 1.5} ${x + r * 0.8} ${y - r * 0.4}`, silver[2], 1.6, 'opacity="0.85"') + circle(x, y, r * 0.5, "none", `stroke="${silver[0]}" stroke-width="1.2" opacity="0.7"`)).join("")
        + pearls(52, 74, 132, 62, -20, 17, 2.6);
    const plume = at(92, 2, feather(84, ["#000", "#1c1420", "#7a6a86"], 0.2), { rot: 34 });
    const ruff = times(13, i => { const a = Math.PI * (0.02 + i / 12 * 0.96), x = 102 + Math.cos(a) * 50, y = 194 + Math.sin(a) * 20; return `${path(`M102 188L${x - 7} ${y - 3}Q${x} ${y + 9} ${x + 7} ${y - 3}Z`, i % 2 ? "#fff8fc" : "#d8c8d4")}${stroke(`M${x - 7} ${y - 3}Q${x} ${y + 9} ${x + 7} ${y - 3}`, "#8a7484", 0.8)}`; }) + path("M58 184Q100 204 150 184Q144 198 102 200Q66 198 58 184Z", "#fff") + stroke("M60 186Q102 206 148 186", "#a08898", 0.9, 'stroke-dasharray="1.5 2"');
    const gown = garment(k, silk) + stroke("M60 262Q70 232 92 214M150 262Q144 234 126 214", silk[0], 1.4, 'opacity="0.8"') + path("M96 220Q112 228 130 218L146 262H88Z", k.lin([[0, "#8a2a54"], [1, "#1c0610"]])) + times(4, i => stroke(`M${96 - i * 1.6} ${228 + i * 10}Q115 ${238 + i * 10} ${133 + i * 4} ${226 + i * 10}`, "#0c0208", 2.2) + stroke(`M${96 - i * 1.6} ${227 + i * 10}Q115 ${237 + i * 10} ${133 + i * 4} ${225 + i * 10}`, "#ff9ac0", 0.6, 'opacity="0.6"'));
    const brooch = at(116, 222, ellipse(0, 0, 9, 7, GOLD.base) + ellipse(0, 0, 6.4, 4.6, "#3a0a4a") + ellipse(-1.6, -1.4, 2.6, 1.4, "#ff9ad8"));
    const lorgnette = stroke("M156 112L170 158", GOLD.base, 2.6) + stroke("M156 112L170 158", GOLD.hi, 0.8) + ellipse(152, 100, 5.4, 9.6, "#d8f0ff", 'opacity="0.35"') + ellipse(152, 100, 5.4, 9.6, "none", `stroke="${GOLD.base}" stroke-width="2.4"`) + stroke("M150 94L154 105", "#fff", 1.2)
        + path("M160 146C166 142 178 144 180 152C186 164 184 180 176 196L160 190C164 176 158 160 160 146Z", k.lin([[0, "#e6d4de"], [1, "#6a4a5c"]], 0, 0, 1, 1)) + stroke("M161 152Q170 150 180 153M161 158Q170 156 181 160M162 164Q171 163 181 167", "#6a4a5c", 1.1) + texPath("M156 190Q168 184 182 194L190 262H146Z", k.lin([[0, silk[0]], [1, silk[2]]]), "cloth") + path("M154 190Q168 182 184 194Q180 202 168 198Q158 200 154 190Z", "#fff4fa");
    return plume + gown
        + head(k, SKIN.pale, { shape: { nose: 3, noseDrop: 1, chin: 1, lips: -0.6 }, iris: "#7a5a9a", brow: { color: "#6a5470", weight: 0.4 }, lash: 2.2, age: 0.8 }) + ruff + brooch
        + tower + pearls(76, 172, 122, 178, 14, 14) + circle(90, 130, 2.6, "#fff") + ellipse(90, 138, 3, 5, "#e6dce8") + circle(89, 136.6, 1.2, "#fff") + circle(133, 131, 1.2, "#1a0a14") + lorgnette;
}

/** A Hollow One: a boy drawn in burnt match, and nobody has filled him in. */
export function ashby() {
    const outline = profile({ nose: -2, chin: -2 });
    const coat = "M30 262C32 232 56 212 82 206C94 200 116 200 128 206C154 214 168 234 174 262";
    const scribble = (d, w, o) => stroke(d, "#eef2f8", w, `opacity="${o}"`) + stroke(d, "#c9d2de", w * 0.6, `opacity="${o * 0.8}" transform="translate(1.6 -1.2) rotate(0.6)"`) + stroke(d, "#fff", w * 0.4, `opacity="${o * 0.7}" stroke-dasharray="22 5 9 4" transform="translate(-1.4 1) rotate(-0.5)"`);
    const hair = "M140 66C128 44 96 40 76 54C58 66 50 88 56 112C66 104 68 92 74 84C84 90 100 84 108 74C118 80 132 76 140 66Z";
    const inner = path(outline, "#1a1d26", 'opacity="0.6"') + path(coat + "Z", "#1a1d26", 'opacity="0.55"') + path(outline, "url(#tex-hatch-light)", 'opacity="0.4"') + path(coat + "Z", "url(#tex-hatch-light)", 'opacity="0.5"') + path(hair, "url(#tex-hatch-light)", 'opacity="0.9"');
    const face = scribble("M122 102C126 96 133 94 139 96M126 106Q132 108 138 105", 1.3, 0.9) + circle(135, 100, 2.4, "none", 'stroke="#eef2f8" stroke-width="1"')
        + `<g class="brow">${scribble("M119 91C126 86 136 85 143 89", 1.8, 0.9)}</g>${scribble("M149 118Q144 122 148 127", 1, 0.7)}<g class="mouth mouth-flat">${scribble("M153 140.4C149 141 144 141 139 140.4", 1.4, 0.9)}</g><g class="mouth mouth-smile">${scribble("M153 140.4C149 142 143 141 137 136", 1.4, 0.9)}</g><g class="mouth mouth-frown">${scribble("M153 140.4C149 139 143 141 138 145", 1.4, 0.9)}</g><g class="mouth mouth-open">${scribble("M153 137C147 136 141 139 140 143C143 149 149 149 151 147", 1.3, 0.9)}</g>`
        + scribble("M91 97C84 93 78 99 80 108C82 118 87 127 92 125M94 102C89 99 85 102 86 110", 1.2, 0.8);
    const clothes = scribble("M82 206C92 222 104 236 112 262M128 206C124 218 122 232 124 262M78 194C92 204 112 204 122 194M66 214C62 232 66 246 72 262", 1.5, 0.75) + scribble("M112 214L122 222L112 232L104 222Z", 1.3, 0.8);
    // The burnt match that is still drawing him, and the smoke of whoever he was.
    const match = at(168, 226, rect(-1.6, 0, 3.2, 30, "#d8b98a") + rect(-1.6, 0, 3.2, 9, "#1c1614") + ellipse(0, -2, 3, 4.6, "#0c0a0a") + circle(0.6, -3, 1.2, "#ff8a4a"), { rot: 24 });
    const smoke = `<g class="smoke">${stroke("M170 214C160 196 182 186 172 168C164 152 180 142 174 126", "#dfe6f0", 2, 'opacity="0.35" filter="url(#fx-soft1)"')}</g>`;
    const unmade = times(16, i => circle(44 - (i * 7) % 26, 226 - i * 8.4, 0.8 + (i % 3) * 0.6, "#eef2f8", `opacity="${0.75 - i * 0.03}"`));
    return `${inner}<g filter="url(#fx-chalk)">${scribble(outline.replace("Z", ""), 2, 0.95)}${scribble(coat, 2.2, 0.9)}${scribble(hair, 1.4, 0.85)}${face}${clothes}</g>${strands(9, [138, 66, 110, 52, 78, 60, 60, 104], [108, 74, 96, 84, 82, 84, 70, 92], 12, ["#eef2f8", "#8a93a0"], { w: 0.8, opacity: 0.7 })}${unmade}${match}${smoke}`;
}

/** The merged self: clerk on one side, pirate on the other. */
export function rogerAndMolly(k) {
    const hair = ["#1a0f28", "#5a3470", "#e0a6ff"];
    const back = lock(k, 21, "M66 84C50 104 52 132 48 152C44 176 28 190 34 216C52 220 70 206 78 188C76 160 78 130 88 104Z", [[[68, 86, 44, 120, 54, 160, 36, 212], [84, 100, 76, 140, 82, 176, 56, 212]]], hair, { n: 30 }) + path("M46 178q14 6 28 2l1 7q-15 5 -30 -2Z", "#b8324a");
    const shirt = garment(k, ["#fffaf0", "#cfc4d8", "#6a5a80"]) + stroke(times(12, i => `M${34 + i * 12} 262Q${40 + i * 11} 236 ${58 + i * 7} 212`), "#8a7aa0", 0.7, 'opacity="0.6"');
    const waistcoat = texPath("M78 206L100 210L122 262H66C64 240 68 220 78 206Z", k.lin([[0, "#7a4fc0"], [1, "#24124a"]]), "cloth") + trim("M78 206L100 210L122 262", GOLD, 2.4) + texPath("M132 206L146 212L160 262H134Z", k.lin([[0, "#6a4a34"], [1, "#20130c"]]), "cloth") + stroke("M132 206L134 262", "#c89a6a", 1.4) + buttons([[127, 226], [129, 241], [131, 255]], GOLD, 2.6);
    const garter = path("M30 240Q42 246 56 240L55 250Q42 255 28 250Z", "#b8324a") + stroke("M30 240Q42 246 56 240", "#ff9aae", 1);
    const front = lock(k, 23, "M82 82C100 78 124 78 142 82C130 88 114 90 108 100C102 110 106 120 98 132C88 120 80 104 82 82Z", [[[140, 82, 116, 88, 106, 98, 100, 130], [84, 84, 80, 100, 88, 118, 97, 131]]], hair, { n: 24 });
    const crown = "M62 74C58 34 86 18 112 20C140 22 152 42 150 74Z";
    const bowler = texPath(crown, k.lin([[0, "#5a4a62"], [1, "#140d1a"]]), "cloth") + ellipse(92, 38, 16, 7, "#fff", 'opacity="0.2" filter="url(#fx-soft2)" transform="rotate(-24 92 38)"') + path("M61 60Q106 70 151 60V75Q106 82 61 75Z", "#7a2f8a") + stroke("M61 60Q106 70 151 60", "#f0b8ff", 1) + texPath("M40 74C70 64 134 64 172 72C178 78 170 84 158 82C126 78 88 80 58 88C46 88 36 82 40 74Z", k.lin([[0, "#4a3c52"], [1, "#0c0710"]]), "cloth") + stroke("M40 74C70 64 134 64 172 72", "currentColor", 1.6, 'opacity="0.8"');
    const plume = at(82, 66, feather(74, ["#7a2f8a", "#e07ad0", "#ffe6ff"], 0.5), { rot: 6 });
    const seam = path("M114 30L107 82L116 118L108 150L118 200L110 262", "none", 'stroke="currentColor" stroke-width="7" opacity="0.4" filter="url(#fx-soft4)"');
    return back + shirt + garter
        + head(k, { ...SKIN.fair, lo: "#8a5a90" }, { shape: { brow: 0.5 }, iris: "#a86aff", brow: { color: "#3a1c4a", weight: 1.2 }, lash: 1.9, showEar: false, lips: 0.6 }) + cravat(k, ["#fffaf0", "#c8405a", "#5a1424"]) + waistcoat
        + front + circle(94, 138, 6.4, "none", `stroke="${GOLD.base}" stroke-width="2.4"`) + stroke("M89.4 134A6.4 6.4 0 0 1 98 133", GOLD.hi, 1.1) + bowler + plume + `<g class="shimmer">${seam}</g>` + stroke("M116 97L108 94M110 88Q116 80 126 80", "#ffe6a0", 1, 'opacity="0.6"');
}

export function captain(k) {
    const blue = ["#5a78c8", "#2a3d7c", "#0e1632"];
    const fox = ["#4a2814", "#9a5c30", "#f0b478"];
    const collar = texPath("M66 214C66 196 70 186 76 176C92 188 110 188 124 182L132 208C112 220 86 222 66 214Z", k.lin([[0, blue[2]], [1, blue[0]]], 0, 0, 1, 0), "cloth") + trim("M76 176C92 188 110 188 124 182", { base: "#c8d0e0", hi: "#fff" }, 2) + text(108, 206, "§ 1", { size: 10, fill: "#eef2fa", anchor: "middle", extra: 'font-weight="bold"' });
    const front = stroke("M130 212L152 262", blue[2], 1.6) + buttons([[127, 222], [133, 236], [139, 250]], { base: "#c8d0e0", hi: "#fff" }, 3.4) + trim("M44 262Q46 236 62 220", { base: "#c8d0e0", hi: "#fff" }, 2)
        + [0, 1, 2].map(i => text(38 + i * 1.6, 252 - i * 12, ",", { size: 24, fill: "#fff", anchor: "middle", extra: 'font-weight="bold"' })).join("") + stroke("M66 262C74 244 78 238 84 214", "#e8ecf4", 1.8) + at(92, 246, rect(-4, -5, 14, 8, "#d8dce6", 'rx="4"') + circle(-4, -1, 4.4, "#aab2c4") + circle(-4, -1, 1.8, blue[2]) + rect(3, -7, 5, 3, "#aab2c4"));
    const whiskers = lock(k, 14, "M92 112C90 128 88 142 94 156C104 164 118 164 128 158C128 150 122 146 116 142C108 134 100 124 100 112Z", [[[99, 112, 102, 130, 116, 146, 126, 156], [92, 114, 88, 136, 92, 152, 104, 160]]], fox, { n: 24 });
    const moustache = lock(k, 15, "M151 126C142 125 134 131 126 136C120 140 113 139 109 132C108 143 118 150 130 147C142 146 156 142 160 133C158 128 156 126 151 126Z", [[[153, 127, 140, 128, 126, 142, 110, 135], [158, 134, 144, 146, 124, 150, 112, 141]]], fox, { n: 16 });
    const shell = "M56 86C44 44 74 2 106 0C138 2 158 42 152 84C120 92 86 94 56 86Z";
    const helmet = texPath(shell, k.lin([[0, "#3a4f94"], [0.5, "#1b2654"], [1, "#090e22"]], 1, 0, 0, 0.4), "cloth") + k.clip(shell, stroke(shell, "currentColor", 3.4, 'opacity="0.8"') + ellipse(124, 28, 9, 24, "#fff", 'opacity="0.2" filter="url(#fx-soft4)" transform="rotate(-14 124 28)"')) + stroke("M106 0C98 28 96 60 98 90", "#060a1a", 1.4, 'opacity="0.8"') + trim("M55 78Q104 92 153 77", { base: "#c8d0e0", hi: "#fff" }, 3)
        + texPath("M52 86C40 90 38 96 44 98C70 96 116 98 146 92C160 92 170 90 172 86C166 80 158 80 152 82C120 92 86 94 52 86Z", k.lin([[0, "#2a3868"], [1, "#060a1a"]]), "cloth") + stroke("M152 82C160 80 168 81 172 86", "#c8d0e0", 1.2)
        + circle(106, 0, 5, "#c8d0e0") + circle(104.6, -1.6, 1.8, "#fff") + path("M106 -14L110 -4H102Z", "#c8d0e0")
        + at(116, 50, times(8, i => at(0, 0, path("M-4.6 -13L0 -23L4.6 -13Z", i % 2 ? "#c8d0e0" : "#f4f7fc"), { rot: i * 45 })) + circle(0, 0, 14.4, "#c8d0e0") + circle(0, 0, 11.6, "#1b2654") + text(0, 7.4, "§", { size: 21, fill: "#fff", anchor: "middle", extra: 'font-weight="bold"' }));
    const strap = stroke("M100 94C104 118 114 144 142 163", "#0a0d18", 3.4) + stroke("M101 94C105 118 115 144 142 162", "#8a94ac", 0.9);
    return garment(k, blue) + front + head(k, SKIN.ruddy, { shape: { nose: 4, noseDrop: 1, chin: 3, jaw: 2 }, iris: "#4a6ac0", brow: { color: fox[0], weight: 2.2 }, age: 0.6, lips: 0.4 }) + collar + whiskers + strap + moustache + helmet;
}

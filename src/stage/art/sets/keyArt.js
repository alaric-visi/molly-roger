// Start-screen key art: Molly's ship coming up a moonlit, half-dreamed Thames.
// Drawn nearly square for the start screen instead of cropping a stage set.
import { times } from "../random.js";
import { rect, path, stroke, texPath } from "../svg.js";
import { makeKit } from "../kit.js";
import { rooftops, cathedral } from "../architecture.js";
import { gaslamp, glyphs } from "../props.js";
import { skyFill, starfield, nebula, moon, cloudBank, sea, birds } from "../nature.js";
import { ship } from "../ship.js";

export function key_art() {
    const k = makeKit("key", { w: 900, h: 820 });
    k.layer(0.03, skyFill(k, [[0, "#0d0a34"], [0.3, "#352278"], [0.52, "#8a4590"], [0.66, "#ee8468"], [0.72, "#ffcb8c"], [1, "#3a1c50"]])
        + nebula(k, "M-60 180Q200 40 460 170T960 90V270Q640 340 400 250T-60 360Z", "#ff6fc4", "#4f7aff", 0.42)
        + nebula(k, "M-60 60Q300 -40 520 60T960 20V90Q600 160 300 110T-60 170Z", "#6a5aff", "#3fd6ff", 0.3)
        + starfield(k, 1845, 340, { y0: -30, y1: 430, scale: 1.5 }) + moon(k, 236, 176, 74, { haloR: 4.6 }));
    k.layer(0.08, cloudBank(k, 41, -90, 470, 520, 130, { top: "#ffb692", bottom: "#7a3f8a", opacity: 0.85 }) + cloudBank(k, 42, 430, 430, 560, 120, { top: "#ffa88c", bottom: "#63357e", opacity: 0.75 }) + cloudBank(k, 43, 120, 330, 340, 60, { top: "#d49ae0", bottom: "#4f3390", opacity: 0.5 }) + birds(4, 330, 330, 12, "#24123c", 110));

    k.light(120, 560, 260, "#ffbe80", { cls: "breathe", opacity: 0.55, strength: 1 });
    k.layer(0.14, cathedral(118, 592, 1.9, "#4a2860", "#ffb692") + rooftops(k, 14, 590, -60, 330, { color: "#3a2054", edge: "#e08a80", minH: 24, maxH: 90, base: 660, smoke: "#ffd0b8", litChance: 0.45 }) + rooftops(k, 15, 596, 610, 960, { color: "#3a2054", edge: "#e08a80", minH: 20, maxH: 80, base: 660, smoke: "#ffd0b8", litChance: 0.45 }));

    sea(k, 592, 640, { rows: 4, far: "#a0507e", near: "#2c1860", crest: "#ffd2b4", seed: 11, glitter: { x: 236, w: 120, color: "#fff0d8" } });
    k.layer(0.22, "");
    k.live(`<g class="rock">${ship(k, 396, 640, 1.85, { lamp: "#ffd98a" })}</g>`);
    k.light(632, 526, 74, "#ffd27a", { opacity: 0.55, strength: 0.7 });
    glyphs(k, 45, 16, { x0: 30, x1: 870, y0: 90, y1: 560, colors: ["#d6c8ff", "#a8f0ff", "#ffb0e0"], sMin: 14, sMax: 38, opacity: 0.55 });
    k.layer(0.36, "");

    sea(k, 664, 760, { rows: 5, far: "#4f2c84", near: "#0b0628", crest: "#ffc4b4", seed: 12, glitter: { x: 260, w: 190, color: "#ffe0c0" } });
    k.layer(0.6, "");

    // The quayside she is standing on.
    const quay = texPath("M420 760L960 730V880H420Z", "#1c1034", "stone") + stroke("M420 760L960 730", "#d9a8d8", 1.6, 'opacity="0.7"') + times(9, i => stroke(`M${450 + i * 60} ${758 - i * 3.4}l-14 80`, "#07041a", 1.6))
        + [474, 850].map(x => path(`M${x - 13} ${784 - (x - 420) * 0.055}v-34q-6 -8 2 -14h22q8 6 2 14v34Z`, "#120a24") + stroke(`M${x - 11} ${780 - (x - 420) * 0.055}v-30`, "#b08ad0", 1.4)).join("") + stroke("M474 740Q660 800 850 720", "#5a3a4a", 5) + stroke("M474 739Q660 798 850 718", "#d9a8a0", 1, 'opacity="0.7" stroke-dasharray="3 4"');
    k.layer(0.8, quay + gaslamp(k, 820, 520, 2, { post: 220, glowR: 84 }) + rect(-60, 700, 1020, 200, k.lin([[0, "#07041a", 0], [1, "#07041a", 0.7]])));
    return k.finish({ fog: "#d99ac8", density: 0.5, aurora: 0.45, auroraColors: ["#ff8fd4", "#6fb0ff"] });
}

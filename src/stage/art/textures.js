// Shared surface textures: tileable grain painted once onto small canvases and
// published as SVG patterns, so any drawing can say fill="url(#tex-wood)".
// They are only light and dark (black/white with alpha), so one texture works
// over every colour. In Node there is no canvas and drawings stay untextured.
import { rng, lerp } from "./random.js";

const SIZE = 256;
const smooth = t => t * t * (3 - 2 * t);

/** Tileable value noise: lattice of px by py random values, wrapped at the edges. */
function noise(seed, px, py) {
    const rand = rng(seed);
    const lattice = Float32Array.from({ length: px * py }, () => rand() * 2 - 1);
    const cell = (x, y) => lattice[(y % py) * px + (x % px)];
    return (u, v) => {
        const x = u * px, y = v * py;
        const xi = Math.floor(x), yi = Math.floor(y);
        const fx = smooth(x - xi), fy = smooth(y - yi);
        return lerp(lerp(cell(xi, yi), cell(xi + 1, yi), fx), lerp(cell(xi, yi + 1), cell(xi + 1, yi + 1), fx), fy);
    };
}

/** Several octaves of noise, each twice as fine and half as strong. */
function fbm(seed, px, py, octaves) {
    const layers = Array.from({ length: octaves }, (_, i) => noise(seed + i * 101, px << i, py << i));
    return (u, v) => layers.reduce((sum, n, i) => sum + n(u, v) / (1 << i), 0) / 1.6;
}

const TAU = Math.PI * 2;

// name -> { draw size in SVG units, shade(u, v) in [-1 dark, 1 light], strength }
const SURFACES = {
    paper: () => {
        const fibre = fbm(3, 64, 64, 2), stain = fbm(8, 3, 3, 3);
        return { units: 150, dark: 0.3, light: 0.22, shade: (u, v) => fibre(u, v) * 0.55 + stain(u, v) * 0.7 };
    },
    plaster: () => {
        const blotch = fbm(21, 4, 4, 5), pit = noise(26, 128, 128);
        return { units: 260, dark: 0.36, light: 0.14, shade: (u, v) => blotch(u, v) + pit(u, v) * 0.12 };
    },
    wood: () => {
        const warp = fbm(31, 2, 5, 3), fibre = noise(37, 8, 128), pore = noise(39, 24, 128);
        return { units: 120, dark: 0.46, light: 0.18, shade: (u, v) => Math.sin((v * 9 + warp(u, v) * 1.5) * TAU) * 0.35 + fibre(u, v) * 0.45 + pore(u, v) * 0.3 };
    },
    stone: () => {
        const mass = fbm(41, 6, 6, 5), speck = noise(47, 128, 128);
        return { units: 150, dark: 0.45, light: 0.22, shade: (u, v) => mass(u, v) * 0.95 + speck(u, v) * 0.35 };
    },
    cloth: () => {
        const fold = fbm(51, 5, 3, 3), thread = noise(53, 128, 128);
        return { units: 64, dark: 0.4, light: 0.2, shade: (u, v) => (Math.sin(u * TAU * 40) * Math.sin(v * TAU * 40)) * 0.4 + thread(u, v) * 0.4 + fold(u, v) * 0.3 };
    },
    cloud: () => {
        const puff = fbm(61, 3, 3, 6);
        return { units: 420, dark: 0, light: 0.75, shade: (u, v) => Math.max(0, puff(u, v) * 1.5) };
    }
};

function paintTile({ dark, light, shade }) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const ctx = canvas.getContext("2d");
    const image = ctx.createImageData(SIZE, SIZE);
    for (let i = 0; i < SIZE * SIZE; i++) {
        const s = shade((i % SIZE) / SIZE, Math.floor(i / SIZE) / SIZE);
        image.data.fill(s > 0 ? 255 : 0, i * 4, i * 4 + 3);
        image.data[i * 4 + 3] = 255 * Math.min(1, s > 0 ? s * light : -s * dark);
    }
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL("image/png");
}

const tilePattern = (id, href, units, transform = "") =>
    `<pattern id="tex-${id}" width="${units}" height="${units}" patternUnits="userSpaceOnUse" patternTransform="${transform}">
        <image href="${href}" width="${units}" height="${units}" preserveAspectRatio="none"/></pattern>`;

const hatch = (id, gap, angle, color, w) =>
    `<pattern id="tex-${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
        <path d="M0 0H${gap}" stroke="${color}" stroke-width="${w}"/></pattern>`;

const blur = (id, amount) =>
    `<filter id="fx-${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${amount}"/></filter>`;

/** Publish the shared patterns and filters into the page (once). */
export function installTextures() {
    if (typeof document === "undefined" || document.getElementById("art-textures")) return;
    const tiles = Object.entries(SURFACES).map(([name, make]) => {
        const surface = make();
        const href = paintTile(surface);
        const upright = name === "wood" ? tilePattern("wood-v", href, surface.units, "rotate(90)") : "";
        return tilePattern(name, href, surface.units) + upright;
    });
    const holder = document.createElement("div");
    holder.id = "art-textures";
    holder.setAttribute("aria-hidden", "true");
    holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    holder.innerHTML = `<svg width="0" height="0"><defs>${tiles.join("")}
        ${hatch("hatch", 3, -38, "#000", 0.7)}${hatch("hatch-fine", 1.9, -38, "#000", 0.45)}${hatch("hatch-light", 3, 38, "#fff", 0.5)}
        ${blur("soft1", 1)}${blur("soft2", 2.2)}${blur("soft4", 4.5)}${blur("soft9", 9)}
        <filter id="fx-chalk" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" result="d"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.4" result="m"/><feComposite in="d" in2="m" operator="in"/></filter></defs></svg>`;
    document.body.prepend(holder);
}

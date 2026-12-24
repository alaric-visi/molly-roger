// Sky, sea, weather and trees.
import { rng, lerp, between, pick, times } from "./random.js";
import { batch, rect, path, stroke, circle, ellipse, texRect, r1 } from "./svg.js";

export const skyFill = (k, stops) => rect(-60, -40, k.view.w + 120, k.view.h + 80, k.lin(stops));

/** Stars of mixed size and warmth: most are still, a few twinkle, the brightest have a cross-glint. */
export function starfield(k, seed, n, { x0 = -40, x1 = k.view.w + 40, y0 = -10, y1 = 200, colors = ["#f4efff", "#cfdcff", "#ffe9c9"], scale = 1 } = {}) {
    const rand = rng(seed);
    const fixed = batch();
    for (let i = 0; i < n; i++) {
        const x = between(rand, x0, x1), y = lerp(y0, y1, rand() ** 1.25), size = rand() ** 5, r = (0.3 + size * 1.5) * scale, color = pick(rand, colors);
        if (size < 0.35) {
            fixed.d(`M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 0 ${r1(r * 2)} 0a${r1(r)} ${r1(r)} 0 1 0 ${r1(-r * 2)} 0Z`, color, r1(0.3 + rand() * 0.6));
            continue;
        }
        const g = r * 4.5;
        k.live(`<g class="twinkle${i % 2 ? " alt" : ""}">${circle(x, y, r * 3, color, 'opacity="0.14"')}${circle(x, y, r * 0.8, "#fff")}${path(`M${r1(x - g)} ${r1(y)}L${r1(x)} ${r1(y - 0.5)}L${r1(x + g)} ${r1(y)}L${r1(x)} ${r1(y + 0.5)}ZM${r1(x)} ${r1(y - g)}L${r1(x + 0.5)} ${r1(y)}L${r1(x)} ${r1(y + g)}L${r1(x - 0.5)} ${r1(y)}Z`, color, 'opacity="0.8"')}</g>`);
    }
    return String(fixed);
}

/** A drifting band of nebula: soft cloud lit in two colours. */
export const nebula = (k, d, a, b, opacity = 0.5) =>
    path(d, k.lin([[0, a], [1, b]], 0, 0, 1, 0.4), `opacity="${opacity}" filter="url(#fx-soft9)"`) + path(d, "url(#tex-cloud)", `opacity="${opacity}" filter="url(#fx-soft4)"`);

/** Full moon with maria, rim shading and halo. */
export function moon(k, x, y, r, { color = "#f4f0ff", shade = "#a59fcb", halo = "#cfc6ff", haloR = 5, crescent = null } = {}) {
    const rand = rng(Math.round(x + r));
    const disc = `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
    const seas = times(7, () => {
        const a = rand() * 6.28, d = rand() * r * 0.6;
        return ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, r * between(rand, 0.12, 0.34), r * between(rand, 0.1, 0.24), shade, 'opacity="0.38" filter="url(#fx-soft1)"');
    });
    const craters = times(11, () => {
        const a = rand() * 6.28, d = rand() * r * 0.82, cr = r * between(rand, 0.03, 0.085), cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d;
        return circle(cx, cy, cr, shade, 'opacity="0.55"') + circle(cx - cr * 0.3, cy - cr * 0.3, cr * 0.8, color, 'opacity="0.8"');
    });
    k.light(x, y, r * haloR, halo, { cls: "breathe", opacity: 0.34, strength: 0.8 });
    return k.clip(disc, path(disc, color) + seas + craters + circle(x, y, r, "url(#tex-stone)", 'opacity="0.35"')
        + circle(x, y, r, k.rad([[0, "#000", 0], [0.72, "#000", 0], [1, "#1a1440", 0.55]], 0.42, 0.4, 0.62))
        + (crescent ? circle(x - r * 0.42, y - r * 0.2, r * 0.98, crescent, 'filter="url(#fx-soft1)"') : ""));
}

/** A cumulus bank: lit tops, shadowed undersides. */
export function cloudBank(k, seed, x, y, w, h, { top = "#c98d86", bottom = "#3a2a4a", opacity = 0.8 } = {}) {
    const rand = rng(seed);
    const n = Math.max(5, Math.round(w / 34));
    const puffs = Array.from({ length: n }, (_, i) => {
        const t = (i + 0.5) / n, swell = Math.sin(Math.PI * t);
        return [x + t * w + between(rand, -8, 8), y - swell * h * between(rand, 0.35, 0.8), Math.max(7, h * (0.28 + swell * 0.42) * between(rand, 0.75, 1.2))];
    });
    // One path, so the light runs across the whole bank instead of per puff.
    const outline = puffs.map(([cx, cy, r]) => `M${r1(cx - r)} ${r1(cy)}a${r1(r)} ${r1(r)} 0 1 1 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 1 ${r1(-2 * r)} 0Z`).join("")
        + `M${x - w * 0.04} ${y}a${w * 0.54} ${r1(h * 0.2)} 0 1 1 ${w * 1.08} 0a${w * 0.54} ${r1(h * 0.2)} 0 1 1 ${-w * 1.08} 0Z`;
    const billows = puffs.map(([cx, cy, r]) => path(`M${r1(cx - r * 0.8)} ${r1(cy - r * 0.35)}A${r1(r)} ${r1(r)} 0 0 1 ${r1(cx + r * 0.75)} ${r1(cy - r * 0.45)}Q${r1(cx + r * 0.1)} ${r1(cy - r * 0.6)} ${r1(cx - r * 0.8)} ${r1(cy - r * 0.35)}Z`, top, 'opacity="0.5"')).join("");
    return `<g opacity="${opacity}">${path(outline, k.lin([[0, top], [0.62, bottom], [1, bottom, 0]]), 'filter="url(#fx-soft1)"')}<g filter="url(#fx-soft2)">${billows}</g>${path(outline, "url(#tex-cloud)", 'opacity="0.35" filter="url(#fx-soft1)"')}</g>`;
}

/**
 * Rolling sea, back to front. Each row is a wave band with a lit crest and
 * scattered foam; rows animate at their own pace. glitter: { x, w, color }.
 */
export function sea(k, y0, y1, { rows = 4, far = "#3a2f7a", near = "#0c0826", crest = "#b9a6ff", glitter = null, seed = 5, opacity = 1 } = {}) {
    const rand = rng(seed);
    const w = k.view.w;
    for (let i = 0; i < rows; i++) {
        const t = rows === 1 ? 1 : i / (rows - 1);
        const y = lerp(y0, y1, t ** 1.2), amp = lerp(2, 9, t), tone = mix(far, near, t);
        const band = [], ridge = [];
        for (let x = -240; x <= w + 240; x += 40) {
            const peak = ((x + 240) / 40) % 2 ? amp : -amp;
            band.push(`Q${x + 20} ${r1(y + peak)} ${x + 40} ${r1(y)}`);
            if (peak < 0) ridge.push(`M${x + 3} ${r1(y - 1)}Q${x + 20} ${r1(y - amp - 0.5)} ${x + 37} ${r1(y - 1)}`);
        }
        const foam = times(Math.round(26 * (1 - t * 0.3)), () => {
            const fx = between(rand, -200, w + 200), fy = y + between(rand, 3, 8 + 20 * t), fw = between(rand, 5, 26) * (0.5 + t);
            return `M${r1(fx)} ${r1(fy)}q${r1(fw / 2)} ${r1(-1.6 - t * 2)} ${r1(fw)} 0`;
        });
        k.live(`<g class="wave${["", " rev", " slow"][i % 3]}" opacity="${opacity}">${path(`M-240 ${r1(y)}${band.join("")}V${k.view.h + 60}H-240Z`, k.lin([[0, tone], [Math.min(1, 60 / (k.view.h + 60 - y)), mix(tone, "#000000", 0.35)], [1, near]]))}
            ${stroke(ridge.join(""), crest, r1(0.6 + t * 0.8), `opacity="${r1(0.55 - t * 0.2)}"`)}${stroke(foam, crest, r1(0.5 + t * 0.4), 'opacity="0.24"')}</g>`);
        if (glitter) k.live(glints(rand, glitter, y, y + lerp(14, 26, t), 9 + i * 4));
    }
    return "";
}

const glints = (rand, { x, w, color }, y0, y1, n) => [0, 1].map(half => `<g class="shimmer${half ? " alt" : ""}">${stroke(times(n, () => {
    const y = between(rand, y0, y1), gx = x + (rand() + rand() - 1) * w, len = between(rand, 3, 15);
    return `M${r1(gx - len / 2)} ${r1(y)}h${r1(len)}`;
}), color, 1.1, 'opacity="0.75"')}</g>`).join("");

/** Blend two #rrggbb colours. */
export function mix(a, b, t) {
    const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
    return "#" + [1, 3, 5].map(i => Math.round(lerp(ch(a, i), ch(b, i), t)).toString(16).padStart(2, "0")).join("");
}

/** A bare winter tree, grown branch by branch. */
export function tree(seed, x, y, height, { color = "#0d0a10", hi = "#6a5660", leaves = null, lean = 0 } = {}) {
    const rand = rng(seed);
    const limbs = batch(), foliage = batch();
    const grow = (bx, by, angle, len, w, depth) => {
        const ex = bx + Math.cos(angle) * len, ey = by + Math.sin(angle) * len;
        const bend = between(rand, -0.16, 0.16) * len;
        const mx = (bx + ex) / 2 - Math.sin(angle) * bend, my = (by + ey) / 2 + Math.cos(angle) * bend;
        limbs.d(`M${r1(bx - w / 2)} ${r1(by)}Q${r1(mx - w / 2)} ${r1(my)} ${r1(ex - w * 0.33)} ${r1(ey)}L${r1(ex + w * 0.33)} ${r1(ey)}Q${r1(mx + w / 2)} ${r1(my)} ${r1(bx + w / 2)} ${r1(by)}Z`, color);
        if (w > 2.4) limbs.line(bx + w * 0.3, by, ex + w * 0.2, ey, hi, 0.7, 0.4);
        if (depth === 0) return;
        if (leaves && depth < 3) for (let i = 0; i < 3; i++) {
            const lx = ex + between(rand, -9, 9), ly = ey + between(rand, -7, 7), s = between(rand, 1.4, 3.4);
            foliage.d(`M${r1(lx - s)} ${r1(ly)}q${r1(s)} ${r1(-s)} ${r1(2 * s)} 0q${r1(-s)} ${r1(s)} ${r1(-2 * s)} 0Z`, pick(rand, leaves), 0.85);
        }
        const kids = depth > 4 ? 2 : rand() < 0.35 ? 3 : 2;
        for (let i = 0; i < kids; i++) grow(ex, ey, angle + (i - (kids - 1) / 2) * between(rand, 0.5, 0.95) + between(rand, -0.14, 0.14), len * between(rand, 0.68, 0.84), w * 0.66, depth - 1);
    };
    grow(x, y, -Math.PI / 2 + lean, height * 0.27, height * 0.075, 6);
    return `${limbs}${foliage}`;
}

/** Ivy climbing a wall from (x, y) upward. */
export function ivy(seed, x, y, w, h, tones = ["#1f3a22", "#2f5230", "#17301c", "#46703c"]) {
    const rand = rng(seed);
    const leaves = batch();
    for (let i = 0; i < w * h / 26; i++) {
        const t = rand() ** 1.5, lx = x + between(rand, 0, w) * (1 - t * 0.6), ly = y - t * h, s = between(rand, 1.2, 2.6);
        leaves.d(`M${r1(lx)} ${r1(ly - s)}l${r1(s)} ${r1(s)}l${r1(-s)} ${r1(s * 1.3)}l${r1(-s)} ${r1(-s * 1.3)}Z`, pick(rand, tones));
    }
    return String(leaves);
}

/** A flock of distant birds. */
export const birds = (seed, x, y, n, color, spread = 60) => {
    const rand = rng(seed);
    return stroke(times(n, () => {
        const bx = x + between(rand, -spread, spread), by = y + between(rand, -spread / 3, spread / 3), s = between(rand, 1.6, 4);
        return `M${r1(bx - s)} ${r1(by - s * 0.4)}q${r1(s * 0.6)} ${r1(-s * 0.4)} ${r1(s)} ${r1(s * 0.4)}q${r1(s * 0.4)} ${r1(-s * 0.8)} ${r1(s)} ${r1(-s * 0.4)}`;
    }), color, 0.9);
};

/** A soft bank of ground mist (static; the moving fog is in atmosphere.js). */
export const mist = (k, y, h, color, opacity = 0.4) =>
    rect(-60, y, k.view.w + 120, h, k.lin([[0, color, 0], [0.6, color, opacity], [1, color, 0]])) + texRect(-60, y, k.view.w + 120, h, "none", "cloud", opacity * 0.5);

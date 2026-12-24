// Ambient particles drawn on a canvas over the scenery. Every particle has a
// depth z (0 far, 1 at the lens) that sets its size, speed and softness, and
// brightens as it drifts past the set's lamps.
import { canvasLoop, coverTransform } from "./canvasLoop.js";

const TAU = Math.PI * 2;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = list => list[Math.floor(Math.random() * list.length)];
const LETTERS = [..."ABCDEFGHIJKLMNOPQRSTUVXYZ&?"]; // no W: it was stolen
const MARGIN = 60;

// ---------- Sprites: painted once, stamped many times ----------
const sprites = new Map();
function sprite(key, size, paint) {
    if (!sprites.has(key)) {
        const c = document.createElement("canvas");
        c.width = c.height = size;
        paint(c.getContext("2d"), size / 2);
        sprites.set(key, c);
    }
    return sprites.get(key);
}

const softDot = (rgb, core) => sprite(`dot:${rgb}:${core}`, 64, (ctx, r) => {
    const g = ctx.createRadialGradient(r, r, 0, r, r, r);
    g.addColorStop(0, `rgba(${rgb}, 1)`);
    g.addColorStop(core, `rgba(${rgb}, 0.85)`);
    g.addColorStop(Math.min(0.95, core + 0.12), `rgba(${rgb}, 0.22)`);
    g.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, r * 2, r * 2);
});

const letter = (ch, rgb) => sprite(`letter:${ch}:${rgb}`, 96, (ctx, r) => {
    ctx.font = "bold 54px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = `rgba(${rgb}, 0.9)`;
    ctx.shadowBlur = 14;
    ctx.fillStyle = `rgb(${rgb})`;
    ctx.fillText(ch, r, r);
});

function stamp(ctx, image, x, y, r, alpha, rot = 0) {
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    if (!rot) return ctx.drawImage(image, x - r, y - r, r * 2, r * 2);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.drawImage(image, -r, -r, r * 2, r * 2);
    ctx.restore();
}

// ---------- Presets ----------
/**
 * A mote: a soft dot that twinkles as it drifts. The few nearest the lens are
 * large, faint and out of focus.
 */
const motes = ({ count, colors, size, alpha, drift, rise = [0, 0], area = [0, 1], lens = 0.08, shine = 1, glow = 1 }) => ({
    count,
    spawn(w, h, scattered) {
        const near = Math.random() < lens;
        const z = near ? rand(0.8, 1) : rand(0.1, 0.7);
        return {
            z, near, shine,
            x: rand(w * area[0], w * area[1]),
            y: scattered || rise[0] === rise[1] ? rand(0, h) : rise[0] < 0 ? h + 8 : -8,
            r: near ? rand(9, 20) : rand(...size) * (0.6 + z) * 2.6 * glow,
            vx: rand(-drift, drift) * (0.5 + z), vy: rand(...rise) * (0.5 + z) + rand(-drift, drift) * 0.5,
            a: rand(...alpha) * (near ? 0.16 : 1), t: rand(0, TAU), rgb: pick(colors)
        };
    },
    draw(ctx, p, lit) {
        const twinkle = 0.62 + 0.38 * Math.sin(p.t);
        stamp(ctx, softDot(p.rgb, p.near ? 0.6 : 0.2), p.x + Math.sin(p.t * 0.7) * 3, p.y, p.r, p.a * twinkle * (1 + lit * p.shine));
    }
});

const PRESETS = {
    dust: motes({ count: 80, colors: ["255, 226, 178", "255, 240, 214", "240, 200, 150"], size: [0.5, 1.4], alpha: [0.16, 0.5], drift: 0.1, shine: 2 }),
    moondust: motes({ count: 84, colors: ["214, 224, 255", "255, 255, 255", "190, 200, 250"], size: [0.4, 1.3], alpha: [0.2, 0.6], drift: 0.07, rise: [0.03, 0.12], area: [0.2, 0.8] }),
    dream: motes({ count: 86, colors: ["190, 164, 255", "150, 232, 255", "255, 170, 226"], size: [0.6, 1.8], alpha: [0.35, 0.9], drift: 0.12, rise: [-0.34, -0.08], lens: 0.12, glow: 1.4 }),
    stars: {
        ...motes({ count: 48, colors: ["240, 236, 255", "214, 224, 255"], size: [0.4, 1.1], alpha: [0.3, 0.85], drift: 0.03 }),
        extra: shootingStar
    },

    letters: {
        count: 30,
        spawn(w, h, scattered) {
            const z = rand(0.1, 1);
            return { z, x: rand(0, w), y: scattered ? rand(0, h) : h + 30, r: 8 + z * z * 26, vx: rand(-0.12, 0.12), vy: rand(-0.3, -0.14) * (0.5 + z), a: z > 0.85 ? 0.28 : rand(0.3, 0.75), t: rand(0, TAU), rot: rand(-0.5, 0.5), vr: rand(-0.004, 0.004), ch: pick(LETTERS), rgb: pick(["200, 184, 255", "168, 236, 255", "255, 216, 150"]) };
        },
        draw(ctx, p) { stamp(ctx, letter(p.ch, p.rgb), p.x + Math.sin(p.t * 0.6) * 5, p.y, p.r, p.a, p.rot); }
    },

    embers: {
        count: 84,
        spawn(w, h, scattered) {
            const z = rand(0.1, 1);
            return { z, x: rand(w * 0.1, w * 0.9), y: scattered ? rand(0, h) : h + 5, r: 1.6 + z * 3.4, vx: rand(-0.15, 0.15), vy: rand(-1, -0.35) * (0.5 + z), a: rand(0.6, 1), t: rand(0, TAU), life: scattered ? rand(0.3, 1) : 1, fade: rand(0.002, 0.005) };
        },
        draw(ctx, p) {
            const rgb = p.life > 0.6 ? "255, 220, 150" : p.life > 0.3 ? "255, 160, 80" : "240, 90, 60";
            const x = p.x + Math.sin(p.t * 1.6) * 6 * p.z;
            // A fading tail along the way it came.
            for (let i = 3; i > 0; i--) stamp(ctx, softDot(rgb, 0.2), x - Math.cos(p.t * 1.6) * i * 0.8, p.y - p.vy * i * 3.4, p.r * (1 - i * 0.18), p.a * p.life * 0.16);
            stamp(ctx, softDot(rgb, 0.2), x, p.y, p.r, p.a * p.life * (0.75 + 0.25 * Math.sin(p.t * 5)));
        }
    },

    rain: {
        count: 210,
        spawn(w, h, scattered) {
            const z = rand(0.1, 1);
            return { z, x: rand(-50, w + 20), y: scattered ? rand(0, h) : rand(-60, -5), len: 7 + z * 17, vx: 0.8 + z * 1.2, vy: 5 + z * 8, a: 0.08 + z * 0.28, ground: h * rand(0.8, 1) };
        },
        draw(ctx, p, lit) {
            ctx.globalAlpha = 1;
            if (p.splash) {
                const t = 1 - p.splash;
                ctx.strokeStyle = `rgba(214, 226, 246, ${p.splash * 0.45})`;
                ctx.lineWidth = 0.9;
                ctx.beginPath();
                ctx.ellipse(p.x, p.ground, 1 + t * 7 * p.z, 0.4 + t * 1.8 * p.z, 0, 0, TAU);
                ctx.stroke();
                return;
            }
            ctx.strokeStyle = `rgba(200, 214, 238, ${Math.min(0.8, p.a * (1 + lit))})`;
            ctx.lineWidth = 0.5 + p.z * 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x - p.len * p.vx / p.vy, p.y - p.len);
            ctx.stroke();
        }
    },

    none: { count: 0 }
};

/** The odd shooting star. `state` persists between frames. */
function shootingStar(ctx, w, h, dt, state) {
    if (!state.star) {
        if (Math.random() < 0.004 * dt) state.star = { x: rand(w * 0.3, w), y: rand(0, h * 0.25), life: 1 };
        return;
    }
    const { star } = state;
    const tail = ctx.createLinearGradient(star.x, star.y, star.x + 90, star.y - 30);
    tail.addColorStop(0, `rgba(255, 255, 255, ${star.life})`);
    tail.addColorStop(1, "rgba(200, 210, 255, 0)");
    ctx.globalAlpha = 1;
    ctx.strokeStyle = tail;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(star.x, star.y);
    ctx.lineTo(star.x + 90, star.y - 30);
    ctx.stroke();
    stamp(ctx, softDot("255, 255, 255", 0.2), star.x, star.y, 5, star.life);
    star.x -= 7 * dt;
    star.y += 2.33 * dt;
    star.life -= 0.022 * dt;
    if (star.life <= 0) state.star = null;
}

// ---------- The system ----------

/** Move a particle on by dt. Returns false once it is spent. */
function advance(p, dt, w, h) {
    if (p.splash) {
        p.splash -= 0.07 * dt;
        return p.splash > 0;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    if (p.t !== undefined) p.t += 0.02 * dt;
    if (p.vr) p.rot += p.vr * dt;
    if (p.fade && (p.life -= p.fade * dt) <= 0) return false;
    if (p.ground && p.y >= p.ground) p.splash = 1;
    return p.y > -MARGIN && p.y < h + MARGIN && p.x > -MARGIN && p.x < w + MARGIN;
}

export function createParticles(canvas) {
    const ctx = canvas.getContext("2d");
    let preset = PRESETS.none;
    let particles = [];
    let extraState = {};
    let set = null, lamps = [];
    let w = 0, h = 0;

    function placeLamps() {
        if (!set || !w) return;
        const { s, x, y } = coverTransform(set.view, w, h);
        lamps = set.lights.map(l => ({ x: l.x * s + x, y: l.y * s + y, r: l.r * s * 1.5, strength: l.strength }));
    }

    /** How brightly the nearest lamp catches this particle. */
    const litBy = p => lamps.reduce((best, l) => {
        const d = Math.hypot(p.x - l.x, p.y - l.y);
        return d < l.r ? Math.max(best, (1 - d / l.r) * l.strength) : best;
    }, 0);

    const scatter = () => { particles = Array.from({ length: preset.count }, () => preset.spawn(w, h, true)); };

    const loop = canvasLoop(canvas, {
        scale: () => Math.min(window.devicePixelRatio || 1, 2),
        resize(nw, nh, scale) {
            const wasEmpty = !w;
            [w, h] = [nw, nh];
            ctx.setTransform(scale, 0, 0, scale, 0, 0);
            placeLamps();
            if (wasEmpty) scatter();
        },
        draw(dt) {
            ctx.globalAlpha = 1;
            ctx.clearRect(0, 0, w, h);
            particles.forEach((p, i) => {
                if (advance(p, dt, w, h)) preset.draw(ctx, p, litBy(p));
                else particles[i] = preset.spawn(w, h, false);
            });
            preset.extra?.(ctx, w, h, dt, extraState);
        }
    });

    return {
        /** Show an ambience ("dust", "rain"…) in a set built by buildSet(). */
        set(name, nextSet) {
            set = nextSet;
            placeLamps();
            const next = PRESETS[name] || PRESETS.none;
            if (next === preset) return;
            preset = next;
            extraState = {};
            loop.fit();
            ctx.clearRect(0, 0, w, h);
            scatter();
            loop.run(preset.count > 0);
        }
    };
}

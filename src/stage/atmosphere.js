// The air in the room: drifting fog lit by the set's own lamps, shafts of light,
// and aurora over Dreamspace. One WebGL quad between the scenery and the cast.
// Everything still works without it: no WebGL, no fog, same scene.
import { canvasLoop, coverTransform } from "./canvasLoop.js";

const MAX_LIGHTS = 8, MAX_SHAFTS = 3;
const SHARPNESS = [0.6, 0.4, 0.25]; // fog is soft, so it never needs full resolution
const SLOW_FRAME = 1.9; // in 60ths of a second: under about 32fps

const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

const FRAGMENT = `
precision mediump float;
uniform vec2 uOrigin;      // set coordinates at the canvas's top left
uniform float uPerPixel;   // set units per device pixel
uniform float uHeight, uTime, uDensity, uAurora, uLevel;
uniform vec2 uView;
uniform vec2 uLook;        // where the pointer is, for parallax
uniform vec3 uFog, uAuroraA, uAuroraB;
uniform vec4 uLight[${MAX_LIGHTS}];       // x, y, radius, strength
uniform vec4 uLightColor[${MAX_LIGHTS}];  // rgb, depth
uniform vec4 uShaft[${MAX_SHAFTS}];       // x, y, width, reach
uniform vec4 uShaftColor[${MAX_SHAFTS}];  // rgb (already dimmed by strength), slant

float hash(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
    return v;
}

void main() {
    vec2 at = uOrigin + vec2(gl_FragCoord.x, uHeight - gl_FragCoord.y) * uPerPixel;
    vec2 unit = at / uView;
    vec2 q = (at + uLook * 14.0) / 130.0;
    float drift = uTime * 0.035;
    float warp = fbm(q + vec2(drift, drift * 0.4));
    float fog = fbm(q * vec2(1.0, 1.9) + vec2(warp * 1.6 - drift, warp * 0.8));
    float low = smoothstep(0.25, 1.05, unit.y);
    float thick = uDensity * smoothstep(0.32, 0.85, fog) * (0.1 + 0.9 * low);

    vec3 color = uFog * thick * 0.42;
    float alpha = thick * 0.42;

    // Lamps: a halo in clear air, and a stronger one where the fog is thick.
    for (int i = 0; i < ${MAX_LIGHTS}; i++) {
        vec4 l = uLight[i];
        if (l.w <= 0.0) continue;
        vec2 d = at - l.xy + uLook * uLightColor[i].w * vec2(24.0, 8.0);
        float reach = l.z * 2.6;
        float fall = max(0.0, 1.0 - length(d) / reach);
        float flick = 0.93 + 0.07 * noise(vec2(uTime * 3.0, float(i) * 7.0));
        color += uLightColor[i].rgb * fall * fall * l.w * flick * (0.05 + 0.5 * uDensity * fog);
    }

    // Shafts: motes and streaks drifting down a slanted beam.
    for (int i = 0; i < ${MAX_SHAFTS}; i++) {
        vec4 s = uShaft[i];
        if (s.w <= 0.0) continue;
        float t = (at.y - s.y) / s.w;
        float half_ = s.z * (0.5 + t * 0.3);
        float x = (at.x - s.x - uShaftColor[i].w * t) / half_;
        float edge = smoothstep(1.0, 0.45, abs(x)) * smoothstep(0.0, 0.08, t) * smoothstep(1.0, 0.35, t);
        float streak = 0.55 + 0.45 * noise(vec2(x * 5.0, uTime * 0.12 + float(i) * 3.0));
        color += uShaftColor[i].rgb * edge * streak * (0.16 + 0.5 * fog * uDensity);
    }

    if (uAurora > 0.0) {
        float x = unit.x * 3.0;
        float ribbon = 0.0;
        for (int i = 0; i < 3; i++) {
            float n = float(i);
            float y = 0.2 + n * 0.09 + 0.13 * (noise(vec2(x * 0.7 + uTime * 0.05 + n * 5.0, n)) - 0.5) * 2.0;
            float above = y - unit.y;
            float rays = 0.45 + 0.55 * noise(vec2(x * 9.0 + n * 11.0 + uTime * 0.12, uTime * 0.07));
            ribbon += (above > 0.0 ? exp(-above * 9.0) : exp(above * 60.0)) * rays * (1.0 - n * 0.25);
        }
        color += mix(uAuroraA, uAuroraB, clamp(unit.y * 2.2 + warp * 0.6, 0.0, 1.0)) * ribbon * uAurora * 0.32;
    }

    // Dither away banding. Colour above alpha adds light without veiling what is
    // behind, but wherever there is light alpha must not round to zero, or
    // Chromium drops the pixel.
    color = max(color + (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0, 0.0);
    gl_FragColor = vec4(color, max(alpha, 0.5 * max(color.r, max(color.g, color.b)))) * uLevel;
}`;

const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);

function compile(gl) {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Fill a fixed-size uniform array: one vec4 per item, zeros for the unused slots. */
const pack = (items, max, toVec4) => new Float32Array(Array.from({ length: max }, (_, i) => (items[i] ? toVec4(items[i]) : [0, 0, 0, 0])).flat());

const NO_AIR = { set() {}, look() {} };

export function createAtmosphere(canvas) {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" });
    const program = gl && compile(gl);
    if (!program) {
        canvas.hidden = true;
        return NO_AIR;
    }

    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(gl.getAttribLocation(program, "p"));
    gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);

    const uniforms = {};
    const u = name => (uniforms[name] ??= gl.getUniformLocation(program, name));

    let set = null, size = null, level = 0;
    let quality = 0, slowness = 1;
    const target = { x: 0, y: 0 }, eye = { x: 0, y: 0 };

    function place() {
        if (!set || !size) return;
        const { w, h, scale } = size;
        const cover = coverTransform(set.view, w, h);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(u("uOrigin"), -cover.x / cover.s, -cover.y / cover.s);
        gl.uniform1f(u("uPerPixel"), 1 / (cover.s * scale));
        gl.uniform1f(u("uHeight"), canvas.height);
        gl.uniform2f(u("uView"), set.view.w, set.view.h);
    }

    /** Drop resolution on machines that can't keep up, then give up on fog altogether. */
    function mindTheFrameRate(dt) {
        slowness += (dt - slowness) * 0.03;
        if (slowness < SLOW_FRAME) return;
        slowness = 1;
        if (++quality < SHARPNESS.length) return;
        canvas.hidden = true;
        loop.run(false);
    }

    const loop = canvasLoop(canvas, {
        scale: () => SHARPNESS[Math.min(quality, SHARPNESS.length - 1)],
        resize(w, h, scale) { size = { w, h, scale }; place(); },
        draw(dt, now) {
            level = dt ? Math.min(1, level + dt * 0.018) : 1;
            eye.x += (target.x - eye.x) * 0.08 * dt;
            eye.y += (target.y - eye.y) * 0.08 * dt;
            gl.uniform1f(u("uTime"), (now / 1000) % 3600);
            gl.uniform1f(u("uLevel"), level);
            gl.uniform2f(u("uLook"), eye.x, eye.y);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            if (dt) mindTheFrameRate(dt);
        }
    });

    canvas.addEventListener("webglcontextlost", () => {
        canvas.hidden = true;
        loop.run(false);
    });

    return {
        /** Fill the air of a set built by buildSet(). */
        set(next) {
            if (next === set || canvas.hidden) return;
            set = next;
            level = 0;
            const { air } = set;
            const lamps = [...set.lights].sort((a, b) => b.r * b.strength - a.r * a.strength).slice(0, MAX_LIGHTS);
            gl.uniform3fv(u("uFog"), rgb(air.fog));
            gl.uniform1f(u("uDensity"), air.density);
            gl.uniform1f(u("uAurora"), air.aurora);
            gl.uniform3fv(u("uAuroraA"), rgb(air.auroraColors[0]));
            gl.uniform3fv(u("uAuroraB"), rgb(air.auroraColors[1]));
            gl.uniform4fv(u("uLight[0]"), pack(lamps, MAX_LIGHTS, l => [l.x, l.y, l.r, l.strength]));
            gl.uniform4fv(u("uLightColor[0]"), pack(lamps, MAX_LIGHTS, l => [...rgb(l.color), l.depth]));
            gl.uniform4fv(u("uShaft[0]"), pack(air.shafts, MAX_SHAFTS, s => [s.x, s.y, s.w, s.reach]));
            gl.uniform4fv(u("uShaftColor[0]"), pack(air.shafts, MAX_SHAFTS, s => [...rgb(s.color).map(c => c * s.strength), s.slant]));
            place();
            loop.run(true);
        },
        /** Follow the pointer, each axis -1 to 1. */
        look(x, y) { target.x = x; target.y = y; }
    };
}

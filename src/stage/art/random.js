// Deterministic randomness: every drawing looks the same on every visit.

/** Seeded generator returning numbers in [0, 1). */
export function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 4294967296;
    };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const between = (rand, a, b) => a + (b - a) * rand();
export const pick = (rand, list) => list[Math.floor(rand() * list.length)];

/** Build n pieces of markup: times(3, i => ...) */
export const times = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");

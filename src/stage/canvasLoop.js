// Runs an animated canvas politely: matches its buffer to its on-screen size,
// rests while nobody can see it, and holds still for reduced motion.

export const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

const FRAME = 1000 / 60;

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} opts
 * @param {(w: number, h: number, scale: number) => void} opts.resize buffer changed: CSS size, and device pixels per CSS pixel
 * @param {(dt: number, now: number) => void} opts.draw dt is in 60ths of a second, so speeds don't depend on the display
 * @param {() => number} opts.scale device pixels wanted per CSS pixel
 */
export function canvasLoop(canvas, { resize, draw, scale }) {
    let raf = null, last = 0, enabled = false, w = 0, h = 0, drawnScale = 0;

    /**
     * Ignore zero sizes (the canvas is hidden or mid-layout): a 0x0 buffer
     * stretched over the stage paints as solid black in Chromium.
     */
    function fit() {
        const cw = canvas.clientWidth, ch = canvas.clientHeight, s = scale();
        if (!cw || !ch) return false;
        if (cw !== w || ch !== h || s !== drawnScale) {
            [w, h, drawnScale] = [cw, ch, s];
            canvas.width = Math.round(w * s);
            canvas.height = Math.round(h * s);
            resize(w, h, s);
        }
        return true;
    }

    // While the start screen is up, the app behind it is inert.
    const covered = () => canvas.closest("[inert]") !== null;

    function frame(now) {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(3, (now - last) / FRAME);
        last = now;
        if (!covered() && fit()) draw(dt, now);
    }

    function stop() {
        cancelAnimationFrame(raf);
        raf = null;
    }

    function start() {
        stop();
        if (!enabled) return;
        if (reducedMotion?.matches) {
            if (fit()) draw(0, 4000); // one still frame
            return;
        }
        last = performance.now();
        raf = requestAnimationFrame(frame);
    }

    new ResizeObserver(() => { if (raf === null) start(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    reducedMotion?.addEventListener?.("change", start);

    return {
        /** Turn the animation on or off; call again after changing what it draws. */
        run(on) { enabled = on; start(); },
        fit
    };
}

/** Where a set's coordinates land on a canvas that covers it like preserveAspectRatio="xMidYMid slice". */
export function coverTransform(view, w, h) {
    const s = Math.max(w / view.w, h / view.h);
    return { s, x: (w - view.w * s) / 2, y: (h - view.h * s) / 2 };
}

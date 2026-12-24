// Turns the pages of a scene. Each page types itself out; "Continue" (or Space,
// or a click on the picture) finishes the page, then turns to the next.
import { els } from "./dom.js";
import { typeText, skipTyping, cancelTyping, isTyping } from "./typewriter.js";

let scene = null; // { pages, at, furthest, finished, speed, onPage, onDone }
let holding = null; // timer: the picture has the screen to itself for a moment

export const isReading = () => scene !== null && !scene.finished;

export function stopReading() {
    clearTimeout(holding);
    holding = null;
    cancelTyping();
    scene = null;
    els.sceneText.textContent = "";
    showControls();
}

/**
 * @param {object[][]} pages from paginate()
 * @param {object} opts
 * @param {number} opts.speed ms per character
 * @param {number} opts.delay ms to wait before the first page
 * @param {(page: object[]) => void} opts.onPage a page is on screen
 * @param {() => void} opts.onDone the last page has been read (once per scene)
 */
export function read(pages, { speed, delay = 0, onPage, onDone }) {
    stopReading();
    scene = { pages, at: 0, furthest: -1, finished: false, speed, onPage, onDone };
    if (delay) holding = setTimeout(() => show(0), delay);
    else show(0);
}

function show(at) {
    clearTimeout(holding);
    holding = null;
    const seen = at <= scene.furthest;
    scene.at = at;
    scene.furthest = Math.max(scene.furthest, at);
    els.sceneText.parentElement.scrollTop = 0;
    scene.onPage(scene.pages[at]);
    typeText(scene.pages[at], els.sceneText, pageTyped, seen ? 0 : scene.speed);
    showControls();
}

function pageTyped() {
    if (!scene.finished && scene.at === scene.pages.length - 1) {
        scene.finished = true;
        scene.onDone();
    }
    showControls();
}

/** Do the next useful thing. Returns false if there was nothing left to read. */
export function advance() {
    if (!scene) return false;
    if (holding) show(0);
    else if (skipTyping()) return true;
    else if (scene.at < scene.pages.length - 1) show(scene.at + 1);
    else return false;
    return true;
}

export function pageBack() {
    if (scene?.at > 0) show(scene.at - 1);
}

function showControls() {
    const count = scene?.pages.length ?? 0;
    const more = scene !== null && (isTyping() || scene.at < count - 1);
    els.pageNext.hidden = !more;
    els.pageNext.classList.toggle("ready", more && !isTyping());
    els.pageNext.firstElementChild.textContent = isTyping() ? "Skip" : "Continue";
    els.pageBack.hidden = !scene?.at;
    els.pageCount.textContent = count > 1 ? `${scene.at + 1} / ${count}` : "";
}

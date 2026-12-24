// The top bar and the menu drawer: alerts when there's a reason, the bar fading
// away while the player reads, and hiding the words to look at the picture.
import { els, escapeHtml } from "./dom.js";
import { alertsFor, unseen } from "./attention.js";
import { anyOverlayOpen } from "./overlays.js";

const QUIET_AFTER = 3500;      // ms of stillness before the bar fades
const QUIET_AFTER_NEWS = 7000; // longer when it has something to say

const hovers = window.matchMedia("(hover: hover)");
let quietTimer = null;
let lastAlerts = "";

function wake(ms = QUIET_AFTER) {
    document.body.classList.remove("quiet");
    clearTimeout(quietTimer);
    if (hovers.matches) quietTimer = setTimeout(settle, ms); // touch screens can't "move the mouse" to get it back
}

function settle() {
    const inUse = els.topbar.matches(":hover") || els.topbar.querySelector(":focus-visible") || anyOverlayOpen();
    if (inUse) wake();
    else document.body.classList.add("quiet");
}

/** @param {Record<string, () => void>} open what each alert's `opens` does */
export function wireMenu(open) {
    document.addEventListener("pointermove", () => wake());
    document.addEventListener("keydown", () => wake());
    els.alerts.addEventListener("click", e => open[e.target.closest("[data-opens]")?.dataset.opens]?.());
    els.wordsHide.addEventListener("click", () => showWords(false));
    els.wordsShow.addEventListener("click", () => showWords(true));
    wake();
}

/** Redraw after anything that could change what's worth knowing. */
export function renderMenu(state, scene) {
    const html = alertsFor(state, scene).map(a => `
        <button type="button" class="alert${a.danger ? " danger" : ""}" data-opens="${a.opens}">
            <i class="fas ${a.icon}" aria-hidden="true"></i><span>${escapeHtml(a.label)}</span>
        </button>`).join("");
    if (html !== lastAlerts) {
        els.alerts.innerHTML = lastAlerts = html;
        wake(html ? QUIET_AFTER_NEWS : QUIET_AFTER);
    }

    const { carried, codex } = unseen(state);
    els.satchelLink.classList.toggle("has-news", carried.length > 0);
    els.codexLink.classList.toggle("has-news", codex.length > 0);
    // Nothing to open yet: leave it out rather than offer an empty page.
    els.satchelLink.hidden = !state.items.length && !state.flags.length;
    els.journeyLink.hidden = state.journeySteps.length < 2;
}

export const wordsHidden = () => document.body.classList.contains("picture-only");

export function showWords(on) {
    if (on === !wordsHidden()) return;
    if (!on && els.choices.querySelector(".setpiece")) return; // its clock is running
    document.body.classList.toggle("picture-only", !on);
    els.play.toggleAttribute("inert", !on);
    els.topbar.toggleAttribute("inert", !on);
    els.wordsShow.hidden = on;
    if (!on) els.wordsShow.focus({ preventScroll: true });
}

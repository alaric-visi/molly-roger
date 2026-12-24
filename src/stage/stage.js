// The stage controller: scenery crossfades, parallax, air, scene-change effects,
// cast staging and the ending card.
import { buildSet } from "./art/sets/index.js";
import { portrait, portraits } from "./art/portraits/index.js";
import { endingCard } from "./art/cards/index.js";
import { createParticles } from "./particles.js";
import { createAtmosphere } from "./atmosphere.js";
import { reducedMotion } from "./canvasLoop.js";
import { locations, characters, endingIds } from "../story/index.js";
import { els, escapeHtml } from "../ui/dom.js";

const TRANSITION_FOR_REALM = { dream: "tear", institution: "ink", neutral: "glow" };

const LOOK_REACH = 0.9; // how much of the off-screen picture the pointer can reach

let particles = null;
let atmosphere = null;
let currentSet = null;
let currentRealm = null;
let currentPlace = null;

// Parallax: where the pointer is (-1 to 1 each way), and the layers it moves.
let look = { x: 0, y: 0 };
let layers = [];
let parallaxDue = false;

export function initStage() {
    particles = createParticles(els.stageParticles);
    atmosphere = createAtmosphere(els.stageAtmosphere);

    // Only over the picture itself, so it holds still while the pointer is on the words or menus.
    els.stage.addEventListener("pointermove", e => {
        if (e.pointerType === "touch") return; // phones drift by themselves (stage.css)
        const r = els.stage.getBoundingClientRect();
        lookAt(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
}

/** Pointer events can outpace the display, so move the layers at most once a frame. */
function lookAt(x, y) {
    look = { x, y };
    if (parallaxDue || reducedMotion?.matches) return;
    parallaxDue = true;
    requestAnimationFrame(applyParallax);
}

function applyParallax() {
    parallaxDue = false;
    if (reducedMotion?.matches) return;
    const { x, y } = look;
    // The set is usually wider than the screen: looking left or right brings the rest into view.
    const spare = Math.max(0, els.stageWorld.offsetWidth - els.stage.clientWidth) / 2;
    els.stageWorld.style.transform = `translateX(${(-x * spare * LOOK_REACH).toFixed(1)}px)`;
    const shift = (el, dx, dy) => { el.style.transform = `translate(${(-x * dx).toFixed(1)}px, ${(-y * dy).toFixed(1)}px)`; };
    layers.forEach(({ el, depth }) => shift(el, depth * 24, depth * 8));
    shift(els.stageCast, 12, 3);
    atmosphere.look(x, y);
}

function playTransition(kind) {
    if (reducedMotion?.matches) return;
    const el = els.stageTransition;
    el.className = "stage-transition";
    void el.offsetWidth; // restart the animation
    el.classList.add(kind);
}

function showScenery(location) {
    const set = buildSet(location.set, location.variant);
    particles.set(location.ambience, set);
    if (set === currentSet) return;

    const frame = document.createElement("div");
    frame.className = "scenery-frame";
    frame.innerHTML = set.html;
    layers = [...frame.querySelectorAll(".layer")].map(el => ({ el, depth: Number(el.dataset.depth) }));
    const old = [...els.stageScenery.children];
    els.stageScenery.appendChild(frame);
    requestAnimationFrame(() => requestAnimationFrame(() => {
        frame.classList.add("shown");
        applyParallax();
    }));
    old.forEach(f => {
        f.classList.remove("shown");
        setTimeout(() => f.remove(), 1000);
    });

    atmosphere.set(set);
    if (currentSet !== null) {
        playTransition(location.realm !== currentRealm ? TRANSITION_FOR_REALM[location.realm] || "glow" : "glow");
    }
    currentSet = set;
    currentRealm = location.realm;
}

/** Update the cast in place so characters who stay on stage don't re-enter. */
function showCast(cast) {
    const keep = new Set();
    for (const member of cast) {
        const key = `${member.who}@${member.pos}`;
        keep.add(key);
        const defaults = portraits[member.who] || {};
        const mood = member.mood || defaults.mood || "neutral";
        const color = characters[member.who]?.color || "#ffffff";

        let el = els.stageCast.querySelector(`[data-key="${CSS.escape(key)}"]`);
        if (el && el._leaving) {
            // They were on their way off - call them back instead of letting the timer remove them.
            clearTimeout(el._leaving);
            el._leaving = null;
            el.style.opacity = "";
        }
        if (!el) {
            el = document.createElement("div");
            el.dataset.key = key;
            el.dataset.who = member.who;
            el.innerHTML = `<div class="figure">${portrait(member.who)}</div>`;
            el.style.setProperty("--char", color);
            el.style.color = color;
            el.setAttribute("aria-hidden", "true");
            els.stageCast.appendChild(el);
        }
        el.className = [
            "cast-member",
            `pos-${member.pos}`,
            `mood-${mood}`,
            defaults.projection ? "projection" : ""
        ].filter(Boolean).join(" ");
    }
    [...els.stageCast.children].forEach(el => {
        if (!keep.has(el.dataset.key) && !el._leaving) {
            el.style.opacity = "0";
            el._leaving = setTimeout(() => el.remove(), 450);
        }
    });
}

/** Light whoever is talking. If they aren't on stage, nobody is put in the shade. */
export function spotlight(name) {
    const cast = [...els.stageCast.children].filter(el => !el._leaving);
    const present = cast.some(el => el.dataset.who === name);
    cast.forEach(el => el.classList.toggle("listening", present && el.dataset.who !== name));
}

/** Announce a new place across the picture, like a title card: "Lecture Hall" over "Ridgewell". */
function showTitle(name) {
    const [place, where] = name.split(" · ");
    els.stageTitle.innerHTML = `<div class="stage-title-card"><span>${escapeHtml(place)}</span>${where ? `<small>${escapeHtml(where)}</small>` : ""}</div>`;
}

/** The words are coming in: clear the title card, and don't keep the cast waiting. */
export const endArrival = () => els.stage.classList.remove("arriving");

/**
 * Render the stage for a scene. Returns true if this is a new place.
 * cast: from rules.castFor()
 */
export function renderStage(scene, cast) {
    const location = locations[scene.location] || { set: "dreamspace", realm: "dream", ambience: "dream" };
    showScenery(location);

    const name = location.name || "";
    const arrived = name !== currentPlace;
    currentPlace = name;
    els.stageLocation.textContent = name;
    els.stage.classList.toggle("arriving", arrived);
    if (arrived && !scene.ending) showTitle(name);
    showCast(cast);
    spotlight(scene.speaker);

    if (scene.ending) {
        const index = endingIds.indexOf(scene.id);
        els.stageCard.innerHTML = endingCard(scene.id, index, scene.endingTitle);
    } else {
        els.stageCard.innerHTML = "";
    }
    return arrived;
}

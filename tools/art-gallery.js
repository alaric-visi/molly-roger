// Dev-only contact sheet of every drawing, so art can be checked without playing to it.
import "@fontsource-variable/geist";
import "../src/styles/tokens.css";
import "../src/styles/stage.css";
import { locations, characters, endingIds, scenes } from "../src/story/index.js";
import { buildSet, sets } from "../src/stage/art/sets/index.js";
import { portraits, portrait, MOODS } from "../src/stage/art/portraits/index.js";
import { createAtmosphere } from "../src/stage/atmosphere.js";
import { endingCard, cardBack } from "../src/stage/art/cards/index.js";

const query = new URLSearchParams(location.search);
const show = query.get("show") || "sets";
const only = query.get("only");
const grid = document.getElementById("grid");

const castTile = (who, mood) => [`${who} (${mood})`, `<div class="cast-member mood-${mood}" style="position:relative;height:auto;width:100%;--char:${characters[who].color};color:${characters[who].color}"><div class="figure">${portrait(who)}</div></div>`];

const VIEWS = {
    sets: () => [...new Map([...Object.values(locations), { set: "key_art" }].map(l => [`${l.set}:${l.variant || ""}`, l])).entries()]
        .map(([key, l]) => [key, `<div class="stage"${l.set === "key_art" ? ' style="aspect-ratio:900/820"' : ""}><div class="scenery-frame shown">${sets[l.set] ? buildSet(l.set, l.variant).html : ""}</div><canvas class="stage-atmosphere" data-set="${l.set}" data-variant="${l.variant || ""}"></canvas><div class="stage-vignette"></div></div>`]),
    cast: () => Object.keys(portraits).map(who => castTile(who, query.get("mood") || "neutral")),
    moods: () => MOODS.map(mood => castTile(query.get("who") || "Molly Roger", mood)),
    cards: () => [...endingIds.map((id, i) => [id, endingCard(id, i, scenes[id].endingTitle)]), ["back", cardBack(0)]]
};

document.body.style.cssText = "margin:0;background:#15151a;color:#aaa;font:12px monospace";
grid.style.cssText = `display:grid;gap:10px;padding:10px;grid-template-columns:repeat(${query.get("cols") || { sets: 2, cast: 5, moods: 7, cards: 6 }[show]},1fr)`;
grid.innerHTML = VIEWS[show]()
    .filter(([name]) => !only || only.split(",").some(o => name.startsWith(o)))
    .map(([name, html]) => `<figure style="margin:0">${html}<figcaption>${name}</figcaption></figure>`).join("");

grid.querySelectorAll("canvas").forEach(c => createAtmosphere(c).set(buildSet(c.dataset.set, c.dataset.variant || undefined)));

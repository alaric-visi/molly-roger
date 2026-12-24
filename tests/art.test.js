// Every drawing must build without a browser, and build clean.
import { test } from "node:test";
import assert from "node:assert/strict";
import { sets, buildSet } from "../src/stage/art/sets/index.js";
import { portraits, portrait, MOODS } from "../src/stage/art/portraits/index.js";
import { endingCard, cardBack } from "../src/stage/art/cards/index.js";
import { PICTURES } from "../src/stage/art/cards/pictures.js";
import { characters, endingIds, locations, scenes } from "../src/story/index.js";

const matches = (html, re) => [...html.matchAll(re)].map(m => m[1]);

/** Bad numbers, repeated ids, and references to ids nobody defined. */
function assertClean(html, name) {
    assert.doesNotMatch(html, /NaN|undefined|Infinity|\[object/, `${name}: broken value in markup`);
    assert.doesNotMatch(html, /\s(?:width|height|r|rx|ry)="-/, `${name}: negative size`);
    const ids = matches(html, /\bid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length, `${name}: duplicate ids`);
    const shared = /^(tex|fx)-/; // installed once per page by textures.js
    const missing = matches(html, /url\(#([^)]+)\)/g).filter(id => !shared.test(id) && !ids.includes(id));
    assert.deepEqual(missing, [], `${name}: undefined references`);
    for (const tag of ["g", "svg", "defs", "clipPath"]) {
        const opened = matches(html, new RegExp(`<(${tag})(?=[\\s>])`, "g")).length;
        assert.equal(opened, matches(html, new RegExp(`</(${tag})>`, "g")).length, `${name}: unbalanced <${tag}>`);
    }
}

test("every location's set builds, with light and air for the atmosphere", () => {
    const wanted = [...Object.values(locations), { set: "key_art" }];
    for (const { set, variant } of wanted) {
        assert.ok(sets[set], `no set called ${set}`);
        const { html, view, lights, air } = buildSet(set, variant);
        assertClean(html, set);
        assert.ok(view.w > 0 && view.h > 0);
        for (const light of lights) {
            assert.match(light.color, /^#[0-9a-f]{6}$/i, `${set}: light colour`);
            assert.ok([light.x, light.y, light.r, light.strength, light.depth].every(Number.isFinite), `${set}: light position`);
        }
        for (const color of [air.fog, ...air.auroraColors, ...air.shafts.map(s => s.color)]) assert.match(color, /^#[0-9a-f]{6}$/i, `${set}: air colour`);
    }
});

test("every set is used by a location", () => {
    const used = new Set(Object.values(locations).map(l => l.set)).add("key_art");
    assert.deepEqual(Object.keys(sets).filter(name => !used.has(name)), []);
});

test("every character has a portrait with a face for each mood", () => {
    assert.deepEqual(Object.keys(portraits).sort(), Object.keys(characters).filter(c => portraits[c]).sort());
    for (const [who, { mood }] of Object.entries(portraits)) {
        const svg = portrait(who);
        assertClean(svg, who);
        assert.ok(MOODS.includes(mood), `${who}: resting mood`);
        for (const mouth of ["flat", "smile", "frown", "open"]) assert.match(svg, new RegExp(`mouth-${mouth}`), `${who}: ${mouth} mouth`);
    }
    assert.equal(portrait("Nobody"), "");
});

test("two copies of a portrait never share ids", () => {
    assertClean(portrait("Grace") + portrait("Grace", { crop: "face" }), "two Graces");
});

test("every ending has its own card, and the back is clean", () => {
    assert.deepEqual(Object.keys(PICTURES).sort(), [...endingIds].sort());
    endingIds.forEach((id, i) => {
        const card = endingCard(id, i, scenes[id].endingTitle);
        assertClean(card, id);
        assert.ok(card.includes(scenes[id].endingTitle));
    });
    assertClean(cardBack(0), "card back");
});

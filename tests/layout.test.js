// The page layout's logic: how text is split into pages, and when the top bar speaks up.
import { test } from "node:test";
import assert from "node:assert/strict";

import { scenes, items, codex, endingIds } from "../src/story/index.js";
import { paginate } from "../src/engine/pages.js";
import { splitLines } from "../src/engine/dialogue.js";
import { createState, resolveText, castFor } from "../src/engine/rules.js";
import { startNoticing, markSeen, unseen, alertsFor } from "../src/ui/attention.js";

const line = n => ({ text: "x".repeat(n) });
const sizes = pages => pages.map(p => p.map(l => l.text.length));

const run = (changes = {}) => {
    const state = createState({ name: "Wren", address: "matey", pronouns: "they" });
    startNoticing(state);
    return Object.assign(state, changes);
};
const labels = (state, scene = {}) => alertsFor(state, scene).map(a => a.label);

test("pages: whole paragraphs, filled up to the limit", () => {
    assert.deepEqual(sizes(paginate([line(200), line(200), line(200), line(150)], 420)), [[200, 200], [200, 150]]);
    assert.deepEqual(sizes(paginate([line(900), line(200)], 420)), [[900], [200]], "a long paragraph is never split");
    assert.deepEqual(paginate([]), []);
});

test("pages: a stray last line joins the page before it", () => {
    assert.deepEqual(sizes(paginate([line(400), line(40)], 420)), [[400, 40]]);
    assert.deepEqual(sizes(paginate([line(40)], 420)), [[40]]);
});

test("pages: no scene loses, repeats or reorders a word", () => {
    for (const scene of Object.values(scenes)) {
        const state = run();
        const lines = splitLines(resolveText(scene, state), castFor(scene, state));
        assert.deepEqual(paginate(lines).flat(), lines, scene.id);
        assert.ok(paginate(lines).length <= 6, `${scene.id} runs to too many pages`);
    }
});

test("alerts: nothing to say, nothing shown", () => {
    assert.deepEqual(labels(run()), []);
});

test("alerts: a new item is announced until the satchel is opened", () => {
    const state = run();
    const id = Object.keys(items)[0];
    state.items.push(id);
    assert.deepEqual(labels(state), [`New: ${items[id].name}`]);
    assert.deepEqual(unseen(state).carried, [id]);
    markSeen(state, "carried");
    assert.deepEqual(labels(state), []);
});

test("alerts: codex entries are named singly and counted together", () => {
    const state = run();
    state.codex.push(codex[0].id);
    assert.deepEqual(labels(state), [`New: ${codex[0].title}`]);
    state.codex.push(codex[1].id);
    assert.deepEqual(labels(state), ["2 new in the codex"]);
});

test("alerts: danger comes first, and there are never more than two", () => {
    const state = run({ self: 20, suspicion: 90 });
    state.items.push(Object.keys(items)[0]);
    assert.deepEqual(labels(state), ["Losing yourself", "Under watch"]);
    assert.deepEqual(labels(run({ self: 40, suspicion: 74 })), []);
});

test("alerts: an ending offers the run and the gallery instead", () => {
    const state = run({ self: 20, discoveredEndings: endingIds.slice(0, 3) });
    assert.deepEqual(labels(state, { ending: true }), ["Your run", `Endings 3 of ${endingIds.length}`]);
});

test("alerts: a save from before alerts existed treats everything as seen", () => {
    const old = createState({ name: "Wren", address: "matey", pronouns: "they" });
    old.items.push(Object.keys(items)[0]);
    old.codex.push(codex[0].id);
    delete old.seen;
    startNoticing(old);
    assert.deepEqual(labels(old), []);
});

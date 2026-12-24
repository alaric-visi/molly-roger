// Decides what is worth interrupting the picture for. The top bar stays empty
// unless one of these rules has a reason to speak. Pure apart from `state.seen`,
// which is saved with the run and remembers what the player has already looked at.
import { items, flags, codex, endingIds } from "../story/index.js";

export const SELF_DANGER = 40;       // a merger can swallow a mind this thin
export const SUSPICION_DANGER = 75;  // Vane is watching
const MAX_ALERTS = 2;

const held = state => ({
    carried: [...state.items, ...state.flags.filter(id => flags[id]?.note)],
    codex: [...(state.codex || [])]
});

/** Start of a run, or a save from before this existed: nothing counts as new. */
export function startNoticing(state) {
    state.seen ??= held(state);
}

/** The player has opened the satchel ("carried") or the "codex". */
export function markSeen(state, kind) {
    state.seen = { ...state.seen, [kind]: [...new Set([...state.seen[kind], ...held(state)[kind]])] };
}

/** What has turned up since the player last looked. */
export function unseen(state) {
    const now = held(state);
    const fresh = kind => now[kind].filter(id => !state.seen?.[kind].includes(id));
    return { carried: fresh("carried"), codex: fresh("codex") };
}

/**
 * @returns {{ opens: "menu"|"satchel"|"codex"|"gallery", icon: string, label: string, danger?: boolean }[]}
 */
export function alertsFor(state, scene) {
    if (scene?.ending) {
        return [
            { opens: "menu", icon: "fa-scroll", label: "Your run" },
            { opens: "gallery", icon: "fa-clone", label: `Endings ${state.discoveredEndings.length} of ${endingIds.length}` }
        ];
    }
    const alerts = [];
    if (state.self < SELF_DANGER) alerts.push({ opens: "menu", icon: "fa-ghost", label: "Losing yourself", danger: true });
    if (state.suspicion >= SUSPICION_DANGER) alerts.push({ opens: "menu", icon: "fa-eye", label: "Under watch", danger: true });

    const { carried, codex: entries } = unseen(state);
    const found = carried.map(id => items[id]).filter(Boolean).at(-1);
    if (carried.length) alerts.push({ opens: "satchel", icon: found?.icon || "fa-feather", label: found ? `New: ${found.name}` : "New note" });
    if (entries.length) {
        const title = entries.length === 1 && codex.find(e => e.id === entries[0])?.title;
        const label = title ? `New: ${title}` : `${entries.length} new in the codex`;
        alerts.push({ opens: "codex", icon: "fa-book-open", label });
    }
    return alerts.slice(0, MAX_ALERTS);
}

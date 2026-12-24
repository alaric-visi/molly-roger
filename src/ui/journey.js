// The Journey overlay: every step so far, each one a way back via onJump.
import { els, escapeHtml } from "./dom.js";

export function sceneLabel(sceneId) {
    return sceneId.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

export function renderJourneyList(steps, { onJump }) {
    const list = els.journeyList;
    list.innerHTML = "";

    if (!steps.length) {
        list.innerHTML = '<div class="journey-empty">Your journey hasn\'t begun yet.</div>';
        return;
    }

    steps.forEach((step, idx) => {
        const isCurrent = idx === steps.length - 1;
        const item = document.createElement(isCurrent ? "div" : "button");
        item.className = "journey-item" + (isCurrent ? " current" : "");
        const choice = step.choiceText || (idx === 0 ? "Begin the story" : "");
        item.innerHTML = `
            <div class="journey-step-number">${idx + 1}</div>
            <div class="journey-step-content">
                <div class="journey-step-label">${escapeHtml(sceneLabel(step.sceneId))}</div>
                ${choice ? `<div class="journey-step-choice">"${escapeHtml(choice)}"</div>` : ""}
            </div>
            ${isCurrent
                ? '<i class="fas fa-map-marker-alt journey-jump-icon" title="You are here"></i>'
                : '<i class="fas fa-undo journey-jump-icon" title="Jump back here"></i>'}`;
        if (!isCurrent) {
            item.type = "button";
            item.addEventListener("click", () => onJump(idx));
        }
        list.appendChild(item);
    });
}

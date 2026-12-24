import "@fontsource-variable/inter";
import "@fontsource-variable/inter/wght-italic.css";
import "@fontsource-variable/geist";
import "@fontsource/dm-mono/400.css";
import "@fontsource/dm-mono/500.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/stage.css";
import "./styles/scene.css";
import "./styles/overlays.css";
import "./styles/ending.css";
import "./styles/systems.css";
import "./styles/setpieces.css";
import "./styles/home.css";

import { collectElements, els } from "./ui/dom.js";
import { loadSettings, getSettings, onSettingsChange } from "./ui/settings.js";
import * as audio from "./audio/audio.js";
import { watchTheme } from "./ui/theme.js";
import { wireOverlays, openOverlay, closeOverlay, anyOverlayOpen } from "./ui/overlays.js";
import { wireSettings } from "./ui/panels.js";
import { advance, pageBack } from "./ui/reader.js";
import { wireMenu, showWords, wordsHidden } from "./ui/menu.js";
import {
    boot, restart, persist, openJourney, openSatchel, openGallery, openCodex, editPlayer, chooseByNumber, refreshChoices,
    openHome, continueGame, startNewGame
} from "./game.js";
import { isHomeOpen } from "./ui/home.js";
import { initStage } from "./stage/stage.js";

function wireControls() {
    // The menu drawer steps aside for whatever it opens.
    const openMenu = () => openOverlay(els.menuOverlay);
    const fromMenu = open => () => { closeOverlay(els.menuOverlay); open(); };
    els.menuOpen.addEventListener("click", openMenu);
    els.restartBtn.addEventListener("click", fromMenu(restart));
    els.saveBtn.addEventListener("click", fromMenu(() => persist(true)));
    els.aboutLink.addEventListener("click", fromMenu(() => openOverlay(els.aboutOverlay)));
    els.storyLink.addEventListener("click", fromMenu(() => openOverlay(els.storyOverlay)));
    els.settingsLink.addEventListener("click", fromMenu(() => openOverlay(els.settingsOverlay)));
    els.journeyLink.addEventListener("click", fromMenu(openJourney));
    els.satchelLink.addEventListener("click", fromMenu(openSatchel));
    els.galleryLink.addEventListener("click", fromMenu(openGallery));
    els.codexLink.addEventListener("click", fromMenu(openCodex));
    wireMenu({ menu: openMenu, satchel: openSatchel, codex: openCodex, gallery: openGallery });

    // Start screen
    els.homeLink.addEventListener("click", openHome);
    els.homeContinue.addEventListener("click", continueGame);
    els.homeNew.addEventListener("click", startNewGame);
    els.homeGallery.addEventListener("click", openGallery);
    els.homeCodex.addEventListener("click", openCodex);
    els.homeAbout.addEventListener("click", () => openOverlay(els.aboutOverlay));
    els.homeSettings.addEventListener("click", () => openOverlay(els.settingsOverlay));

    // Sound and set-piece settings take effect immediately.
    let setPiecesWas = getSettings().setPieces;
    onSettingsChange(s => {
        audio.setVolume(s.volume);
        audio.setEnabled(s.sound);
        if (s.setPieces !== setPiecesWas) {
            setPiecesWas = s.setPieces;
            refreshChoices();
        }
    });
    // Browsers only allow audio after a gesture.
    window.addEventListener("pointerdown", audio.unlock, { once: true });
    window.addEventListener("keydown", audio.unlock, { once: true });
    wireSettings({ onEditPlayer: editPlayer });

    // Reading: the button, the words themselves, or anywhere on the picture.
    els.pageNext.addEventListener("click", advance);
    els.pageBack.addEventListener("click", pageBack);
    els.sceneText.addEventListener("click", advance);
    els.stage.addEventListener("click", () => (wordsHidden() ? showWords(true) : advance()));

    document.addEventListener("keydown", e => {
        if (anyOverlayOpen() || isHomeOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = document.activeElement?.tagName;
        const onButton = tag === "BUTTON" || tag === "A";

        if (wordsHidden()) {
            if (["Escape", " ", "Enter", "h", "H"].includes(e.key)) {
                e.preventDefault();
                showWords(true);
            }
            return;
        }
        if (e.key === " " && !onButton) {
            // Space turns the page here, never scrolls it.
            e.preventDefault();
            if (!e.repeat) advance();
            return;
        }
        if (e.key === "Enter" && !onButton) {
            if (!e.repeat && advance()) e.preventDefault();
            return;
        }
        if (e.key === "ArrowLeft") pageBack();
        if (e.key === "h" || e.key === "H") showWords(false);
        if (e.key === "m" || e.key === "M") openMenu();
        if (/^[1-9]$/.test(e.key)) chooseByNumber(Number(e.key));
    });
}

window.addEventListener("DOMContentLoaded", () => {
    loadSettings();
    audio.setVolume(getSettings().volume);
    audio.setEnabled(getSettings().sound);
    collectElements();
    watchTheme();
    wireOverlays();
    wireControls();
    initStage();
    boot();
});

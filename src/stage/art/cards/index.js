// Tarot-style ending cards (200x340). Each discovered ending shows its card;
// undiscovered ones show the card back in the Endings gallery.
import { makeKit } from "../kit.js";
import { installTextures } from "../textures.js";
import { cardFront, cardReverse } from "./frame.js";
import { PICTURES } from "./pictures.js";

const CARD_VIEW = { w: 200, h: 340 };
const TENS = ["", "X", "XX", "XXX"];
const UNITS = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
const roman = n => TENS[Math.floor(n / 10)] + UNITS[n % 10];

let copies = 0;
/** The same card can be on stage and in the gallery at once, so every copy gets its own ids. */
function freshKit() {
    installTextures();
    return makeKit(`card${++copies}`, CARD_VIEW);
}

export function endingCard(endingId, index, title) {
    const k = freshKit();
    const { accent, draw } = PICTURES[endingId];
    return cardFront(k, { numeral: roman(index + 1), title, accent, picture: draw(k) });
}

export const cardBack = index => cardReverse(freshKit(), roman(index + 1));

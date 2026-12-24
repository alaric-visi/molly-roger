// The physical card: paper, gilt filigree, numeral cartouche and title ribbon.
import { times } from "../random.js";
import { rect, path, stroke, circle, text, at, ellipse } from "../svg.js";

/** The window the picture shows through. Pictures draw to these coordinates: x 22-178, y 44-270. */
const PICTURE = "M22 56Q34 56 34 44H166Q166 56 178 56V258Q166 258 166 270H34Q34 258 22 258Z";
const GILT = { base: "#b98a24", hi: "#ffe9a8", lo: "#6a4a10" };
const INK = "#1f150c";

const gilt = (d, w = 1.4) => stroke(d, GILT.lo, w + 0.8, 'transform="translate(0.4 0.6)" opacity="0.6"') + stroke(d, GILT.base, w) + stroke(d, GILT.hi, w * 0.35);

const corner = gilt("M4 30C4 14 14 4 30 4M8 24C8 16 16 8 24 8C28 8 29 13 25 14C22 14.6 21 12 22.6 11M8 24C8 28 13 29 14 25C14.6 22 12 21 11 22.6M13 13L19 19", 1.1) + circle(19.6, 19.6, 1.5, GILT.base) + circle(13, 13, 1.3, GILT.hi);
const corners = [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([sx, sy]) => `<g transform="translate(${sx > 0 ? 8 : 192} ${sy > 0 ? 8 : 332}) scale(${sx} ${sy})">${corner}</g>`).join("");

const border = gilt("M40 10H160M40 330H160M10 40V300M190 40V300", 1.2) + stroke("M40 13.4H160M40 326.6H160M13.4 40V300M186.6 40V300", GILT.base, 0.5);

const cartouche = numeral => path("M100 16C112 16 122 20 126 28C122 36 112 40 100 40C88 40 78 36 74 28C78 20 88 16 100 16Z", "#efe0b8") + gilt("M100 16C112 16 122 20 126 28C122 36 112 40 100 40C88 40 78 36 74 28C78 20 88 16 100 16Z", 1.1) + gilt("M72 28C62 22 56 34 46 28M128 28C138 22 144 34 154 28", 1)
    + text(100, 33, numeral, { size: 14, fill: INK, anchor: "middle", extra: 'font-weight="bold" letter-spacing="0.5"' });

const ribbon = (k, title, accent) =>
    path("M8 290L26 287V309L8 314L15 302Z", accent) + path("M192 290L174 287V309L192 314L185 302Z", accent) + path("M8 290L26 287V309L8 314L15 302Z M192 290L174 287V309L192 314L185 302Z", "#000", 'opacity="0.42"') + path("M18 282L26 287V309L18 305Z M182 282L174 287V309L182 305Z", "#000", 'opacity="0.65"')
    + path("M18 282Q100 276 182 282V305Q100 299 18 305Z", accent) + path("M18 282Q100 276 182 282V305Q100 299 18 305Z", k.lin([[0, "#fff", 0.34], [0.4, "#fff", 0], [1, "#000", 0.38]])) + path("M18 282Q100 276 182 282V305Q100 299 18 305Z", "url(#tex-cloth)")
    + stroke("M22 284.6Q100 278.6 178 284.6M22 302.2Q100 296.2 178 302.2", GILT.hi, 0.7, 'opacity="0.85"')
    + text(100, 295.6, title, { size: title.length > 19 ? 11 : title.length > 14 ? 12.6 : 14.5, fill: "#fff6de", anchor: "middle", extra: 'font-weight="bold" stroke="#1f150c" stroke-width="2" stroke-opacity="0.45" paint-order="stroke"' });

const shell = (label, contents) => `<svg class="tarot" viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${contents}</svg>`;

export function cardFront(k, { numeral, title, accent, picture }) {
    const body = rect(1, 1, 198, 338, k.lin([[0, "#f7edd2"], [0.5, "#ecdcb2"], [1, "#d3bb84"]]), `rx="11" stroke="${INK}" stroke-width="1.6"`) + rect(1, 1, 198, 338, "url(#tex-paper)", 'rx="11"')
        + rect(1, 1, 198, 338, k.rad([[0.55, "#7a5a20", 0], [1, "#5a3a10", 0.5]], 0.5, 0.5, 0.72), 'rx="11"') + border + corners + cartouche(numeral)
        + k.clip(PICTURE, picture + rect(22, 44, 156, 226, k.rad([[0.5, "#000", 0], [1, "#000", 0.62]], 0.5, 0.48, 0.74)))
        + stroke(PICTURE, INK, 2.6) + gilt(PICTURE, 1.3) + ribbon(k, title, accent) + gilt("M70 319C80 313 90 325 100 319C110 313 120 325 130 319", 1) + circle(100, 319, 2, GILT.hi);
    return shell(title, k.flat(body));
}

export function cardReverse(k, numeral) {
    const ray = i => at(100, 170, path(`M-2.4 -50L0 ${i % 2 ? -66 : -82}L2.4 -50Z`, i % 2 ? GILT.base : GILT.hi), { rot: i * 15 });
    const guilloche = times(18, i => ellipse(100, 170, 92, 30, "none", `stroke="${i % 3 ? "#4a38a0" : "#8a6dff"}" stroke-width="0.6" opacity="0.6" transform="rotate(${i * 10} 100 170)"`));
    const field = times(12, i => stroke(`M${-160 + i * 34} 340L${20 + i * 34} 0M${20 + i * 34} 340L${-160 + i * 34} 0`, "#3a2c86", 0.7));
    const body = rect(1, 1, 198, 338, k.rad([[0, "#33268a"], [1, "#0d0828"]], 0.5, 0.5, 0.7), 'rx="11" stroke="#05030f" stroke-width="1.6"') + rect(1, 1, 198, 338, "url(#tex-cloth)", 'rx="11"')
        + k.clip("M14 14H186V326H14Z", field + guilloche) + border + corners + circle(100, 170, 84, "none", `stroke="${GILT.base}" stroke-width="0.6" stroke-dasharray="1 3"`) + times(24, ray)
        + circle(100, 170, 49, k.rad([[0, "#2a1d6a"], [1, "#0a0622"]])) + gilt("M51 170A49 49 0 0 1 149 170A49 49 0 0 1 51 170", 1.8) + gilt("M58 170A42 42 0 0 1 142 170A42 42 0 0 1 58 170", 0.7)
        + path("M64 170Q100 132 136 170Q100 208 64 170Z", "#f4ecd2") + path("M64 170Q100 132 136 170Q100 208 64 170Z", "url(#tex-hatch-fine)", 'opacity="0.6"') + gilt("M64 170Q100 132 136 170Q100 208 64 170Z", 2) + circle(100, 170, 17, k.rad([[0, "#c9b8ff"], [0.6, "#6a4aff"], [1, "#1c1050"]])) + times(20, i => at(100, 170, stroke("M0 -8V-15.6", "#e0d6ff", 0.7, 'opacity="0.7"'), { rot: i * 18 })) + circle(100, 170, 7.4, "#07041a") + circle(95.4, 164.6, 3, "#fff")
        + text(100, 47, numeral, { size: 15, fill: GILT.hi, anchor: "middle", extra: 'font-weight="bold"' }) + text(100, 306, "Unwritten", { size: 14, fill: GILT.hi, anchor: "middle", extra: 'font-style="italic" letter-spacing="1.5"' }) + gilt("M62 314C75 309 88 319 100 314C112 309 125 319 138 314", 0.8);
    return shell("Undiscovered ending", k.flat(body));
}

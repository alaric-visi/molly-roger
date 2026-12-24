// SVG primitives. Every function returns markup and knows nothing about scenery.

export const r1 = n => Math.round(n * 10) / 10;

export const rect = (x, y, w, h, fill, extra = "") =>
    `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}" ${extra}/>`;
const polyD = pts => `M${pts.map(p => p.map(r1).join(" ")).join("L")}Z`;
export const poly = (pts, fill, extra = "") => `<path d="${polyD(pts)}" fill="${fill}" ${extra}/>`;
export const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const stroke = (d, color, w = 1, extra = "") =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
export const line = (x1, y1, x2, y2, color, w = 1, extra = "") =>
    stroke(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, color, w, extra);
export const circle = (cx, cy, r, fill, extra = "") =>
    `<circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r1(r)}" fill="${fill}" ${extra}/>`;
export const ellipse = (cx, cy, rx, ry, fill, extra = "") =>
    `<ellipse cx="${r1(cx)}" cy="${r1(cy)}" rx="${r1(rx)}" ry="${r1(ry)}" fill="${fill}" ${extra}/>`;
export const group = (body, attrs = "") => `<g ${attrs}>${body}</g>`;
export const at = (x, y, body, { s = 1, rot = 0, flip = false, attrs = "" } = {}) =>
    `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(rot)}) scale(${flip ? -s : s} ${s})" ${attrs}>${body}</g>`;

export const SERIF = "Georgia, 'Times New Roman', serif";
export const text = (x, y, str, { size = 14, fill = "#fff", family = SERIF, anchor = "start", extra = "" } = {}) =>
    `<text x="${r1(x)}" y="${r1(y)}" font-family="${family}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" ${extra}>${str}</text>`;

/** Lay a shared surface texture (see textures.js) over a shape: the shape is drawn twice. */
const textured = (draw, fill, texture, opacity = 1) =>
    draw(fill) + draw(`url(#tex-${texture})`, `opacity="${opacity}"`);
export const texRect = (x, y, w, h, fill, texture, opacity = 1) =>
    textured((f, e) => rect(x, y, w, h, f, e), fill, texture, opacity);
export const texPath = (d, fill, texture, opacity = 1) =>
    textured((f, e) => path(d, f, e), fill, texture, opacity);
export const texPoly = (pts, fill, texture, opacity = 1) => texPath(polyD(pts), fill, texture, opacity);

/** Collects many small rects/lines of the same colour into one path per colour. */
export function batch() {
    const byStyle = new Map();
    const add = (style, d) => byStyle.set(style, (byStyle.get(style) || "") + d);
    return {
        rect(x, y, w, h, fill, opacity = 1) { add(`fill="${fill}" opacity="${opacity}"`, `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}z`); },
        line(x1, y1, x2, y2, color, w = 1, opacity = 1) { add(`fill="none" stroke="${color}" stroke-width="${w}" opacity="${opacity}"`, `M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`); },
        d(d, fill, opacity = 1) { add(`fill="${fill}" opacity="${opacity}"`, d); },
        toString: () => [...byStyle].map(([style, d]) => `<path ${style} d="${d}"/>`).join("")
    };
}

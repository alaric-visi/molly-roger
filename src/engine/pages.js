// Breaks a scene's lines (see dialogue.js) into short pages, so the words never
// need to cover much of the picture. Pure: shared by the browser and the tests.

const PAGE = 420;  // characters: about six lines of the story panel
const ORPHAN = 90; // a last page shorter than this joins the one before

const lengthOf = page => page.reduce((n, line) => n + line.text.length, 0);

/** Group whole paragraphs into pages; a paragraph is never split. */
export function paginate(lines, limit = PAGE) {
    const pages = [];
    for (const line of lines) {
        const page = pages.at(-1);
        if (page && lengthOf(page) + line.text.length <= limit) page.push(line);
        else pages.push([line]);
    }
    if (pages.length > 1 && lengthOf(pages.at(-1)) < ORPHAN) pages.at(-2).push(...pages.pop());
    return pages;
}

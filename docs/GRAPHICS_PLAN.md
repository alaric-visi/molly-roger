# Graphics & Detail Plan

Goal: move the stage from flat cut-paper silhouettes to a richly drawn, gaslit
Victorian engraving, while leaving the story, rules engine and saves untouched.

Constraints kept: everything is still generated in code (no image assets, no new
dependencies, works under the site's CSP), respects `prefers-reduced-motion`,
and the art modules still build in Node so the story linter can check them.

## 1. What was holding the art back

| # | Finding | Where | Smell | Fix |
|---|---|---|---|---|
| 1 | One 671-line file holding 21 unrelated drawings | `art/locations.js` | Large Class, Divergent Change | Extract Class: one module per realm, thin registry |
| 2 | `kit.js` mixes maths, SVG primitives, props, people and nature | `art/kit.js` | Large Class | Split by subject |
| 3 | Shapes repeated by hand: psychic cube x6, chalkboard x4, ladder x2, book x4, receding corridor x2, crowd x2 | sets, cards | Duplicate Code | Extract Method into shared props |
| 4 | Two different random generators and two star-field functions | kit, cards | Duplicate Code | One `rng`, one `starfield` |
| 5 | Static and animated shapes share one SVG, so each flicker can repaint the whole scene | `kit.svg` | Performance | Separate static and live SVGs per layer |
| 6 | `shadowBlur` per particle per frame | `particles.js` | Performance | Pre-rendered glow sprites |
| 7 | A set is only a string, so nothing else knows where its lamps are | `buildSet` | Primitive Obsession | Return a set object: `{ html, view, lights, air }` |
| 8 | Parallax queries the DOM and restyles on every pointer event | `stage.js` | Performance | Cache layers, one update per frame |
| 9 | The start screen crops an 8:3 scene to a near-square | `home.js` | - | Dedicated key art |

## 2. Art direction

- **Material**: wood, plaster, stone, cloth and paper each have a real surface.
- **Light**: every lamp is a light source. It lights the air around it.
- **Line**: engraved hatching in the shadows, as in an 1840s print.
- **People**: faces, hair, clothes and expressions, drawn from the codex descriptions.

## 3. Work

| Phase | Work | Files |
|---|---|---|
| A. Foundations | Split the kit; texture generator; layer/light collector | `art/svg.js` `random.js` `textures.js` `kit.js` |
| B. Prop library | Windows, panelling, brick, bookcases, columns, lamps, books, desks, skies, seas, trees, ship, crowds | `art/architecture.js` `props.js` `nature.js` `figures.js` |
| C. Scenery | All 21 sets redrawn, plus new start-screen key art | `art/sets/*` |
| D. Cast | All 9 characters as detailed portraits, with expressions and blinking | `art/portraits/*` |
| E. Air | WebGL layer: drifting fog lit by each set's lamps, light shafts, aurora | `atmosphere.js` |
| F. Particles | Sprites, depth of field, rain splashes, ember trails | `particles.js` |
| G. Cards | All 17 ending cards and the card back redrawn | `art/cards/*` |
| H. Room to see it | Stage about half as tall again on desktop; shorter while a mini-game plays | `styles/scene.css` |
| I. Safety | Art tests, contact sheet for reviewing art, before/after check, frame-rate check | `tests/art.test.js` `tools/art-gallery.*` |

## 4. Fallbacks

- No WebGL: the atmosphere canvas is hidden and the scene still has its drawn glows.
- Slow device: the atmosphere lowers its resolution, then switches itself off.
- Reduced motion: one still frame of atmosphere and particles, no parallax, no blinking.

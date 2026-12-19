---json
{
 "id": "layout-grid-advanced",
 "title": "Advanced Grid: subgrid, named lines and areas, nesting, dense packing, alignment, masonry status",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Subgrid aligns the inside of cards across a row and is Baseline widely available. Named lines and areas make structure readable. Dense packing and order break reading order. Content alignment does nothing when fr tracks consume the space. Grid-lanes (masonry) is not usable without a fallback as of 2026-12-18.",
 "directions": [],
 "patterns": ["gallery", "bento-grid", "dashboard-overview", "article", "landing-section"],
 "stance": "adopt-selectively",
 "confidence": "high",
 "sources": [
  {"label": "CSS Grid Level 2, 9 Subgrids (track count, no implicit tracks)", "url": "https://www.w3.org/TR/css-grid-2/#subgrids", "tier": "primary"},
  {"label": "CSS Grid Level 2, Subgrid implicit grid", "url": "https://www.w3.org/TR/css-grid-2/#subgrid-implicit", "tier": "primary"},
  {"label": "CSS Grid Level 2, Subgrid line name inheritance", "url": "https://www.w3.org/TR/css-grid-2/#subgrid-line-name-inheritance", "tier": "primary"},
  {"label": "CSS Grid Level 2, Subgrid item contribution (margin, border, padding, gap difference)", "url": "https://www.w3.org/TR/css-grid-2/#subgrid-item-contribution", "tier": "primary"},
  {"label": "CSS Grid Level 2, grid-auto-flow", "url": "https://www.w3.org/TR/css-grid-2/#grid-auto-flow-property", "tier": "primary"},
  {"label": "CSS Grid Level 2, Auto-placement algorithm", "url": "https://www.w3.org/TR/css-grid-2/#auto-placement-algo", "tier": "primary"},
  {"label": "CSS Grid Level 2, grid-template-areas", "url": "https://www.w3.org/TR/css-grid-2/#grid-template-areas-property", "tier": "primary"},
  {"label": "CSS Grid Level 2, Implicit named areas", "url": "https://www.w3.org/TR/css-grid-2/#implicit-named-areas", "tier": "primary"},
  {"label": "CSS Grid Level 2, 10 Alignment and spacing", "url": "https://www.w3.org/TR/css-grid-2/#alignment", "tier": "primary"},
  {"label": "CSS Box Alignment Level 3, safe and unsafe overflow alignment", "url": "https://www.w3.org/TR/css-align-3/#overflow-values", "tier": "primary"},
  {"label": "MDN - Subgrid (Baseline widely available since September 2023; last modified 2025-11-07; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid", "tier": "primary"},
  {"label": "web.dev - CSS subgrid (2023-09-28)", "url": "https://web.dev/articles/css-subgrid", "tier": "primary"},
  {"label": "MDN - Grid layout and accessibility (last modified 2025-11-07)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Grid_layout_and_accessibility", "tier": "primary"},
  {"label": "MDN - Grid lanes layout (Limited availability, experimental; last modified 2026-08-27; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Grid_lanes", "tier": "primary"},
  {"label": "WebKit - Introducing CSS Grid Lanes (2025-12-19)", "url": "https://webkit.org/blog/17660/introducing-css-grid-lanes/", "tier": "primary"},
  {"label": "Measurements on Chromium 160.0.8195.19, Playwright, 2026-12-18 (this work)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Use the advanced features to remove JavaScript and magic numbers, not to look clever. Subgrid is the one that solves a real compositional problem (inner alignment across siblings). Dense packing and visual reordering trade accessibility for tidiness. Masonry is not yet something to depend on.

## Concepts
- **Subgrid.** `grid-template-rows: subgrid` (and/or columns) makes a grid item use the parent's tracks for that axis instead of its own. The item spans N parent tracks and gets N tracks. Effect: each card's title, body and footer sit on shared rows, so the tallest title in a row sets the row for all cards; footers and buttons align without fixed heights.
  - Inherited: track sizes, the parent's gap (override with `row-gap`/`column-gap` on the subgrid; `0` pulls its lines to the middle of the parent gap), and the parent's explicit line names, added to any local names (`grid-template-columns: subgrid [a] [b]`). Line numbers restart at 1 inside.
  - The subgrid's margin, border and padding act as extra margin on its edge items, so a bordered card still pads its content while sharing tracks.
  - In a subgridded axis no implicit tracks exist: surplus items are clamped into the last track and stack there. Its own alignment (`align-content`, `justify-self`) is ignored in that axis; it always stretches.
  - Fallback: without support the `subgrid` value is invalid and dropped, so the card keeps its own tracks. Cards still work, titles and footers just do not align. Baseline widely available since September 2023 (MDN, read 2026-12-18), so a fallback rule is rarely needed; `@supports (grid-template-columns: subgrid)` (web.dev) gates it if the target browsers are old.
- **Named lines and areas.** `[full-start content-start]` names make `grid-column: content` readable and survive adding a column. Areas are best for page-level shapes that are reassigned at breakpoints (redefine the template string, not the children). A name needs a filled rectangle and equal row lengths. Area names create `-start`/`-end` lines, so one template serves both styles.
- **Nested grids.** A grid inside a cell is independent: its tracks do not line up with the parent. Use nesting when the inner block has its own rhythm (a form inside a card); use subgrid when it must share the parent's lines. Count levels; more than two nested grid levels in one component is usually a missing parent track.
- **Auto-placement.** Items are placed in order-modified document order. With the default sparse flow the cursor only moves forward, so an item that does not fit in the current row leaves a hole and starts the next row. `grid-auto-flow: dense` restarts the search from the beginning for each item and fills earlier holes. Effect: no gaps in a gallery of mixed spans, but items appear out of source order. Keyboard focus and screen readers still follow the source, so focus jumps visibly (MDN accessibility page). Use it only for sets whose order carries no meaning (decorative tiles, tag clouds); never for steps, rankings, search results, or tables of records.
- **Alignment.** `justify-items`/`align-items` position items inside their area; `justify-content`/`align-content` position the whole track set inside the container. Content alignment has no effect when `fr` tracks (or `auto` tracks with `normal`) already consume all free space; it matters for fixed or `minmax(.., <length>)` tracks, e.g. centring a 20rem-wide pair of columns. `normal` on a container behaves as `stretch`: auto tracks grow to fill. Add `safe` to centring (`align-items: safe center`) when content may exceed the cell, so overflow does not extend beyond the start edge.
- **Asymmetric and editorial grids.** Combine a many-column base grid (12) with spans of unequal size; the asymmetry reads as intentional only when edges snap to the same lines (alignment, `layout-alignment-proximity`). Use `minmax(0, 1fr)` columns and `grid-column: 2 / span 7`. Rows with `auto` heights keep text free; fixed row heights make the grid look neat in a mock-up and break on the first long translation.
- **Masonry / grid lanes.** `display: grid-lanes` with `grid-template-columns` packs items into columns by height (waterfall); `grid-template-rows` gives the brick variant. MDN labels it Limited availability and experimental; WebKit introduced it on 2025-12-19 (Safari Technology Preview, with property names still changing: `item-tolerance`, then `flow-tolerance`, then `fit-tolerance`). Older `grid-template-*: masonry` is superseded.

## Evidence
Chromium 160.0.8195.19, Playwright, 2026-12-18:
- Cards in a 3-column grid, long title in card 1. Without subgrid (each card its own 3-row grid): body paragraphs began at y = 41, 23, 23; with `grid-row: span 3; grid-template-rows: subgrid`: body y = 41, 41, 41 and links y = 99, 99, 99; the parent resolved rows `34px 48px 16px`.
- Subgrid of 3 rows with 5 auto-placed children (20 px each): row tops 0, 20, 40, 40, 40. Items 3 to 5 stacked in the last track; no implicit rows.
- Three items, spans 2, 2, 1 in `repeat(3, 100px)`: sparse placed item 3 at (200, row 2) leaving the top-right cell empty; `dense` placed it at (200, row 1), above and before item 2 in reading order.
- `justify-content: center`: moved `100px 100px` tracks to x = 200; no change for `1fr 1fr`. `auto auto` with `normal` gave 300/300; with `start` 8.9/8.9.
- `CSS.supports("display", "grid-lanes")` and `CSS.supports("grid-template-rows", "masonry")` both returned false in Chromium 160; `grid-template-columns: subgrid` returned true.

## Examples
```css
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr)); gap: 1.5rem; }
.card  { display: grid; grid-row: span 3; grid-template-rows: subgrid; row-gap: .5rem; }
/* children: title, body, footer -> one row each; the tallest in each row wins */
```
Masonry with a safe fallback:
```css
.wall { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr)); gap: 1rem; }
@supports (display: grid-lanes) { .wall { display: grid-lanes; } }
```
The fallback is an ordinary grid with ragged-free rows, which is a different composition; check it as a design, not as an error state.

## Mistakes
- Subgrid on a card whose parent row count is unknown. `span 3` must equal the number of direct children in the axis.
- Expecting subgrid to share row gap you did not intend; set `row-gap` on the subgrid.
- `dense` on content with order or rank; hidden tab-order jumps.
- Content alignment on `fr` tracks, then adding wrappers to "centre" them.
- Row templates with fixed heights in an editorial layout.
- Shipping `grid-lanes` with no fallback.

## Apply
1. Cards with title/body/footer in one row of siblings: use subgrid rows, not equal fixed heights.
2. Does each subgrid item's span equal its child count? Yes/no.
3. Is `dense` absent from any list whose order matters? Yes/no.
4. Tab through the page: does focus follow the visual order?
5. Is `align-items`/`justify-content` used only where free space exists?
6. Is every use of `grid-lanes` inside `@supports` with a designed fallback?
7. Do named areas form filled rectangles with equal-length rows?

## Limits
The auto-placement cursor rules were read from the spec's summary; step-by-step cases for column flow and row-locked items were not tested. Subgrid in the column axis with differing gaps was read, not measured. Masonry status can change quickly: only Chromium 160 was tested, Safari and Firefox support rests on MDN and WebKit's post (neither names a stable Safari or Firefox release in what was read). Page-level recipes: `lp-card-collection`, `lp-image-gallery`, `lp-bento`, `lp-editorial`.

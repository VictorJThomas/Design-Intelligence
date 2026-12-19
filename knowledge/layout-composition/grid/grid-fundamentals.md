---json
{
 "id": "layout-grid-fundamentals",
 "title": "CSS Grid fundamentals: explicit and implicit grids, lines, placement, gap",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Grid composes in two dimensions: the container owns tracks and gaps, items are placed onto lines. Covers explicit versus implicit tracks, lines and spans, grid-auto-*, gap, and how stretch treats text, images and aspect-ratio boxes.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "gallery", "landing-section"],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  {"label": "CSS Grid Layout Module Level 2, 7.2 Explicit track sizing (track list, fr, percentages)", "url": "https://www.w3.org/TR/css-grid-2/#track-sizes", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.6 Implicit grid and grid-auto-rows/columns", "url": "https://www.w3.org/TR/css-grid-2/#implicit-grids", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.7 grid-auto-flow", "url": "https://www.w3.org/TR/css-grid-2/#grid-auto-flow-property", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.8 Gutters (row-gap, column-gap)", "url": "https://www.w3.org/TR/css-grid-2/#gutters", "tier": "primary"},
  {"label": "CSS Grid Level 2, 9 Alignment and spacing", "url": "https://www.w3.org/TR/css-grid-2/#alignment", "tier": "primary"},
  {"label": "CSS Box Alignment Level 3, align-self and justify-self (normal behaves as stretch for non-replaced grid items)", "url": "https://www.w3.org/TR/css-align-3/", "tier": "primary"},
  {"label": "MDN - Grid layout and accessibility (last modified 2025-11-07)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Grid_layout_and_accessibility", "tier": "primary"},
  {"label": "Measurements on Chromium 160.0.8195.19, Playwright, 2026-12-18 (this work)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Use Grid when the container, not the content, should decide where things sit, and when rows and columns both matter. Grid gives alignment across rows and columns by construction; Flexbox aligns along one axis (`layout-grid-vs-flex`). Most grid bugs come from not knowing which tracks exist and who sizes them.

## Concepts
- **Explicit grid.** Tracks declared by `grid-template-columns`, `grid-template-rows` and `grid-template-areas`. Lines are numbered from 1 and from -1 (the last explicit line). `grid-column: 2 / 5` and `grid-column: 2 / span 3` are the same placement.
- **Implicit grid.** An item placed outside the explicit grid, or auto-placed past its last track, creates tracks. `grid-auto-rows` and `grid-auto-columns` size them; the default is `auto`. A list of sizes repeats. Visual effect: a feed with `grid-template-columns` only gets rows that fit their content; `grid-auto-rows: 8rem` makes every row equal and clips or overflows long content.
- **Placement.** An item can name a line, a span, or nothing (auto). Auto items follow `grid-auto-flow` (details in `layout-grid-advanced`). Items may overlap when placed on the same cells; later items paint over earlier ones (use `z-index` only if the paint order is wrong).
- **Gap.** `gap` behaves as extra fixed-size tracks between tracks, never before the first or after the last. It belongs to the container, so cards need no margin and the outer edge stays aligned with the page. Gaps collapse together with a collapsed track.
- **Stretch.** By default a grid item is stretched to fill its area on both axes, unless it is a replaced element or has an aspect ratio. Visual effect: cards in a row are equal height without extra code; a button put straight in a grid cell becomes full width until `justify-self: start`.
- **Areas.** `grid-template-areas` names rectangles. Each string is a row; every row needs the same number of cells; a name must form a filled rectangle, otherwise the whole declaration is dropped. Named areas also create `name-start` and `name-end` lines.
- **Overflow.** Tracks sized in fixed units wider than the container overflow it; the grid does not shrink them. Fixed tracks plus a narrow viewport is the main source of page-level horizontal scroll (see `layout-grid-track-sizing`).

## Evidence
Behaviour is normative in CSS Grid Level 2 (sections linked above). Measured in Chromium 160.0.8195.19 on 2026-12-18:
- Three columns of `33.333%` with `gap: 20px` in a 600 px container gave scrollWidth 640 (40 px overflow, exactly two gaps). Three `1fr` columns gave 600; tracks 186.66 px each.
- `grid-template-rows: 50% 50%` in a container with no definite height gave container height 200 and rows 100 px each (the percentage acted as `auto`, then resolved against the result). With `height: 400px` the rows were 200 px each.
- An `<img>` (natural 400x100) in a 300x200 cell with no `width` kept its natural 400x100 and overflowed the column. With `width: 100%` it was 300x75: it is not stretched to the row height.
- A `div` with `aspect-ratio: 16/9`, no width, in the same cell was 300 x 168.75: it stretched in the inline axis only and did not fill the 200 px row.
- `justify-content: center` on `repeat(2, 100px)` in 600 px moved the tracks to x=200; on `1fr 1fr` it changed nothing, because the tracks already consume the free space.

## Examples
```css
.page {
  display: grid;
  grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] minmax(0, 70ch) [content-end] minmax(1rem, 1fr) [full-end];
  row-gap: 1.5rem;
}
.page > * { grid-column: content; }          /* line names form an area "content" */
.page > .bleed { grid-column: full; }
```
Equal-height rows without fixing a height: `grid-auto-rows: 1fr` makes all implicit rows the height of the tallest one.

## Mistakes
- Percent column widths plus `gap`: the sum exceeds 100%. Use `fr`.
- Using `grid-auto-rows: <fixed>` for content of unknown length.
- Placing items with explicit line numbers for a responsive layout; the numbers do not move with the track count. Use areas or names.
- Leaving the default stretch on images or buttons, then wondering why they distort or fill the cell. Set `align-self`/`justify-self`, `object-fit` or `width: 100%`.
- A `grid-template-areas` row of different length, or an L-shaped name: the declaration is ignored with no error.
- Reordering items visually with placement or `order` to fix a logical order. Tab and screen-reader order follow the source (MDN accessibility page); change the HTML instead.

## Apply
1. Decide whether the layout needs both axes. If not, consider `layout-flex-fundamentals`.
2. Put spacing between tracks in `gap`, not margins on items.
3. Give every explicit axis tracks that can shrink (`fr` or `minmax(0, 1fr)`), see `layout-grid-track-sizing`.
4. For content of unknown length use `grid-auto-rows: minmax(min-content, auto)` or leave `auto`; do not use fixed row heights.
5. Name lines or areas for page-level structure; keep numbers for local spans.
6. Set `align-self`/`justify-self` explicitly on buttons, badges and media in a cell.
7. Check the source order is the reading order before shipping.
8. Page-level recipes: `lp-app-shell`, `lp-dashboard`, `lp-card-collection`.

## Limits
Measurements are one engine (Chromium). Spec behaviour is the reference for others. Section 6.2 grid item sizing and the full intrinsic algorithm were not read line by line; the stretch rules above are stated from the Box Alignment page and tested.

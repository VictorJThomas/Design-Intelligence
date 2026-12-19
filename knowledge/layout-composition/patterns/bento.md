---json
{
 "id": "lp-bento",
 "title": "Bento: named areas of unequal tiles, one lead, DOM order equals reading order",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A summary of unlike features in tiles of different sizes on named grid areas: 4 columns from 1024 px, 2 from 640 px, 1 below. One tile leads by size. No dense packing, so reading order and DOM order agree. Tiles grow with content instead of clipping.",
 "directions": [],
 "patterns": ["bento-grid", "landing-section"],
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-bento.html", "tier": "internal"},
  {"label": "layout-advanced-composition (bento row and evidence; no controlled study of task benefit)", "url": "internal:knowledge/layout-composition/fundamentals/advanced-composition.md", "tier": "internal"},
  {"label": "layout-grid-advanced (named areas, dense packing breaks reading order)", "url": "internal:knowledge/layout-composition/grid/grid-advanced.md", "tier": "internal"},
  {"label": "Case study: marketing pages (Stripe tile section reads as a bento; tile widths not measured)", "url": "internal:knowledge/layout-composition/case-studies/marketing-pages.md", "tier": "internal"},
  {"label": "Reference entries stripe-home, framer-home, ramp-home, superhuman-home", "url": "internal:references/entries/stripe-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid"],
  "responsive": ["reflow", "stack"],
  "references": ["stripe-home", "framer-home", "ramp-home", "superhuman-home"],
  "library": ["landing-page"],
  "example": "knowledge/layout-composition/examples/lp-bento.html"
}
}
---
## What
Five to nine tiles in a grid where tiles span different numbers of cells. Each tile is a short idea with a heading.

## Why it works
Size gives rank: the biggest tile is read first, the rest are scanned. Named areas make the shape readable and let the template change at breakpoints without touching the children.

## Use when
- A marketing summary of unlike features or facts.
- The tiles are independent and any one can be skipped.

## Avoid when
- Operational or comparable data: use `lp-dashboard` and `lp-kpi-row`. Quiet and expressive directions both list identical-tile defaults and bento as anti-patterns for their domains.
- Items of equal rank: `lp-card-collection`.
- The reading order matters (steps, rankings).

## Structure
```
>= 1024:            640-1023:       < 640:
lead lead b  c      lead lead       lead
lead lead d  d      b    c          b ...
e    f    g  g      d    d
                    e    f
                    g    g
```
```css
.bento{display:grid;grid-template-columns:minmax(0,1fr);grid-auto-rows:minmax(10rem,auto);gap:1rem}
@media (min-width:640px){
  .t-lead{grid-area:lead;min-block-size:14rem} .t-b{grid-area:b} /* c..g likewise */
  .bento{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"lead lead" "b c" "d d" "e f" "g g"}
}
@media (min-width:1024px){
  .bento{grid-template-columns:repeat(4,minmax(0,1fr));grid-template-areas:"lead lead b c" "lead lead d d" "e f g g"}
}
```
Assign `grid-area` only inside the queries: at one column those names create implicit tracks (the example failed on this at 320 px).

## Responsive
Reflow: 4, then 2, then 1 column, by viewport, because the shape is page structure. Areas are redefined per step; source order is unchanged and equals reading order at every step (the example sorts tiles by position and compares). Reduce to one column rather than shrinking tiles below readable size.

## Accessibility
- Each tile has a heading (`h2` or `h3` by context).
- DOM order is the reading order; do not use `grid-auto-flow: dense`.
- Any tile that is clickable is a link with a clear name, not a clickable box.
- Text contrast on tinted or dark tiles at least 4.5:1.

## Mistakes
- `dense` packing to fill holes: focus jumps against the picture.
- Fixed tile heights: long titles or translations clip (`overflow: hidden` here only hides a bug; the example checks no clipping).
- Equal styling for unequal tiles: no lead.
- Bento as the default for everything.

## Alternatives
`lp-feature-split` for fewer, richer rows. `lp-card-collection` for many equal items. `lp-dashboard` for data.

## Directions
Tokens only: `--gap`, `--radius`, tile fill, lead fill. Expressive: large radius, one saturated tile. Editorial: rules, no boxes, or avoid. Quiet: hairline tiles, ink lead; avoid for operational content. Fintech: plain tiles with figures.

## Evidence
- Observed, `stripe-home` scrolled capture (opened, 1440 px): a row of three equal tiles, each with a heading top left, an expand icon top right, and a product fragment below; above it, wider tiles. The wide pair on top is recorded in `layout-advanced-composition`. Tile widths were not measured (`case-layout-marketing-pages`). Whether the tiles share one grid is Inferred from the look.
- Recorded in `framer-home`, `ramp-home` and `superhuman-home` entries: feature sections tagged as bento; not reopened.
- Confidence low: `trend-bento-grids-default` records saturation in marketing and no controlled study of a task benefit. This pattern is a layout recipe, not an endorsement.
- Example check, Chromium 160: 4, 2 and 1 columns; lead tile at least 1.2 times the area of any other; with a duplicate area assignment the reading-order check failed.

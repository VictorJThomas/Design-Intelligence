---json
{
 "id": "lp-card-collection",
 "title": "Card collection: auto-fill columns, subgrid rows, and its loading, empty and single-item states",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A set of similar items as cards. Columns come from the container's own width (auto-fill with a min(100%, X) guard), subgrid aligns title, body and footer across a row, and the pattern defines variable-length content, one item, loading and empty. Same CSS works in a wide main column and a narrow side column.",
 "directions": [],
 "patterns": ["gallery", "landing-section", "detail-panel"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-card-collection.html", "tier": "internal"},
  {"label": "layout-grid-track-sizing (auto-fit versus auto-fill measured; min(100%, X) guard) and layout-grid-advanced (subgrid)", "url": "internal:knowledge/layout-composition/grid/grid-track-sizing.md", "tier": "internal"},
  {"label": "layout-flex-advanced (flex wrap: every line independent, stretched last row)", "url": "internal:knowledge/layout-composition/flexbox/flex-advanced.md", "tier": "internal"},
  {"label": "MDN Subgrid (Baseline widely available since September 2023; last modified 2025-11-07; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid", "tier": "primary"},
  {"label": "Reference entries pudding-home, linear-docs, supabase-docs, stripe-docs-payments", "url": "internal:references/entries/pudding-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "collection",
  "models": ["grid"],
  "responsive": ["reflow", "stack"],
  "references": ["pudding-home", "linear-docs", "supabase-docs", "stripe-docs-payments"],
  "library": ["empty-state", "skeleton", "badge"],
  "example": "knowledge/layout-composition/examples/lp-card-collection.html"
}
}
---
## What
Equal-width cards, each with a title, a body and a footer, in a grid that fits as many columns as the container allows. Cards link to something or open something; the card is the unit.

## Why it works
`auto-fill` with a rem minimum ties the column count to the space and to content (title length), not to a device. Subgrid gives each card three shared rows, so footers sit on one line however long the title. Nothing is fixed in height.

## Use when
- Similar items to browse: projects, templates, articles.
- The same collection appears in more than one slot (main column and sidebar).

## Avoid when
- Items have many comparable fields: a table, `lp-data-page`.
- Items are unlike in rank: `lp-bento`.
- Images dominate and ratios must be fixed: `lp-image-gallery`.
- Tags or chips with ragged rows: Flex wrap is right there (`layout-flex-advanced`).

## Structure
```
auto-fill, 20rem min:   [card][card][card]
                        [card]                 last row keeps card width
card (3 subgrid rows):  title
                        body
                        footer (aligned to the row's tallest)
states: loaded | one item | loading (skeleton cards) | empty (message + action)
```
```css
.cards{display:grid;gap:1.5rem;
  grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))}
.card{display:grid;grid-row:span 3;grid-template-rows:subgrid;row-gap:.5rem;min-inline-size:0}
.card h3,.card p{overflow-wrap:anywhere}
.card footer{align-self:end}
```
`span 3` equals the child count. A missing field keeps its element ("No description", "No owner"). Loading: skeleton cards with the same three parts, the list `aria-busy`, a status text. Empty: replace the grid with one sentence and the next action.

## Responsive
Reflow by the grid's container, not the viewport: in the example the same CSS gives three columns in the 1440 px main slot and one column in the 20 rem side slot, with no query. Below the minimum the `min(100%, X)` guard makes one column; without it 320 px overflowed (the harness caught it with a 20 rem minimum). Choose the minimum from the longest title, in rem.

## Accessibility
- A list (`ul`) or a set of `article`s with a heading each; the card link is the title, not a full-card overlay of nested links.
- Loading: `aria-busy` plus an announced status; skeletons are `aria-hidden`.
- Empty: `role="status"`, a real button.

## Mistakes
- `auto-fit` when one card should stay card-sized: the lone card stretched to 736 px in the example check.
- Fixed `minmax(250px, 1fr)` without `min(100%, …)`.
- Flex wrap with `flex-grow`: the last row stretches.

## Alternatives
`lp-image-gallery`, `lp-bento`, `lp-media-object` for one row item, `lp-card-anatomy` for the inside of the card.

## Directions
Tokens only: `--card-min`, `--gap`, `--pad`, radius, border or shadow. Quiet: hairline border, no shadow, compact. Fintech: figures in the footer, tabular. Editorial: no box, a rule and space. Expressive: larger radius and padding, fewer columns.

## Evidence
- Observed, `pudding-home` desktop capture (opened, 1440 px): a three-column grid of numbered stories, each a coloured field around a screenshot, a title and one grey line. The entry records one column of 358 px tiles at 390 px.
- Recorded in `linear-docs` (not reopened): cards become a single column at 390 px and each keeps a tall empty top area, spending about 280 px per entry. That is a cost of a fixed card height; this pattern avoids it.
- Recorded in `supabase-docs` and `stripe-docs-payments`: framework tiles drop to two columns, tab cards stack to one at 390 px.
- Inferred only: that these products use auto-fill grids; implementation not read.
- Example check, Chromium 160: first-row count equals `min(items, floor((width + gap) / (min + gap)))` in both slots; rows aligned by subgrid; with subgrid removed the alignment check failed at 768 px; with `auto-fit` the one-item width check failed (736 versus 356 px).
- No container query is needed: the grid already responds to its own width (`layout-container-queries`).

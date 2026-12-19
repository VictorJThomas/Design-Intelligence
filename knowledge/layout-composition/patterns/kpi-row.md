---json
{
 "id": "lp-kpi-row",
 "title": "KPI row: equal tiles that share rows through subgrid",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A strip of lead figures. Tiles reflow with auto-fit by their container's width, and subgrid keeps labels, values and deltas on shared lines even when a label wraps. Covers one tile, a missing delta, a loading tile and numbers too long for a tile.",
 "directions": [],
 "patterns": ["kpi-cards", "dashboard-overview", "analytics"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-kpi-row.html", "tier": "internal"},
  {"label": "layout-grid-track-sizing (auto-fit versus auto-fill; min(100%, X) guard) and layout-grid-advanced (subgrid)", "url": "internal:knowledge/layout-composition/grid/grid-advanced.md", "tier": "internal"},
  {"label": "MDN Subgrid (Baseline widely available since September 2023; last modified 2025-11-07; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid", "tier": "primary"},
  {"label": "Case study: analytics dashboards (Plausible KPI strip 6 in a row, 2 by 3 at 834 and 390 px; Verified)", "url": "internal:knowledge/layout-composition/case-studies/analytics-dashboards.md", "tier": "internal"},
  {"label": "Reference entries plausible-live-demo, grafana-play, shadcn-blocks, mercury-demo", "url": "internal:references/entries/plausible-live-demo.json", "tier": "internal"},
  {"label": "DESIGN.md, Do not: a row of identical metric cards as the default home", "url": "internal:DESIGN.md", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid"],
  "responsive": ["reflow", "stack"],
  "references": ["plausible-live-demo", "grafana-play", "shadcn-blocks", "mercury-demo"],
  "library": ["kpi-cards", "skeleton"],
  "example": "knowledge/layout-composition/examples/lp-kpi-row.html"
}
}
---
## What
Three to six comparable figures in a row: label, value, change. Each tile is a `li` in a list.

## Why it works
Equal tiles in a row invite comparison (repetition, `layout-visual-composition`). Subgrid puts every value on one line even when one label takes three lines, so the eye scans values, not boxes.

## Use when
- The figures are of the same kind and compared by the user.
- The row leads a dashboard or report.

## Avoid when
- One figure matters: make it the lead (large, alone), not one of six equal tiles. Quiet lists identical metric cards as the default home under Do not.
- Figures need explaining: a panel with a chart (`lp-dashboard`).
- Values have more than about 9 characters: format compactly (€12.5M) in the tile; the full value belongs to the detail.

## Structure
```
[label       ] [label                ] [label   ]
[VALUE       ] [VALUE                ] [VALUE   ]   rows shared by subgrid
[delta       ] [delta                ] [delta   ]
```
```css
.kpis ul{display:grid;gap:1rem;
  grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))}
.kpi{display:grid;grid-row:span 3;grid-template-rows:subgrid;row-gap:.25rem;min-inline-size:0}
.kpi-value{align-self:end;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
```
`span 3` must equal the number of children. Keep a child for every row, even when the field is missing: show "No comparison yet", not nothing.

## Responsive
Reflow by the row's own width, not the viewport: the same markup gives 6, 3 or 1 column in a wide slot, a side column or a one-tile slot. `auto-fit` lets few tiles fill the row; a lone tile then spans it, so cap the list width if one tile should stay tile-sized. A different arrangement is a different task: if only the lead figure matters on a phone, show it and collapse the rest (`layout-adaptive-transformations`).

## Accessibility
- Use a list (or `dl` with pairs); keep reading order label, value, change.
- Direction of change needs a word or sign, not colour or an arrow alone.
- A loading tile is `aria-busy` and has a hidden "Loading" text.

## Mistakes
- `grid-row: span 3` with two children: the third row is empty and tiles misalign.
- Leaving out subgrid because the labels are short today: in a validation run both builds did, and a wrapped label moved one figure 19.5 px below its neighbours. Test with one label long enough to wrap.
- An odd number of tiles in two columns with the last one stretched across the row: go from three columns to one, or leave the cell empty.
- Fixed tile heights: a wrapped label clips.
- Big values that wrap mid-number. In the example the 14-character value wraps to two lines in a narrow tile; treat that as a data format bug.
- A viewport media query per row; the row sits in different slots.

## Alternatives
A single card with vertical hairlines (Plausible's KPI strip is one card, per the entry). `lp-dashboard` panels. `lp-bento` for unlike items.

## Directions
Tokens only: `--tile-min`, `--gap`, `--pad`, radius, value size. Quiet: hairline tiles, no fill, one text size step. Fintech: tabular figures, currency once, status word with change. Editorial: rules instead of boxes; use sparingly. Expressive: one feature-coloured tile at most.

## Evidence
- Observed, `plausible-live-demo` at 390 px (capture opened): six metrics as a 2 by 3 grid with a vertical rule between columns, above the chart. Verified in `case-layout-analytics-dashboards`: one row of six at 1440 and 1920 px.
- Recorded in `grafana-play` (desktop capture opened): eight stat panels in one row, titles cut ("Money M..." in the entry); at 390 px they stack one per row, which the entry says loses the single-row comparison.
- Inferred: tiles share a grid; implementation not read. The example's container-query use was dropped: it broke subgrid alignment when `container-type` sat on the subgrid item (`layout-container-queries`).
- Example check, Chromium 160: column count, equal heights, aligned value bottoms and deltas across wrapped rows; with `subgrid` removed the value alignment check failed at 768 to 1920 px.

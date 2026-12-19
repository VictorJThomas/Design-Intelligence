---json
{
 "id": "lp-dashboard",
 "title": "Dashboard: lead figures, then a grid of panels with equal gaps",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A monitoring page: a header with filters, a row of lead figures, then panels on a grid that goes from one to two to twelve columns. Panels own their states (loading, empty). Covers the gap rule, equal heights, and why width policy follows the task.",
 "directions": [],
 "patterns": ["dashboard-overview", "kpi-cards", "analytics"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-dashboard.html", "tier": "internal"},
  {"label": "Case study: analytics dashboards (Grafana, Plausible, Mercury width policies; Verified and Observed as labelled there)", "url": "internal:knowledge/layout-composition/case-studies/analytics-dashboards.md", "tier": "internal"},
  {"label": "Reference entries grafana-play, plausible-live-demo, mercury-demo, shadcn-blocks", "url": "internal:references/entries/grafana-play.json", "tier": "internal"},
  {"label": "layout-grid-track-sizing (minmax(0,1fr), auto-fit)", "url": "internal:knowledge/layout-composition/grid/grid-track-sizing.md", "tier": "internal"},
  {"label": "DESIGN.md, Do not: a row of identical metric cards as the default home", "url": "internal:DESIGN.md", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid"],
  "responsive": ["reflow", "stack"],
  "references": ["grafana-play", "plausible-live-demo", "mercury-demo", "shadcn-blocks"],
  "library": ["dashboard-overview", "kpi-cards", "trend-chart", "skeleton", "empty-state"],
  "example": "knowledge/layout-composition/examples/lp-dashboard.html"
 }
}
---
## What
A page for comparing and monitoring. Order: header with filters, lead figures, panels. Each panel has a title, a body and its own loading and empty states.

## Why it works
One lead block sets the question; panels answer it in parallel. One gap token between every block makes rows read as a set. Equal heights in a row come from the grid stretching panels, not from fixed heights (`layout-grid-fundamentals`).

## Use when
- The user compares several measures or watches change over time.
- Panels are independent and can be loaded and failed separately.

## Avoid when
- The task is one record or one table: `lp-data-page`.
- The figures are not compared. Quiet's `DESIGN.md` lists a row of identical metric cards as the default home under Do not; lead with the one figure that matters.
- Unlike items, summary tiles for a marketing page: `lp-bento`.

## Structure
```
header: title ............ [filters]
lead:   [kpi][kpi][kpi][kpi]          (lp-kpi-row)
>=1280: [ chart (8)         ][ side (4) ]
        [ third ][ third ][ third ]
768-1279: chart full width, then two per row
< 768:    one column
```
```css
.dash{display:grid;grid-template-columns:minmax(0,1fr);gap:1.5rem}
.panels{display:grid;grid-template-columns:minmax(0,1fr);gap:1.5rem}
.panel{display:grid;grid-template-rows:auto minmax(0,1fr)}
@media (min-width:768px){ .panels{grid-template-columns:repeat(2,minmax(0,1fr))} .p-chart{grid-column:1/-1} }
@media (min-width:1280px){ .panels{grid-template-columns:repeat(12,minmax(0,1fr))}
  .p-chart{grid-column:span 8} .p-side{grid-column:span 4} .p-third{grid-column:span 4} }
```
A panel that loads shows skeleton lines in the same body; an empty panel shows one sentence and what makes data appear.

If something on the page needs action, such as failed jobs or overdue items, say so in the header or next to the lead figure: a count with a link to the panel. Do not leave the panel as the last block with nothing above pointing to it.

## Responsive
Reflow by viewport (page structure), then stack. The lead figures reflow by their own width (`auto-fit`). Long labels truncate inside the panel; the panel never widens the grid. Whether a narrow screen keeps the comparison is a task decision: Grafana stacks eight stat panels one per row, which loses the single-row comparison (entry note); Plausible keeps six figures as 2 by 3. Write the one-column order by priority before the CSS: what needs action comes before what is only informative. Put that order in the HTML.

## Accessibility
- Each panel is a `section` with a heading; the chart has a text alternative or a table.
- Loading panels set `aria-busy` and have a status name.
- Do not use colour alone for status.

## Mistakes
- Fixed panel heights (long content clips) or rows of unequal gap.
- A grid of `1fr` tracks holding a table or long code: use `minmax(0, 1fr)`.
- Every panel at the same size and weight: no lead.
- Skeletons of a different size from the content: the layout jumps. Give a skeleton the same rows and line heights as the loaded block, then measure the top of each region in both states.
- An empty state that replaces the whole page: keep the regions and put the empty message inside each panel.
- A short panel stretched beside a tall one, with a large blank area: pair panels of similar height, or use `align-items: start` for that row.

## Alternatives
`lp-kpi-row` alone for a summary strip. `lp-data-page` for a list of records. `lp-multi-panel` for list and detail.

## Directions
Tokens only: `--gap`, `--pad`, `--radius`, panel border. Quiet: hairline panels, dense, no coloured fills. Fintech: tabular figures, totals ruled, status with a word. Editorial: rules instead of boxes, but dashboards suit it poorly. Expressive: poor fit (the direction says not for data-heavy tools).

## Evidence
- Observed, `grafana-play` (capture opened): a full-width text panel, a row of eight stat panels, three chart panels, inside the shell, one screen at 1440 px. `case-layout-analytics-dashboards` measures it (Verified): no width cap.
- Verified (case study): Plausible caps one column at 1088 px, chart first, KPIs 2 by 3 at 834 and 390 px. `plausible-live-demo` at 390 px (capture opened) shows the 2 by 3 grid above a full-width chart.
- Task decides width policy: watch many panels (fill width), read one site (cap the column). Inferred from the three products, not tested.
- Validation run, 2026-12-18 (one build with this record, one without): neither kept its regions in the empty state, and loading moved regions by 47 to 195 px. The build with this record left failed payments last with no signal above. The lines on action, order, skeletons, empty state and blank panels were added for that reason.
- Example check, Chromium 160: every gap between panels is 24 px; with a different row gap and `align-items: start` the gap and equal-height checks failed.

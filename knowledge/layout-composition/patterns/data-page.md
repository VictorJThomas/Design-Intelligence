---json
{
 "id": "lp-data-page",
 "title": "Data page: header, tools, one scrolling region, pinned footer",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A page for one large set of records. Header and tools stay, the table region scrolls inside a grid row, the pagination stays in view. Loading, loaded and empty states keep the region the same height so nothing jumps.",
 "directions": [],
 "patterns": ["data-table", "filters", "search"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-data-page.html", "tier": "internal"},
  {"label": "layout-flex-sizing and layout-grid-track-sizing (min-height 0 chain, minmax(0,1fr))", "url": "internal:knowledge/layout-composition/grid/grid-track-sizing.md", "tier": "internal"},
  {"label": "layout-adaptive-transformations (table row: scroll for compare tasks; NN/g mobile tables 2017)", "url": "internal:knowledge/layout-composition/responsive/adaptive-transformations.md", "tier": "internal"},
  {"label": "Reference entries github-issues-list, mercury-demo, plausible-live-demo", "url": "internal:references/entries/mercury-demo.json", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 1.4.10 Reflow (updated 2026-10-04): data tables are exempt, their search and pagination are not", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid", "flex", "positioning"],
  "responsive": ["wrap", "scroll"],
  "references": ["github-issues-list", "mercury-demo", "plausible-live-demo"],
  "library": ["data-view", "filter-bar", "table", "skeleton", "empty-state"],
  "example": "knowledge/layout-composition/examples/lp-data-page.html"
 }
}
---
## What
Title, a tools row (search, filters, export), a table region and a footer with count and pagination. The table region is the only scroller. The table itself is `lp-table-overflow`.

## Why it works
The grid gives the region whatever height is left, so the header, tools and pager never scroll away and the user keeps both the filters and the page controls. States share one box, so loading to loaded does not move the page.

## Use when
- One list of many records: transactions, issues, orders.
- The user filters and pages more than they read single rows.

## Avoid when
- Fewer than about a screenful of rows: let the page scroll.
- The rows need rich detail: use list and detail, `lp-multi-panel`.
- On very short viewports (under 600 px high) the pinned layout leaves no room; the example falls back to page scroll.

## Structure
```
+--------------------------------+
| Title        meta              |  auto
| [search....] [filter] [Export] |  auto, wraps
| +----------------------------+ |
| | sticky header row          | |  minmax(0,1fr), scrolls
| | rows ...                   | |
| +----------------------------+ |
| 1-20 of 1,248      [Prev][Next]|  auto, pinned
+--------------------------------+
```
```css
.page{display:grid;grid-template-columns:minmax(0,1fr);
      grid-template-rows:auto auto minmax(0,1fr) auto;gap:1rem;block-size:100dvh}
.tools{display:flex;flex-wrap:wrap;gap:.5rem}
.region{min-block-size:0;overflow:auto}
thead th{position:sticky;inset-block-start:0}
th:first-child,td:first-child{position:sticky;inset-inline-start:0}
@media (max-height:37.5rem){.page{block-size:auto}.region{overflow:visible}}
```
Loading shows the same number of skeleton rows as a page; empty shows one sentence and the way out (clear filters) centred in the region.

## Responsive
Wrap the tools; scroll the table sideways inside the region, first column sticky (compare task, `layout-adaptive-transformations`). Search and pagination are not exempt from reflow, so they wrap at 320 px. If the task is lookup, relocate a row to a detail view instead.

## Accessibility
- The scroll region is focusable and named (`role="region"`, `aria-label`, `tabindex="0"`).
- `aria-busy` on the table while loading; empty state has `role="status"`.
- Sticky header must not hide focused cells (use `scroll-padding-top` for in-region jumps).

## Mistakes
- Missing `min-block-size: 0` on the region: the row grows and the page scrolls instead.
- Different heights per state: the footer jumps. The example check compares all three.
- Pagination inside the scroller.
- Truncating row identity; wrap it and let the cell grow.

## Alternatives
Infinite scroll is wrong for financial records (the fintech direction lists it as an anti-pattern). `lp-card-collection` for items without columns.

## Directions
Tokens only: `--row` height, `--gap`, borders. Quiet: 36px rows, hairlines, no zebra. Fintech: 40px rows, tabular amounts right-aligned with one decimal count, totals ruled. Editorial: comfortable rows, horizontal rules only. Expressive: wrong fit; use a list.

## Evidence
- Observed, `mercury-demo` at 390 px (capture opened): the transactions table keeps its desktop columns and scrolls sideways; only Date and To/From fit, Amount is off screen; filters are a horizontal scroller; the summary strip is cut. Inferred: the sideways scroll is a scroll container, not page overflow (the page showed no overflow; implementation not read).
- Recorded in `github-issues-list` (not reopened): query bar and filter row above the list; at 390 px most filters move behind an overflow control.
- Weak: no capture shows a pinned pager inside a scrolling region. That choice is ours, from practice, no study found.
- Example check, Chromium 160: footer inside the viewport in all three states; region height identical (loaded, loading, empty); with the scroll region's `overflow` removed the page grew to 1254 px at 320 px and the check failed.

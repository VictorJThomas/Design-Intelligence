---json
{
 "id": "lp-table-overflow",
 "title": "Table overflow: scroll inside a focusable region with sticky header and first column",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "For a wide table that people compare across columns: the table scrolls in its own focusable region, never the page. Header row and first column stay sticky, edge shadows show that more exists, numbers are aligned, and long values wrap. When the task is lookup, relocate the row instead.",
 "directions": [],
 "patterns": ["data-table"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-table-overflow.html", "tier": "internal"},
  {"label": "layout-adaptive-transformations (table rows: scroll for compare, relocate for lookup; NN/g Mobile Tables 2017; stacking is inferred, not studied)", "url": "internal:knowledge/layout-composition/responsive/adaptive-transformations.md", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 1.4.10 Reflow (updated 2026-10-04): data tables exempt from two-dimensional scroll; cells, headings and pagination are not", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"},
  {"label": "Chrome Developers, Keyboard focusable scrollers (cited in layout-adaptive-transformations; not reopened here)", "url": "https://developer.chrome.com/blog/keyboard-focusable-scrollers", "tier": "primary"},
  {"label": "Reference entries mercury-demo, github-issues-list, github-pull-diff", "url": "internal:references/entries/mercury-demo.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "collection",
  "models": ["flow", "positioning"],
  "responsive": ["scroll"],
  "references": ["mercury-demo", "github-issues-list", "github-pull-diff"],
  "library": ["table"],
  "example": "knowledge/layout-composition/examples/lp-table-overflow.html"
}
}
---
## What
A real `table` inside a scroll container. The container is the only thing that scrolls sideways; the header row and the identifying first column stay in view.

## Why it works
A table's columns are a relation: cutting them or breaking them into cards loses the comparison. Scrolling inside a region keeps the page free of two-dimensional scroll (WCAG 1.4.10 exempts the table, not the page around it). Sticky headers keep columns named; a sticky first column keeps the row named.

## Use when
- Many columns, a compare or scan task.
- Users can need any column.

## Avoid when
- The task is lookup of one record: relocate each row to a detail view or show it as a card (`layout-adaptive-transformations`; stacking vs scrolling has no study).
- Five or fewer columns: let it reflow.
- You can let users choose columns: do that first and scroll second.

## Structure
```
+---------------------------------+
| Supplier | Invoice | Due | Net  |>   region scrolls, tabindex 0
| (sticky) |  ...                 |    header row sticky
+---------------------------------+
edge shadows appear when more content is hidden
```
```css
.scroll{max-block-size:24rem;overflow:auto;
  background:
    linear-gradient(to right,var(--surface) 30%,transparent) left/2rem 100% no-repeat local,
    linear-gradient(to left,var(--surface) 30%,transparent) right/2rem 100% no-repeat local,
    radial-gradient(farthest-side at 0 50%,var(--shade),transparent) left/.75rem 100% no-repeat scroll,
    radial-gradient(farthest-side at 100% 50%,var(--shade),transparent) right/.75rem 100% no-repeat scroll,
    var(--surface)}
table{inline-size:100%;min-inline-size:max-content;border-collapse:separate;border-spacing:0}
thead th{position:sticky;inset-block-start:0}
th[scope=row],thead th:first-child{position:sticky;inset-inline-start:0;max-inline-size:8rem;overflow-wrap:anywhere}
.num{text-align:end;font-variant-numeric:tabular-nums}
```
Cells have an opaque background, so scrolled content does not show through. The sticky corner cell has the highest `z-index`.

## Responsive
Scroll, by container; no breakpoint. The table keeps its columns at every width and the region scrolls when they do not fit (from 320 to 1024 px in the example, not at 1440). The sticky column must stay under half the region (the check measures it); at 320 px it is 128 px of 286.

## Accessibility
- Region: `role="region"`, an accessible name (`aria-labelledby`), `tabindex="0"`. Chrome focuses scrollers without focusable children by default (Chrome 132, per `layout-responsive-composition`), other browsers do not.
- `caption`, `th scope`, no layout-only tables.
- A visible hint that scrolling exists; shadows alone are not read by assistive tech.
- Sticky cells must not hide the focused cell (`scroll-padding` inside the region).

## Mistakes
- `overflow-x: auto` on a wrapper with `overflow: visible` on the table region: the page scrolls. The check failed at 320 px (region 1065 px).
- Transparent sticky cells.
- A sticky first column wider than half the screen.
- Missing values as empty cells: show a dash.
- Different decimals per row; amounts must align (the check reads the DOM).

## Alternatives
`lp-data-page` for the page around it. Cards per row for lookup. Column chooser. `lp-sticky-region` for sticky rules.

## Directions
Tokens only: row height, borders, header colour, shadow strength. Quiet: hairlines, compact. Fintech: right-aligned tabular amounts, one currency in the header, ruled totals. Editorial: horizontal rules only. Expressive: rarely tables; a list.

## Evidence
- Observed, `mercury-demo` mobile transactions capture (opened, 390 px): desktop columns kept; Date and To/From visible, the Amount column off screen; the summary strip cut at the right edge. That is a cost: the key figure is hidden until scroll. A sticky first column would keep the row named; Mercury's own handling of the first column was not observed.
- Recorded in `github-pull-diff` (not reopened): diff lines wrap inside the cell instead of scrolling at 390 px, so long lines become several rows. A different choice for code.
- NN/g Mobile Tables (2017) recommends legible columns, scroll affordance and sticky headers and first column, as summarised in `layout-adaptive-transformations`; I did not reopen it.
- Example check, Chromium 160: header at the region top after a 80 px scroll; first column at the region left after a 120 px sideways scroll; with sticky columns removed the left-edge check failed; with `overflow: visible` the page overflow check failed.

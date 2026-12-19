---json
{
 "id": "layout-decision-framework",
 "title": "Layout decision framework: which model, who owns it, what happens when content or space changes",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "An ordered text decision tree and a matrix of eighteen real interface cases that choose between block flow, Grid, Flexbox, multicol, positioning and a real table, and state what happens with longer content and on mobile.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "kpi-cards", "data-table", "form", "gallery"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  { "label": "MDN: Relationship of grid layout with other layout methods, modified 7 Apr 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods", "tier": "primary" },
  { "label": "MDN: Table accessibility, modified 17 Nov 2025, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Table_accessibility", "tier": "primary" },
  { "label": "Chromium 160.0.8195.19 measurements for this file (Playwright, 2026-12-18)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

Choose the layout model from the job, in a fixed order, and stop at the first model that does the job. Block flow is the default. Reach for Grid when the container defines structure, Flexbox when content defines size along one axis, and a real table when columns are sized by the widest cell of every row. The matrix below applies the order to common interface parts.

## Concepts

Answer in order. Stop at the first "yes".

1. **Is it tabular data** (records compared by column, header cells)? Use `<table>`. It sizes each column by the widest cell in all rows and exposes header associations to assistive technology (MDN). Mobile: `lp-table-overflow`.
2. **Is it running text or a vertical stack of blocks?** Use block flow. If you need spacing without margins, use a flex column with `gap`, or a grid with `minmax(0, 1fr)`; a default grid column grows past its container with long strings.
3. **Is it a long list read down then across, with no row alignment?** Use multicol. Items split across columns unless `break-inside: avoid`.
4. **Does it leave the flow** (badge, popover, pinned label)? Use positioning. To layer two in-flow siblings, put both in one grid cell: the container takes the taller one.
5. **Must items align in rows and columns, or must the container fix the structure** (shell, form, card collection)? Use Grid. If a column must fit its widest cell across rows, use one grid for all rows, or subgrid. Never one grid per row.
6. **Is it one axis, with content setting sizes and the parent sharing what is left** (bar, toolbar, chips, media object)? Use Flexbox. Wrap only if ragged rows are acceptable.
7. **Do both work?** The one that sets sizes decides: child content sets them, Flex; the container sets them, Grid (`layout-grid-vs-flex`).

Then ask five questions of the chosen model.

- **Who owns it?** The parent owns width, column count, gaps and alignment of siblings; the child owns its internals (`layout-ownership`).
- **Longer content?** Test one 200-character title and one 62-character unbroken string. Flex needs `min-width: 0`; Grid needs `minmax(0, 1fr)` (`layout-flex-sizing`, `layout-grid-track-sizing`).
- **Mobile?** Name the task at that size, keep required blocks visible, pick the cheapest transformation (`layout-adaptive-transformations`). Component-level changes use a container query (`layout-container-queries`).
- **Nested without need?** Remove the wrapper's `display`. If nothing moves, delete it (`layout-anti-patterns`).
- **Maintainable?** Can a new author change the column count in one place, with a token, without touching children?

## Evidence

Measured in Chromium 160.0.8195.19 (Playwright, 2026-12-18), 300px container, 62-character word: block 300px, flex column 300px, grid with an implicit or `1fr` column 496px, `minmax(0,1fr)` 300px. Column 3 of three rows with different content: table x=441, 441, 441; one grid per row 199, 255, 315; flex per row 199, 255, 315; one grid with `auto` tracks 469 for all. Block margins 24 and 24 collapsed to a 64px stack; the same in a flex column gave 88px. MDN's grid page frames Flex as content-out and Grid as layout-in, and says that disabling flexibility to align across rows suggests Grid. The matrix is practice, no study found.

## Examples

| Case | Model | Deciding reason | Longer content | Mobile | Pattern |
|---|---|---|---|---|---|
| Navigation bar | Flex row | Content sets widths; one axis | Truncate labels, `min-width:0`; overflow to a menu | Collapse to drawer if over four links | `lp-nav-bar` |
| Toolbar | Flex, `margin-inline-start:auto` for the second group | Groups separate by pushing | Wrap, then overflow menu | Wrap; keep targets 24px | `lp-toolbar` |
| Card collection | Grid `auto-fit minmax(min(100%,16rem),1fr)` | Equal columns across rows | Title clamps; subgrid keeps footers level | Reflows to one column | `lp-card-collection` |
| Card internals | Grid with subgrid if peers must align; else flex column | Parts share rows across siblings | Body grows, footer stays level | Same | `lp-card-anatomy` |
| KPI row | Grid `auto-fit` | Equal tiles; few items stretch to fill | Number scales, label wraps | Lead metric first, rest stack | `lp-kpi-row` |
| Dashboard | Grid with areas | Container fixes panel structure | Panels scroll inside | Stack in priority order | `lp-dashboard` |
| Form fields | Grid, label column plus control | Labels and controls align by column | Help text wraps | Stack, label above | `lp-form-grouped` |
| Form control row (input plus button) | Flex, input `flex:1; min-width:0` | One axis; input takes the rest | Input shrinks; button `flex:none` | Wrap or stack | `lp-form-control-row` |
| Data table | `<table>` | Widest-cell columns, headers | Truncate cells, scroll container | Scroll with sticky header, or rows to detail | `lp-table-overflow` |
| Sidebar plus content | Grid `fixed minmax(0,1fr)` | Exact sidebar width | Main scrolls tables inside | Stack or drawer | `lp-content-sidebar` |
| Split screen | Grid, two `minmax(0,1fr)` | Halves equal by structure | Unequal halves: top-align | Stack, task order | `lp-split-screen` |
| Gallery | Grid `auto-fill` | Constant tile size at any count | Fixed aspect ratio | Fewer columns | `lp-image-gallery` |
| Tag list | Flex wrap | Content widths, ragged OK | Wraps; long tag truncates | Wraps | none; see `lp-metadata-row` |
| Metadata row | Flex wrap, `gap` | Inline facts, one axis | Wrap | Wraps | `lp-metadata-row` |
| Dialog body | Block flow, flex column for footer pin | Stack of blocks; scroll body | Body scrolls, header and footer stay | Full height sheet | `lp-dialog-body` |
| Page header | Flex, title `min-width:0`, actions pushed | Title left, actions right | Title wraps or clamps | Actions drop under title | `lp-page-header` |
| Overlap | Grid, items in one cell | Container sizes to the taller | Caption stays at the cell edge | Remove overlap | `lp-overlap-layer` |
| Article | Block flow, column capped in `ch` | Text flows | Measure stays fixed | One column | `lp-editorial` |

## Mistakes

- Starting from "Grid or Flex?" before asking if block flow or a table is enough.
- One grid per table row, which looks aligned until content differs.
- A Grid stack with a default column in front of long strings (496px against 300px).
- Choosing by habit: Flex everywhere or Grid everywhere.
- Using a table for page layout. MDN's table page covers tables for data only.

## Apply

1. Did you pass steps 1 to 4 before choosing Grid or Flex? Yes or no.
2. If columns must align across rows, is it one grid, a subgrid or a table? Yes or no.
3. If Flex wraps, is a ragged last row acceptable here? Yes or no.
4. Was a 200-character title and a 62-character string tested in each flexible region? Yes or no.
5. Is each layout container deleted if removing its `display` changes nothing? Yes or no.
6. Is the narrow arrangement defined, with the required blocks visible? Yes or no.

## Limits

Chromium only. The matrix gives defaults, not laws: a product with its own constraints may choose otherwise, with a recorded reason. Multicol has no primary source here; its behaviour rests on one measurement (items split across columns by default, kept whole with `break-inside: avoid`).

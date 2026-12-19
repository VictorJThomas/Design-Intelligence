---json
{
 "id": "layout-grid-vs-flex",
 "title": "Grid or Flexbox: beyond one dimension versus two",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Choose between Grid and Flexbox by who sets the sizes (container or content), whether alignment must hold across rows, and what the last row does. Covers where common advice fails (Grid for stacks, Flex for wrapping sets) and how hybrids work.",
 "directions": [],
 "patterns": ["gallery", "kpi-cards", "form"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  { "label": "MDN: Relationship of grid layout with other layout methods, modified 7 Apr 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods", "tier": "primary" },
  { "label": "MDN: Basic concepts of flexbox, modified 27 Aug 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox", "tier": "primary" },
  { "label": "Chromium 160.0.8195.19 measurements for this file (Playwright, 2026-12-18)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

"Grid is two-dimensional, Flex is one-dimensional" is true and not enough. The decision is who sets the sizes. In Grid the container defines tracks and items are placed into them (layout-in). In Flex the items' content and flex factors set sizes and the container shares what is left (content-out). Pick the model whose sizing owner matches yours. Both fail in predictable places: Grid in front of long unbroken content, Flex when asked for column alignment across lines.

## Concepts

**Who sets sizes.** Grid: `repeat(3, minmax(0,1fr))` fixes three equal columns whatever the content. Flex: `flex: auto` follows content and divides the rest (`layout-flex-sizing`: 98, 384, 118 against 200 each for `flex:1`). MDN describes the same split and says that if you disable flexibility to keep items aligned across rows, Grid is probably better.

**Alignment across rows.** Flex lines are independent: each distributes its own space (`layout-flex-advanced`). Grid tracks span all rows. This holds only for one grid. Measured, column 3 of three rows with different content: one grid per row x=199, 255, 315; flex per row the same; one grid with `auto` tracks 469, 469, 469.

**Last row.** Flex wrap with `flex-grow` stretches the last row (245px items under 160px ones). Flex wrap with `flex-grow:0` leaves it ragged and left-aligned, columns still mismatched if widths differ. Grid keeps column width and leaves the cells empty (`layout-grid-track-sizing`). Choose by what the last row should look like: Grid for equal tiles, Flex for chips.

**Intrinsic sizing.** Flex measures content first, so labels, buttons and chips take what they need. Grid `auto` tracks do too, but all items in a track share one width. A Grid with `minmax(8rem,1fr)` gave six tags of different lengths 146px each; flex wrap gave 34 to 194px. Equal width is a Grid result; content width is a Flex result.

**Wrapping.** Flex wraps when the line is full, per line. Grid `auto-fit` or `auto-fill` changes the track count for the container, so rows stay aligned (`layout-grid-track-sizing`). Flex wrap is the ragged option.

**When both work, how to choose.** (1) Tiles that must look equal: Grid. (2) Items that vary by content and may wrap raggedly: Flex. (3) Spacing only, one axis, any count: Flex or block. (4) A parent that fixes the number of columns: Grid. (5) A child that grows to fill: Flex.

**Where common advice is wrong.**
- **Grid for a one-dimensional stack.** A grid column of default size became 496px against a 300px container with a 62-character word. Block flow and flex column stayed 300px. Use block flow or `minmax(0,1fr)`.
- **Flex for a wrapping set of cards.** The rows will not align and the last row stretches. Use Grid `auto-fit`.
- **Grid for chips.** Equal cells waste space and cut long labels. Use Flex wrap.
- **Flex row of equal columns.** `flex:1` is not equal under a long word (`[496, 9, 8]`). Use `flex: 1 1 0; min-width: 0` or Grid.

**Hybrids.** Grid outside, Flex inside is the common good one: a grid of cards, each card a flex column. Subgrid is the Grid-in-Grid answer when inner parts must align across siblings. At every boundary where Flex meets Grid, zero the minimum (`layout-flex-advanced`).

## Evidence

MDN grid and flexbox pages, read 2026-12-18. Numbers come from the mechanics files cited and from this file's own Chromium 160.0.8195.19 runs: implicit grid column of 496px, column alignment (199/255/315 against 469), tags (flex widths 34, 105, 51, 131, 48, 194; grid 146 each, both three rows). One engine only.

## Examples

Page header: Flex, title `flex:1; min-width:0`, actions `flex:none` (`lp-page-header`). Card collection: Grid with a flex column per card (`lp-card-collection`). Form: Grid with a label column and a control column (`lp-form-grouped`). Tag set: Flex wrap with `gap` (`lp-metadata-row`).

## Mistakes

- Using `display:grid` on a wrapper with one column and no purpose.
- Percent widths on flex children to fake columns.
- One grid per row of a data list.
- `flex-wrap` plus `flex-grow` for equal cards.
- Fixed row heights in either model.

## Apply

1. Does the container fix the sizes (Grid) or the content (Flex)? Name which.
2. If items in different rows must line up, is it a single Grid or a subgrid?
3. Is the last row's look chosen on purpose?
4. Does a grid stack use `minmax(0,1fr)` or block flow?
5. Do Flex rows of equal columns use `flex: 1 1 0; min-width: 0`?
6. At each Flex-Grid boundary is the minimum zeroed?

## Limits

Chromium only. Grid `auto-fit` stretches few items and still leaves a half-empty last row; see `layout-grid-track-sizing`. Choosing by "who sets sizes" is practice, no study found.

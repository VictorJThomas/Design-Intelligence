---json
{
 "id": "layout-flex-advanced",
 "title": "Advanced flexbox: wrap, auto margins, order, nesting, sticky, flexible sidebars, flex and grid together",
 "kind": "layout",
 "horizon": "observed",
 "summary": "How wrapping lines are laid out independently, auto margins for pushing, abspos children, sticky inside flex, the flex-basis plus grow 999 sidebar technique and its limits, responsive direction changes, and which minimum applies when flex and grid nest.",
 "directions": [],
 "patterns": [],
 "stance": "adopt-selectively",
 "confidence": "high",
 "sources": [
  { "label": "CSS Flexbox 1, CRD 14 Oct 2025, 6 flex lines", "url": "https://www.w3.org/TR/css-flexbox-1/#flex-lines", "tier": "primary" },
  { "label": "CSS Flexbox 1, 8.1 aligning with auto margins", "url": "https://www.w3.org/TR/css-flexbox-1/#auto-margins", "tier": "primary" },
  { "label": "CSS Flexbox 1, 4.1 absolutely-positioned flex children", "url": "https://www.w3.org/TR/css-flexbox-1/#abspos-items", "tier": "primary" },
  { "label": "CSS Flexbox 1, 5.4 reordering and accessibility", "url": "https://www.w3.org/TR/css-flexbox-1/#order-accessibility", "tier": "primary" },
  { "label": "CSS Flexbox 1, 4.5 automatic minimum size", "url": "https://www.w3.org/TR/css-flexbox-1/#min-size-auto", "tier": "primary" },
  { "label": "CSS Positioned Layout 3, 7 Oct 2025, sticky positioning", "url": "https://www.w3.org/TR/css-position-3/#sticky-pos", "tier": "primary" },
  { "label": "CSS Sizing 3, automatic minimum size", "url": "https://www.w3.org/TR/css-sizing-3/#automatic-minimum-size", "tier": "primary" },
  { "label": "CSS Box Alignment 3, gaps in flex containers", "url": "https://www.w3.org/TR/css-align-3/#gap-flex", "tier": "primary" },
  { "label": "MDN: position (sticky), modified 26 Jul 2026", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/position", "tier": "primary" },
  { "label": "MDN: Box alignment in flexbox (auto margins), modified 20 Nov 2025", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_alignment/Box_alignment_in_flexbox", "tier": "primary" },
  { "label": "web.dev Learn CSS: Flexbox (each wrapped line acts as its own flex container)", "url": "https://web.dev/learn/css/flexbox", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

Flexbox is best for one-dimensional groups whose parts size to their content. It gets fragile when you ask it for alignment across rows (wrap) or for two-dimensional structure. Know where it stops and hand the structure to Grid (`layout-grid-vs-flex`).

## Concepts

**Wrap: every line is independent.** Each flex line distributes its own free space. Items do not align in columns across lines, and with `flex-grow` the last row stretches. Measured, 500px container, gap 10px, five items `flex: 1 1 150px`: row 1 widths 160, 160, 160 at x 0, 170, 340; row 2 widths 245, 245 at x 0, 255. With `flex: 0 1 150px` and four items, row 2 had one 150px item. Visual effect: a card collection looks ragged. Use `flex-grow:0` for stable widths with leftover space, or Grid with `auto-fill` for aligned columns (`layout-grid-track-sizing`, `lp-card-collection`). Use wrap for chips, tags and button groups where ragged rows are acceptable.

**Auto margins push.** An `auto` margin takes all positive free space before `justify-content`, so alignment properties then do nothing in that dimension. `margin-inline-start: auto` on one item separates a left group from a right group; measured with three 50px items in 300px, `a` at 0, `b` (auto) at 200, `c` at 250. Auto margins count as zero when sizing, and an overflowing item ignores them and overflows at the end (measured: 300px item with auto margin in 200px container stayed at left 0). A vertical `margin-block-start: auto` pins a footer to the bottom of a column. See `lp-toolbar`, `lp-action-group`.

**Absolutely positioned children** do not take part in flex layout. Their static position uses the container's content edges on the cross axis and where the child would sit as the sole item on the main axis, so `justify-content: center; align-items:center` centres an abspos child with no inset set (measured: 40x20 child centred in 300x100 at 130, 40). Visual effect: badges and overlays can be centred without transforms, but they no longer influence container size.

**Order.** Reordering is visual only; focus and reading order follow the source (see `layout-flex-fundamentals`). Use it for small swaps (an image above text on mobile), not to restructure a page.

**Nested containers.** A flex item can itself be a flex container. Each level has its own axis and its own automatic minimum, so one missing `min-width: 0` anywhere in the chain breaks truncation (`layout-flex-sizing`). Keep nesting to the groups the user sees as groups. If two nested levels exist only to align across rows, you need Grid or subgrid.

**Sticky inside flex.** The default `align-items: stretch` makes a sidebar as tall as the row, leaving sticky no travel. Measured with a 2000px main column and `position: sticky; top:0` on the aside: stretched, the aside scrolled away (top -500 at scroll 500, height 2000); with `align-self: flex-start` it stayed at top 0 (height 18). An ancestor with `overflow: hidden` becomes the sticky scroll container and sticky stops working (top -500); `overflow: clip` does not (top 0). MDN says sticky sticks to the nearest ancestor with a scrolling mechanism (`hidden`, `scroll`, `auto`) and stops at its containing block. See `lp-sticky-region`.

**Flexible sidebar technique.** Practice, no primary source opened: sidebar `flex-basis: 240px; flex-grow: 1`, main `flex-basis: 0; flex-grow: 999; min-width: 50%`, container `flex-wrap: wrap` with `gap`. Grow 999 gives the main nearly all free space; wrapping happens when the main's minimum no longer fits. Measured with gap 20px: container 900px gave 241/639 side by side; 700px gave 240/440; 521px gave 240/261; 519px stacked (519 each). The break is at about 0.5 x width + 240 + 20 = width, so it depends on the container, not the viewport. Limits: the break point changes with the sidebar basis, gap and the percent; the stacked sidebar grows to full width; the main can be as narrow as 50% of the container just before the break; the sidebar width is not exact while side by side. Where an exact sidebar width or a defined breakpoint matters, use Grid `240px minmax(0, 1fr)` with a container query (`layout-container-queries`).

**Responsive direction.** Switching `flex-direction` from column to row changes both axes: `justify-content` and `align-items` swap roles, `flex: 1` now shares width instead of height, and a column's `min-height: 0` becomes `min-width: 0`. Recheck alignment, `flex-basis` and the minimums after any switch. Prefer container queries over viewport queries when the component is reused (`layout-responsive-composition`).

**Flex and grid together.** A grid item that is a flex container gets the grid item's automatic minimum, and a flex item that is a grid container gets the flex item's. Measured with a 300px container and a 62-character nowrap string: grid column `1fr` with a flex container item, 768px (track blown); `minmax(0, 1fr)`, 300px; `1fr` with `min-width:0` on the item, 300px; `overflow:hidden` on the item, 300px. Grid inside a flex item: 768px without `min-width:0` on the flex item, 300px with it. Rule: the track (`minmax(0, 1fr)`) or the item (`min-width: 0`) must be zeroed at the boundary where flex meets grid.

## Evidence

css-flexbox-1 sections linked above; css-sizing-3 for the automatic minimum shared with grid. All numbers: Chromium 160.0.8195.19 via Playwright, 2026-12-18, isolated pages. Firefox and WebKit not run. The sidebar technique has no standard behind it, only observed behaviour.

## Examples

A page header with title left, actions right: one flex row, `margin-inline-start: auto` on the action group. A sidebar layout with fixed width: Grid. Tag cloud: `wrap` with `gap`. See `lp-page-header`, `lp-content-sidebar`.

## Mistakes

- Using `wrap` plus `flex-grow` for card grids and accepting the stretched last row.
- Sticky aside left at `align-items: stretch`, or inside `overflow: hidden`.
- Sidebar with `flex-basis` and 999 where a fixed width is specified.
- Nested flex containers without `min-width: 0` at every level.
- Putting a nowrap flex row in a `1fr` track.
- Changing direction at a breakpoint without rechecking alignment.

## Apply

1. If items must align in columns across rows, use Grid.
2. Use `margin-inline-start: auto` to separate groups; do not combine it with `space-between`.
3. Put `align-self: flex-start` on a sticky item and use `overflow: clip` rather than `hidden` on ancestors.
4. Use the 999 technique only when the stack point may follow the container and the width of the sidebar can vary; otherwise use Grid.
5. At every flex-in-grid or grid-in-flex boundary, set `minmax(0, 1fr)` or `min-width: 0`.
6. After switching direction, test alignment and truncation at both states.
7. Keep `order` for visual swaps only.

## Limits

Chromium only. Subgrid, masonry and container-query behaviour belong to other files. The reading order and accessibility of `order` was verified for tab order only, not for screen readers.

---json
{
 "id": "layout-flex-fundamentals",
 "title": "Flexbox fundamentals: axes, alignment, gap and what each does to a composition",
 "kind": "layout",
 "horizon": "observed",
 "summary": "How the main and cross axes follow direction and writing mode, what justify-content, align-items, align-self and align-content do (and that align-content is ignored in single-line containers), gap, baseline and safe alignment, with measured results.",
 "directions": [],
 "patterns": [],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  { "label": "CSS Flexible Box Layout 1, CRD 14 Oct 2025, section 6 flex lines (align-content has no effect on single-line)", "url": "https://www.w3.org/TR/css-flexbox-1/#flex-lines", "tier": "primary" },
  { "label": "CSS Flexbox 1, 8.4 packing flex lines (align-content)", "url": "https://www.w3.org/TR/css-flexbox-1/#align-content-property", "tier": "primary" },
  { "label": "CSS Flexbox 1, 8.5 flex container baselines", "url": "https://www.w3.org/TR/css-flexbox-1/#flex-baselines", "tier": "primary" },
  { "label": "CSS Flexbox 1, 5.4 reordering and accessibility (order)", "url": "https://www.w3.org/TR/css-flexbox-1/#order-accessibility", "tier": "primary" },
  { "label": "CSS Box Alignment 3, 8 Oct 2026, 4.4 overflow alignment (safe and unsafe)", "url": "https://www.w3.org/TR/css-align-3/#overflow-values", "tier": "primary" },
  { "label": "CSS Box Alignment 3, gaps in flex containers", "url": "https://www.w3.org/TR/css-align-3/#gap-flex", "tier": "primary" },
  { "label": "MDN: gap, Baseline widely available since October 2017, page modified 17 Nov 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/gap", "tier": "primary" },
  { "label": "MDN: Box alignment in flexbox, modified 20 Nov 2025", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_alignment/Box_alignment_in_flexbox", "tier": "primary" },
  { "label": "web.dev Learn CSS: Flexbox (no date shown)", "url": "https://web.dev/learn/css/flexbox", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

Flexbox lays out one dimension at a time. Choose it when the content decides the size along one axis and the parent only distributes what is left, and learn which axis each property acts on. Most flex bugs are an axis mix-up, or an alignment property applied where there is no free space.

## Concepts

**Two axes.** `flex-direction` sets the main axis (row or column). The cross axis is the other one. Row runs along the inline direction of the writing mode, so it starts at the right in `dir=rtl`. Measured in Chromium 160: in `dir=rtl` the first of two 50px items sat at x=250 in a 300px row, and in `writing-mode: vertical-rl` a row ran top to bottom. Visual effect: write alignment with `start`/`end`/`flex-start`, not `left`/`right`, and the composition mirrors correctly. Size with `inline-size` and `block-size` when the writing mode can change.

**Main axis: `justify-content`** distributes leftover space between items as a group. It has no effect without free space, so a toolbar that looks right at 1200px and cramped at 400px is not a `justify-content` problem. There is no `justify-self`; to split a group use auto margins (see `layout-flex-advanced`).

**Cross axis: `align-items`, `align-self`.** The default is `stretch`: items without a definite cross size fill the line. Measured: in a 200px-high row an item with no height became 200px, an item with `height:50px` stayed 50px. Visual effect: stretched siblings give equal-height cards and aligned edges for free. Use `flex-start` when equal height is wrong, for example a sticky sidebar (`layout-flex-advanced`) or an icon next to multi-line text. `align-self` overrides one item.

**`align-content`** distributes whole lines. In a single-line container (`flex-wrap: nowrap`) the line is the container's cross size and `align-content` has no effect (spec; measured: `align-content:center` left a 50px item at top 0 in a 300px container, while the same property with `flex-wrap: wrap` moved it to 250 with `flex-end`). A `wrap` container with one line counts as multi-line, so `align-content` applies and defaults to `stretch`. Visual effect: it controls the space between wrapped rows, so it only matters when rows exist and the container is taller than its content.

**`gap`** sets the space between items, not at the container edge, and does not collapse. Prefer it to item margins: no first/last-child exceptions, and spacing stays correct when `wrap` or `order` changes the arrangement. MDN lists `gap` as Baseline widely available (read 2026-12-18); the October 2017 date it prints is for the property as a whole, and it gives no separate date for flex containers, so check support there if old browsers matter. Spacing is parent-owned (see `layout-ownership`).

**Baseline alignment.** `align-items: baseline` aligns the first text baselines. Measured: a 12px and a 40px text span with `baseline` ended at the same baseline (28-43 against 0-50 boxes); with `center` the boxes were centred and the baselines differed. Use it for a label next to a large number or a button next to text of another size.

**Safe alignment.** `center` is unsafe by default: an item larger than the container overflows both sides, and the start side may be unreachable by scrolling. Measured: a 400px item centred in a 200px container placed at left 100 started at left 0 (100px outside the container); `justify-content: safe center` kept left 100 and overflowed only at the end. `margin: auto` on the item behaves as safe (left 100). Use `safe center` for content of unknown width, such as chips, menus and user-named labels.

**`order`** changes visual order only. Focus, speech and tab order follow the source (measured: with `order` swapping two buttons, the first Tab went to the visually second one). The spec says authors must use `order` only for visual reordering, never logical. Keep source order meaningful.

## Evidence

Normative statements come from css-flexbox-1 and css-align-3. Numbers were measured in Chromium 160.0.8195.19 through Playwright on 2026-12-18 with small isolated pages (Arial 16px, `box-sizing:border-box`). Firefox and WebKit were not run.

## Examples

Equal-height cards in a row: default `stretch`. Label and big figure on one line: `align-items: baseline`. Chip row of unknown content: `justify-content: safe center`. Concrete assemblies live in `lp-toolbar`, `lp-media-object` and `lp-action-group`.

## Mistakes

- Setting `align-content` on a single-line container and expecting movement.
- Using `justify-content: space-between` to separate groups that should be pushed by content; it fails with one item.
- Centring with `center` where content can exceed the container.
- Using `order` to fix a source-order problem for keyboard users.
- Hard-coding `left`/`right` alignment in components that must mirror.

## Apply

1. Name the main axis before writing alignment; confirm which of `justify-*` and `align-*` acts on it.
2. Use `gap` for spacing between items; no item margins for spacing.
3. Leave `align-items: stretch` unless an item must keep its own height; if you override it, say why in a comment.
4. Use `safe center` where content length is not controlled.
5. Use `align-items: baseline` when text sizes differ in a row.
6. Do not set `align-content` unless `flex-wrap` can produce more than one line.
7. Keep DOM order equal to reading and focus order; `order` only for visual changes.
8. Use logical keywords and properties (`start`, `inline-size`).

## Limits

Single-engine measurements. Baseline alignment depends on fonts; synthesized baselines for items without text follow the spec's rules and were not tested. Grid alignment differs; see `layout-grid-fundamentals`.

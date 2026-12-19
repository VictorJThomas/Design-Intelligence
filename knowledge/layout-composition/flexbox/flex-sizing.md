---json
{
 "id": "layout-flex-sizing",
 "title": "Flex sizing: grow, shrink, basis, automatic minimum size and truncation",
 "kind": "layout",
 "horizon": "observed",
 "summary": "What flex: 1, auto, none and 1 1 0 expand to, why items do not become equal, weighted shrink, the automatic minimum size and the min-width: 0 chain, truncation, long strings, images and scrollable children, with measured results.",
 "directions": [],
 "patterns": [],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  { "label": "CSS Flexbox 1, CRD 14 Oct 2025, 7.1.1 basic values of flex", "url": "https://www.w3.org/TR/css-flexbox-1/#flex-common", "tier": "primary" },
  { "label": "CSS Flexbox 1, 7.2.3 flex-basis (percentages against indefinite size resolve to content)", "url": "https://www.w3.org/TR/css-flexbox-1/#flex-basis-property", "tier": "primary" },
  { "label": "CSS Flexbox 1, 9.7 resolving flexible lengths", "url": "https://www.w3.org/TR/css-flexbox-1/#resolve-flexible-lengths", "tier": "primary" },
  { "label": "CSS Flexbox 1, 4.5 automatic minimum size of flex items", "url": "https://www.w3.org/TR/css-flexbox-1/#min-size-auto", "tier": "primary" },
  { "label": "CSS Flexbox 1, note on explicit minimums for major content areas", "url": "https://www.w3.org/TR/css-flexbox-1/#min-size-opt", "tier": "primary" },
  { "label": "CSS Sizing 3, 4 Sep 2026, min-content", "url": "https://www.w3.org/TR/css-sizing-3/#min-content", "tier": "primary" },
  { "label": "CSS Overflow 3, 7 Oct 2025, text-overflow", "url": "https://www.w3.org/TR/css-overflow-3/#text-overflow", "tier": "primary" },
  { "label": "CSS Overflow 3, scroll containers", "url": "https://www.w3.org/TR/css-overflow-3/#scroll-container", "tier": "primary" },
  { "label": "CSS Overflow 4 (draft, 21 Mar 2023), line-clamp", "url": "https://www.w3.org/TR/css-overflow-4/#line-clamp", "tier": "primary" },
  { "label": "MDN: Controlling ratios of flex items, modified 7 Nov 2025", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Controlling_ratios_of_flex_items_along_the_main_axis", "tier": "primary" },
  { "label": "MDN: overflow-wrap, Baseline widely available since October 2018, modified 21 Jul 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap", "tier": "primary" },
  { "label": "MDN: line-clamp, limited availability (not Baseline), modified 14 Sep 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/line-clamp", "tier": "primary" },
  { "label": "web.dev Learn CSS: Flexbox (no date shown)", "url": "https://web.dev/learn/css/flexbox", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

A flex item's final size is its base size plus or minus a share of free space, never below its automatic minimum. Most surprises (unequal columns, overflow, missing ellipsis, an image that blows out a row) come from the base size or the automatic minimum, not from grow and shrink.

## Concepts

**Shorthands.** Computed in Chromium 160: `flex:1` is `1 1 0%`; `flex:auto` is `1 1 auto`; `flex:none` is `0 0 auto`; `flex:2` is `2 1 0%`; `flex:1 1 0` is `1 1 0px`. Initial is `0 1 auto`.
- `flex: 1` ignores content size and shares space by factor. Three items with different text, 600px wide: `[200, 200, 200]`.
- `flex: auto` starts from content size and shares only the leftover: `[98, 384, 118]` for the same items. Visual effect: columns follow content; use for nav tabs, not for a grid-like row.
- `flex: none` is fixed at its basis, can overflow. Use for icons, avatars, buttons that must not squeeze.

**`0%` against `0px`.** A percentage basis against an indefinite container size resolves to `content` (spec). Measured: in a column container with `min-height:300px` and no height, two items with `flex:1` ended at 130px and 170px (content 20 and 60 plus half the remainder each), but with `flex:1 1 0px` at 150px and 150px. With a definite height, or in rows, there was no difference in these tests. Visual effect: use `flex: 1 1 0px` in a column whose height is not set when equal parts are wanted.

**Shrink is weighted by base size.** Shrink factor times base size decides the share of the overflow removed. Measured: 400px and 100px items in a 300px row became 240px and 60px (200px overflow removed 160 and 40). Large items lose more pixels, proportions are kept. Visual effect: a wide field and a small button both shrink; give the button `flex: none`.

**Why items are not equal.** Grow shares free space after base sizes, padding and borders are counted, so `flex: auto` or any content basis gives unequal results; `content-box` padding adds to a `0` basis (measured 233, 233, 133px with 100px padding on two items). Then the automatic minimum can override equal shares: a 62-character unbroken word in the first of three `flex:1` items in a 300px row gave `[496, 9, 8]`; the item refused to go below its min-content. For equal columns: `flex: 1 1 0` plus `min-width: 0`, or use grid with `minmax(0, 1fr)` (`layout-grid-track-sizing`).

**Automatic minimum size.** `min-width: auto` on a flex item in the main axis is its content-based minimum: the smaller of content size and any specified size for replaced elements, else the larger of the content size suggestion and transferred size, capped by a specified size. A scroll container (overflow other than visible/clip) has automatic minimum zero. The spec itself advises an explicit minimum such as `min-width: 12em` for a major content area, so one wide table or image does not stretch it.

**The `min-width: 0` chain.** Setting `min-width:0` on the truncating child is not enough if an ancestor flex item has the automatic minimum. Measured with 400px outer rows holding a nowrap title:
- item, then inner flex row with the ellipsis child, no `min-width:0` on the item: 790px, ellipsis never shown.
- the same with `min-width:0` on the item: 400px.
- item containing a plain block with `overflow:hidden` and ellipsis: 768px. `overflow` on a descendant does not zero the ancestor's minimum.
Rule: every flex or grid item between the scroll or clip boundary and the text needs `min-width: 0` (or `overflow` other than visible), same for `min-height: 0` in a column. Ellipsis requires `overflow:hidden`, `white-space:nowrap`, `text-overflow:ellipsis` on the text element.

**Multi-line clamp.** `line-clamp` is limited availability at MDN (read 2026-12-18); the working form is `display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden`. Measured: in a row with a button, the clamped paragraph became 40px high (two lines) and the item 277px wide; without `min-width:0` and with `nowrap` or an 80-character unbroken string it grew to 768px or 640px.

**Long unbroken strings.** `overflow-wrap: break-word` breaks at render time but does not count in min-content, so the item keeps its automatic minimum (measured `[496, 9, 8]`, same as no fix). `overflow-wrap: anywhere` counts in min-content, so the item can shrink (`[100, 100, 100]` and the word wraps). `min-width: 0` alone gave 100px items but the word overflowed visually without wrapping. Use `anywhere` for user content (emails, URLs, IDs) in flexible rows.

**Images and replaced elements.** A replaced item uses the smaller of content and transferred sizes. Measured in a 300px row: an `<img>` item with natural width 1000px and `flex:1` stayed 1000x500; a wrapper item with a bare image was 1000px wide; a wrapper with `max-width:100%; height:auto` image was 300px. Give images `max-inline-size:100%` and `block-size:auto`, or set `min-width:0` on the wrapper; set `aspect-ratio` to avoid layout shift.

**Scrollable children.** An item with `overflow:auto` is itself a scroll container with minimum zero, so `flex:1; overflow:auto` in a fixed-height column scrolls (measured 260px of 300px, header 40px). A wrapper item that contains the scroller needs `min-height:0`: without it the wrapper grew to 1000px; with it, 260px. Without any scroller the content overflowed the container at 1000px.

## Evidence

Normative text: css-flexbox-1 4.5, 7.1.1, 9.7; css-sizing-3. Measurements: Chromium 160.0.8195.19 via Playwright, 2026-12-18, isolated pages. The `0%` versus `0px` difference was observed only in the column case. Firefox and WebKit not run.

## Examples

Table-like row of equal stat tiles: `flex: 1 1 0; min-width: 0`. Title with trailing actions: title `flex:1; min-width:0` with ellipsis, actions `flex:none`. See `lp-media-object`, `lp-metadata-row`, `lp-toolbar`.

## Mistakes

- `flex: 1` on rows of unequal content and expecting content-sized columns (use `auto`).
- Ellipsis on the text but no `min-width:0` on an ancestor flex item.
- `overflow-wrap: break-word` in a flexible item and expecting it to shrink; use `anywhere`.
- Unconstrained images as flex items.
- Scroll region inside a flex column without `min-height: 0` on the wrapper.
- Fixing overflow with `overflow:hidden` on the page, hiding the cause.

## Apply

1. Choose per row: equal parts `flex: 1 1 0`, content-led `flex: auto`, fixed `flex: none`.
2. Add `min-width: 0` (`min-height: 0` in columns) to each flex item on the path to truncating or scrolling content.
3. Give truncating text all three ellipsis declarations and test one title that is 200 characters.
4. Add `overflow-wrap: anywhere` to text from users in flexible items.
5. Give every image in a flex item `max-inline-size: 100%`.
6. Give icons, avatars and buttons `flex: none`.
7. Test a 62-character unbroken string in every row that must stay equal.

## Limits

Chromium only. Percent bases and intrinsic sizing of inline-flex containers were tested lightly. `line-clamp` standard syntax is not widely available; verify the prefixed form in the target browsers.

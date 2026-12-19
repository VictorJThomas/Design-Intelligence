---json
{
 "id": "layout-anti-patterns",
 "title": "Layout anti-patterns: symptom, detection, cause, fix",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Twelve layout failures that recur with Grid and Flexbox, each with the symptom a reviewer sees, a grep or DOM measurement that finds it, the cause and the fix, linked to the file that holds the mechanism.",
 "directions": [],
 "patterns": ["gallery", "data-table", "form"],
 "stance": "avoid",
 "confidence": "medium",
 "sources": [
  { "label": "Chromium 160.0.8195.19 measurements for this file (Playwright, 2026-12-18)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal" },
  { "label": "MDN: Relationship of grid layout with other layout methods, modified 7 Apr 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

Most layout defects come from a short list of causes, and each leaves a measurable trace. A reviewer can find them with one grep, one DOM measurement at 320px, or one screenshot with the worst-case content. This file lists only failures that were observed or measured, not style preferences.

## Concepts

Detection that needs the browser uses `document.documentElement.scrollWidth > innerWidth` at 320px (page overflow) or `getBoundingClientRect()` on the named elements.

1. **Blown-out `1fr` column.** Symptom: a column wider than its track, page scrolls sideways. Detect: page overflow at 320px; grep `1fr` not preceded by `minmax(0,`. Cause: bare `1fr` means `minmax(auto, 1fr)`, so long content sets a floor. Measured: 496px in a 300px container for a 62-character word. Fix: `minmax(0, 1fr)`. See `layout-grid-track-sizing`.
2. **Missing `min-width: 0` chain.** Symptom: ellipsis never shows, a title pushes buttons out. Detect: title element wider than its row; grep `text-overflow: ellipsis` and check each flex or grid ancestor. Cause: every flex or grid item has an automatic minimum. Measured: 790px against 400px. Fix: `min-width: 0` on each item up to the clip. See `layout-flex-sizing`.
3. **Fixed-width tracks that cannot shrink.** Symptom: horizontal page scroll on phones. Detect: overflow at 320px; grep `repeat\(\d, \d+px\)`, `minmax\(\d+px, 1fr\)` without `min(100%`. Cause: `repeat(3, 300px)` in 600px gave scrollWidth 1000. Fix: `minmax(min(100%, 16rem), 1fr)`. See `layout-grid-track-sizing`.
4. **Percent columns plus gap.** Symptom: last column overflows by the gaps. Detect: grep `33.33`, `%` in `grid-template-columns` near `gap`. Cause: percentages ignore gaps (three at 33.333% with 20px gap overflowed by 40px). Fix: `fr`. See `layout-grid-fundamentals`.
5. **Wrapped Flex cards with `flex-grow`.** Symptom: last row of cards wider than the rows above. Detect: screenshot with an item count that leaves one orphan; compare widths in the last row. Cause: each line shares its own space (160 against 245px). Fix: Grid `auto-fit` or `flex-grow: 0`. See `layout-flex-advanced`, `lp-card-collection`.
6. **One grid per row.** Symptom: columns drift from row to row. Detect: measure the `x` of the same cell in each row; they differ. Cause: each row sizes its own `auto` tracks (199, 255, 315). Fix: one grid, subgrid or a `<table>`. See `layout-grid-vs-flex`.
7. **Outer margin on a reusable child.** Symptom: double spacing, extra space at the end, spacing that changes by parent. Detect: grep `margin` on component roots; stack height larger than `n x item + (n-1) x gap`. Cause: child margin adds to parent gap (98px against 74px). Fix: remove it, set `gap` on the parent. See `layout-ownership`.
8. **Wrapper with no effect.** Symptom: a deep DOM, extra levels in every selector. Detect: the delete test in `layout-ownership`. Cause: layout declared by habit. Fix: delete the wrapper.
9. **Fixed height on text containers.** Symptom: clipped text on translation, zoom or user text spacing. Detect: grep `height: \d+px` and `grid-auto-rows: \d`; set line height 1.5 and look for `scrollHeight > clientHeight`. Cause: content cannot grow. Fix: `min-block-size`, `auto` rows. See `layout-spacing-rhythm`.
10. **Visual order against source order.** Symptom: focus jumps around the screen. Detect: grep `order:`, `grid-auto-flow: dense`, line-number placement; Tab through the page. Cause: tab and reading order follow the DOM. Fix: reorder the HTML. See `layout-grid-advanced`.
11. **Container query on the container itself, or container as an unsized flex item.** Symptom: the rule never applies, or the container collapses to 0px width. Detect: width 0 on the container; grep `container-type` and compare with rules. Cause: a container cannot style itself, and an `inline-size` container ignores its content size. Fix: query a child; give the container a width. See `layout-container-queries`.
12. **Sticky aside left at stretch.** Symptom: sticky does nothing. Detect: the aside's `height` equals the row height. Cause: `align-items: stretch` leaves no travel (aside scrolled away at -500). Fix: `align-self: flex-start`, `overflow: clip` on ancestors. See `layout-flex-advanced`.

## Evidence

Numbers: Chromium 160.0.8195.19, Playwright, 2026-12-18, from the mechanics files cited and, for items 6 to 8, this file's own runs (column x of three rows; margin stack; wrapper detection). Item 6 matches MDN's note that disabling flexibility to align across rows points to Grid. No survey of how often each occurs: practice, no study found.

## Examples

A sweep at 320px with a 200-character title and a 62-character string finds items 1 to 4, 9 and 11. A screenshot with 7 cards in a 3-column wrap finds item 5. A grep for `margin` on files in `components/` finds item 7. A Tab walk finds item 10.

## Mistakes

- Hiding overflow on `body` to remove a scroll bar, which hides items 1 to 4.
- Fixing item 1 with `overflow: hidden` on every item and clipping content.
- Treating a one-viewport measurement as proof; a computed width shows the result, not the author's rule.
- Removing a wrapper that holds `position`, `overflow` or a container context.

## Apply

1. Is `scrollWidth` equal to the viewport width at 320px with worst-case content?
2. Does grep find any bare `1fr` in a track list?
3. Does grep find `margin` on a reusable component's root?
4. Is the same cell at the same `x` in every row of one list?
5. Does Tab order follow the visual order?
6. Does every ellipsis element have `min-width: 0` on each flex or grid ancestor?

## Limits

Greps give candidates, not proof; read each hit. Detection scripts were tested on small fixtures only. The list is not complete; a failure belongs here once it was observed and has a fix.

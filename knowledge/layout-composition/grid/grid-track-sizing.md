---json
{
 "id": "layout-grid-track-sizing",
 "title": "Grid track sizing: fr, minmax, intrinsic keywords, auto-fit and auto-fill, overflow",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "How tracks get their size. 1fr is minmax(auto, 1fr), so long content stops columns shrinking; minmax(0, 1fr) fixes it. auto-fit collapses empty repeated tracks and stretches the rest; auto-fill keeps them. The min(100%, X) guard prevents overflow in narrow containers. Measured in Chromium 160.",
 "directions": [],
 "patterns": ["kpi-cards", "gallery", "dashboard-overview", "data-table"],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  {"label": "CSS Grid Level 2, 7.2.1 Track sizes, minmax(), fr and percentages", "url": "https://www.w3.org/TR/css-grid-2/#track-sizes", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.2.3.1 repeat() syntax and restrictions", "url": "https://www.w3.org/TR/css-grid-2/#repeat-syntax", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.2.3.2 Auto repeat (auto-fill, auto-fit)", "url": "https://www.w3.org/TR/css-grid-2/#auto-repeat", "tier": "primary"},
  {"label": "CSS Grid Level 2, 6.6 Automatic minimum size of grid items", "url": "https://www.w3.org/TR/css-grid-2/#min-size-auto", "tier": "primary"},
  {"label": "CSS Grid Level 2, 12 Track sizing algorithm", "url": "https://www.w3.org/TR/css-grid-2/#algo-track-sizing", "tier": "primary"},
  {"label": "CSS Grid Level 2, 12.7 Find the size of an fr", "url": "https://www.w3.org/TR/css-grid-2/#algo-find-fr-size", "tier": "primary"},
  {"label": "CSS Grid Level 2, 12.7 Expand flexible tracks", "url": "https://www.w3.org/TR/css-grid-2/#algo-flex-tracks", "tier": "primary"},
  {"label": "CSS Grid Level 2, 12.8 Stretch auto tracks", "url": "https://www.w3.org/TR/css-grid-2/#algo-stretch", "tier": "primary"},
  {"label": "CSS Grid Level 2, 7.2.1 fit-content()", "url": "https://www.w3.org/TR/css-grid-2/#funcdef-grid-template-columns-fit-content", "tier": "primary"},
  {"label": "CSS Intrinsic and Extrinsic Sizing Level 3, min-content and max-content", "url": "https://www.w3.org/TR/css-sizing-3/#max-content", "tier": "primary"},
  {"label": "MDN - repeat() (last modified 2026-09-07)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/repeat", "tier": "primary"},
  {"label": "Measurements on Chromium 160.0.8195.19, Playwright, 2026-12-18 (this work)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
A track's size is a negotiation between its items' content and the container. Pick the track function by what should win when they disagree: fixed (`12rem`) wins always, `minmax(0, 1fr)` lets the container win, `1fr` lets long content win. Most layout surprises (a column that will not shrink, a card row that overflows on a phone, one card stretched across the page) come from this choice.

## Concepts
- **fr.** Divides the space left after non-flexible tracks and gaps are taken out. A bare `1fr` means `minmax(auto, 1fr)` (Grid L2, Track sizes). The `auto` minimum is the item's content-based minimum, so a track cannot be narrower than its widest unbreakable word, image or `min-width` content. The visual result is a column pushing others out. `minmax(0, 1fr)` removes that floor.
- **When the automatic minimum is not applied.** It is content-based only if the item is not a scroll container (`overflow` other than `visible`), spans an `auto`-minimum track, and (if spanning several) none is flexible; otherwise 0 (Grid L2, Automatic minimum size). `overflow: hidden` on the item is therefore a second fix, at the cost of clipping.
- **fr maths.** The fr size is leftover space divided by the sum of flex factors; a track whose share is below its base size is frozen at that base and the rest is recomputed (Find the size of an fr). So `1fr 2fr` gives 200/400 in 600 px only if neither track's content needs more. If the sum of factors is below 1, the sum is treated as 1, so `0.25fr 0.25fr` fills half the space, not all of it. Under a min-content constraint the flex fraction is 0.
- **Indefinite space.** In a container with no definite width (shrink-to-fit), `fr` tracks size from their items' max-content, not from a share of a known width.
- **minmax(min, max).** The track is at least `min` and grows toward `max`. `minmax(12rem, 1fr)`: never narrower than 12rem, otherwise equal shares.
- **min-content, max-content.** Track as narrow as its longest unbreakable word, or as wide as its content on one line. **fit-content(L)** is `max(min, min(L, max-content))`: grows with content up to the cap L, then wraps. Use it for a label column that must not take half the page. `auto` tracks are stretched to absorb free space only when `justify-content`/`align-content` is `normal` or `stretch`.
- **Percentage vs fr.** Percentages resolve against the container and ignore gaps, so they overflow by the sum of gaps. For rows, a percentage with an indefinite container height behaves as `auto` for sizing and then resolves.
- **auto-fill vs auto-fit.** Both compute how many tracks fit in a definite width: `auto-fill` keeps all of them; `auto-fit` collapses (to 0 px, gutters included) those that received no item after placement. With `1fr` maxima, collapsing lets the used tracks grow into the freed space. When there are more items than tracks nothing is collapsed and the two are identical.
- **Restrictions.** Auto repetition needs a definite fixed size on the minimum or maximum side of each repeated track. `repeat(auto-fit, 1fr)`, `repeat(auto-fit, minmax(auto, 1fr))` and `repeat(auto-fit, minmax(min-content, max-content))` are invalid (the whole declaration is dropped); `minmax(100px, 1fr)` and `minmax(100px, auto)` are valid. At most one auto repeat per list, and it cannot be nested.

## Evidence
Chromium 160.0.8195.19, Playwright, 2026-12-18, container 600 px unless stated:
- `repeat(auto-fill, minmax(100px, 1fr))`, 2 items: tracks `100px x6`, items 100 px. `auto-fit`, same markup: tracks `300px 300px 0 0 0 0`, items 300 px. 4 items: `auto-fit` items 150 px, `auto-fill` 100 px. With 5 items and exactly 6 tracks `auto-fit` items were 120 px (sixth collapsed), `auto-fill` 100 px.
- `repeat(auto-fit, minmax(100px, 150px))`, 2 items, gap 10: `150 150 0`; `auto-fill`: `150 150 150`. A fixed maximum never stretches, so `auto-fit` only removes the dead space after the tracks.
- Four items, `minmax(180px, 1fr)` in 600 px (3 columns): all items 200 px in both modes. The half-empty last row is the same in both; a lone last item stays one-column wide.
- Two columns, an item with 80 unbroken `x` characters: `1fr 1fr` gave 640 px and 8.9 px, scrollWidth 649. `minmax(0, 1fr) x2` gave 200 and 200 (the string overflows its own cell, not the page). `overflow: hidden` on the items also gave 200/200.
- `1fr 2fr` with a 300 px wide item in the first column: 300/300, not 200/400.
- `0.25fr 0.25fr`: 150 px each.
- `fit-content(200px) 1fr`: first column 200 px for a long paragraph.
- `repeat(auto-fit, minmax(250px, 1fr))` in a 200 px container: scrollWidth 250 (overflow). `minmax(min(100%, 250px), 1fr)`: scrollWidth 200.
- `repeat(3, 300px)` in a 600 px wrapper: document scrollWidth 1000.
- `CSS.supports` for the invalid forms listed above returned false; `minmax(100px, 1fr)`, `minmax(100px, auto)` and the `min()` guard returned true; `repeat(auto-fill, fit-content(100px))` returned false.

## Examples
```css
/* Card collection: as many columns as fit, never overflowing */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: var(--space-6, 1.5rem);
}
/* Fixed column count that can shrink */
.two-col { grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); }
/* Sidebar sized by content up to a cap */
.layout { grid-template-columns: fit-content(20rem) minmax(0, 1fr); }
```
Visual effect of the choice: with 2 cards, `auto-fit` yields two wide cards filling the row; `auto-fill` yields two cards of normal width and empty space on the right. Choose `auto-fit` for few-item sets that should fill (KPI row), `auto-fill` for galleries where card width should stay constant whatever the count.

## Mistakes
- `1fr` for a main column that holds a table, code block or long URL: the column grows past the viewport. Use `minmax(0, 1fr)` and scroll inside the content.
- `minmax(250px, 1fr)` with no `min(100%, ...)`: overflows on a 320 px screen once padding is taken off.
- Expecting `auto-fit` to avoid a half-empty last row; it does not (see Evidence).
- Mixing a percentage with `gap`.
- `fr` in a shrink-to-fit container expecting proportional shares.
- Using `fit-content()` inside `repeat(auto-fill, ...)`; it is invalid.

## Apply
1. Does every flexible column use `minmax(0, 1fr)` unless content must set its floor? Yes/no.
2. Does a repeating grid of cards use `minmax(min(100%, <rem>), 1fr)`? Yes/no.
3. Is the minimum card width a rem value tied to content (title length), not a viewport number?
4. Is `auto-fit` used only when fewer items than tracks should stretch?
5. Are there no percentage tracks next to `gap`?
6. Open at 320 px: is document `scrollWidth` equal to the viewport width?

## Limits
Section 12 (the algorithm) was read through its summary headings and the "find the size of an fr", "expand flexible tracks" and "stretch" steps; the intrinsic contribution steps were not read in full. Measurements are Chromium only; Firefox and Safari follow the same spec but were not run. Square-bracket line names are covered in `layout-grid-advanced`.

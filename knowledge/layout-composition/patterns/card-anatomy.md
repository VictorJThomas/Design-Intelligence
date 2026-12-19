---json
{
 "title": "Card anatomy: media, body, footer, one link target, equal footers",
 "summary": "The internal layout of one card: optional fixed-ratio media, a body that takes the free height, a footer pinned to the bottom, a clamped title, one stretched link and secondary actions above it. Covers missing media, missing description and very long titles.",
 "patterns": [
  "gallery"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "WCAG 2.2 Understanding 2.5.8 Target Size (Minimum), page updated 16 Nov 2026",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.12 Text Spacing",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries githubstatus, github-pull-diff (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/githubstatus.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "component",
  "models": [
   "flex",
   "positioning"
  ],
  "responsive": [
   "reflow",
   "stack"
  ],
  "references": [
   "githubstatus",
   "github-pull-diff"
  ],
  "library": [
   "badge",
   "button",
   "icon-button",
   "skeleton"
  ],
  "example": "knowledge/layout-composition/examples/lp-card-anatomy.html"
 },
 "id": "lp-card-anatomy",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
One card as a flex column: media (optional), body (eyebrow, title, description), footer (meta and a secondary action). The card is one link, through a stretched pseudo-element on the title link.

## Why it works
`flex: 1` on the body and `margin-block-start: auto` on the footer make footers meet at one line when the grid stretches cards to equal height. A fixed `aspect-ratio` keeps media from deciding card height. One link per card means one tab stop and one accessible name instead of three.

## Use when
- Each item is a summary that leads to a destination.
- Items differ in length of title and description.

## Avoid when
- The items are compared on many attributes: use `data-view` or `table`.
- Nothing links to a destination (a status or KPI tile): drop the stretched link; see `lp-kpi-row`.
- The card would need nested cards (`lp-card-collection` covers the container).

## Structure
```
┌────────────────────┐
│ media 16:9         │  optional; flex:none
├────────────────────┤
│ eyebrow            │
│ Title (3 lines max)│  body flex:1
│ Description        │
├────────────────────┤
│ meta        [Save] │  footer margin-block-start:auto
└────────────────────┘
```
```css
.card{position:relative;display:flex;flex-direction:column;min-inline-size:0;overflow:hidden}
.media{flex:none;aspect-ratio:16/9;inline-size:100%;block-size:auto;object-fit:cover}
.body{flex:1;display:grid;align-content:start;gap:.5rem;min-inline-size:0}
.title{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;overflow-wrap:anywhere}
.title a::after{content:"";position:absolute;inset:0}   /* whole card is the link */
.foot{margin-block-start:auto;display:flex;flex-wrap:wrap;gap:.5rem;min-block-size:calc(2.25rem + 1.5rem + 1px)}  /* action + padding + rule */
.act{position:relative;z-index:1}                       /* stays clickable above the link */
```

Footer rules line up only while the footer content has the same height. The minimum covers the action height, padding and border, so a footer without a button still matches. A footer whose content wraps still grows and its rule moves; for guaranteed alignment of every part across a row use subgrid on the card (`layout-grid-advanced`).

## Responsive
Reflow belongs to the collection (`lp-card-collection`): the example uses `repeat(auto-fill, minmax(min(100%, 16rem), 1fr))`. The card itself has no query. If a card must change arrangement (media beside text), use a container query on the card wrapper and `lp-media-object`.

## Accessibility
- One link per card, with a name from the title.
- Secondary actions need their own target above the link layer and at least 24px.
- Clamping hides text. WCAG 1.4.12 requires that truncated text stays reachable, so the full title appears on the destination and the link name must still identify it.
- Decorative media gets `alt=""`; informative media gets text.

## Mistakes
- `img` with a `height` attribute and `aspect-ratio` but no `block-size:auto`: in the example media rendered at a width to height ratio of 0.74 instead of 1.78.
- Media left with default `flex-shrink`: the image shrinks when the card is stretched.
- Title with no clamp: one long title makes the whole row tall.
- A stretched link with no `position: relative` on the card: the link covers the page.
- Placeholder text ("No description") in a missing field instead of letting the body shrink.

## Alternatives
`lp-media-object` for a small row, `lp-kpi-row` for figures, `table` for comparison, `lp-bento` for unequal tiles.

## Directions
Tokens only. `quiet`: hairline border, 10px radius, no nested cards. `editorial`: no card chrome; rules and space, image to the grid edge (then another pattern). `fintech`: 8px radius, figures tabular and aligned in the footer. `expressive`: 22px radius, one saturated feature card per screen.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-card-anatomy.html`; checks cover equal row height and footer tops and bottoms (the first version compared bottoms only and missed a 15px difference), footer at card bottom, media ratio, title clamp, text containment, stretched link hit-test, secondary action hit-test, 24px targets and 200% text (Chromium, 2026-12-18). Reference support is indirect. Observed in the `githubstatus` entry: a two-column grid of equal cards, each with name, icon and strip, and a half-empty last row; at 390px one column. Observed in `github-pull-diff`: per-file cards with a header row of controls. Neither says how the card is built, and neither shows a stretched link.

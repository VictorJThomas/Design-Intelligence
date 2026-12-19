---json
{
 "title": "Side panel: sticky non-modal panel on wide containers, modal sheet on narrow ones",
 "summary": "A detail panel that sits beside a list on wide containers, sticks while the page scrolls, scrolls its own body, and becomes a fixed sheet with an inert page behind it on narrow containers. Focus moves in on open and returns to the opener on close.",
 "patterns": [
  "detail-panel",
  "ai-assistant"
 ],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {
   "label": "MDN: position (sticky), Baseline widely available since July 2015, modified 26 Jul 2026, read 2026-12-18",
   "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/position",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum)",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html",
   "tier": "primary"
  },
  {
   "label": "MDN: dialog element, Baseline widely available since March 2022, modified 10 Nov 2026, read 2026-12-18",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries github-pull-diff, excalidraw-canvas (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/github-pull-diff.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "overlay",
  "models": [
   "grid",
   "positioning",
   "container-query"
  ],
  "responsive": [
   "reflow",
   "relocate"
  ],
  "references": [
   "github-pull-diff",
   "excalidraw-canvas"
  ],
  "library": [
   "drawer",
   "detail-panel",
   "ai-assistant"
  ],
  "example": "knowledge/layout-composition/examples/lp-side-panel.html"
 },
 "id": "lp-side-panel",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
A record's detail shown next to its list. Wide: a grid column that opens beside the list and stays in view. Narrow: the same element, fixed to the inline end as a modal sheet.

## Why it works
The user keeps the list while reading one item, so they compare without losing place. Sticky plus a viewport-high maximum keeps the panel on screen and gives it its own scroll. On narrow screens a side-by-side view is impractical (`layout-adaptive-transformations`), so the panel becomes the one thing on screen.

## Use when
- A master list and a detail view that is read, not edited for long.
- The container is at least 64rem (1024px) wide, with a list at least 20rem.

## Avoid when
- The task needs full attention or a decision: `lp-dialog-body`.
- Both areas need most of the space: use a page route, or `lp-split-screen`.
- The panel is the main content: `lp-multi-panel`.

## Structure
```
>= 64rem                                  < 64rem, open
[ list ..................][ panel ]       [ sheet over inert list ]
[ list                  ][ sticky ]       header (title, close)
[ list                  ][ own scroll]    body scrolls
```
```css
.layout{display:grid;grid-template-columns:minmax(0,1fr)}
.panel{display:none} .panel[data-open]{display:flex;flex-direction:column}
.panel .pb{flex:1 1 auto;min-block-size:0;overflow:auto}
@container sp (inline-size >= 64rem){
  .layout:has(.panel[data-open]){grid-template-columns:minmax(20rem,1fr) 22rem;align-items:start}
  .panel[data-open]{position:sticky;inset-block-start:1rem;align-self:start;max-block-size:calc(100dvh - 2rem)}
}
@container sp (inline-size < 64rem){
  .panel[data-open]{position:fixed;inset-block:0;inset-inline-end:0;inline-size:min(100%,26rem);z-index:10}
}
```
Script: on open, set `aria-expanded` on the opener; if narrow, set the list `inert` and focus the panel; on close and Escape, restore focus to the opener.

## Responsive
Relocate at a container width of 64rem, the library's persistent-layout value. The columns appear only when the panel is open, so a closed panel reserves nothing. Container query, because the same screen can sit in a shell with a sidebar that changes the width; the `ResizeObserver` re-evaluates `inert` when the width crosses 64rem while open.

## Accessibility
- Non-modal wide: the list stays operable; no focus trap. Modal narrow: `inert` on the list, focus into the panel, Escape closes (MDN's `showModal()` gives this natively if the panel is a `dialog`).
- Return focus to the opener.
- Sticky content must not hide focus (2.4.11): the panel is a column, not a bar over the list.
- Title wraps; close target at least 24px.
- The scroller needs a tab stop and a name.

## Mistakes
- Sticky inside a stretched grid item: without `align-self: start` and the height cap, the panel scrolled away (measured top -484 at scroll 500).
- An ancestor with `overflow: hidden`: sticky binds to it (`layout-flex-advanced`, MDN).
- Panel opening with focus left on the list in the modal state.
- Fixed pixel width that starves the list: the check requires a list of at least 320px.

## Alternatives
`drawer` (modal by default, non-modal option), `detail-panel` pattern, `lp-dialog-body`, an inline expandable row for a few fields.

## Directions
Tokens only. `quiet`: hairline panel border, 10px radius, shadow only on the sheet. `editorial`: avoid; use a page. `fintech`: panel shows line items in a right-aligned tabular column; keep the total visible. `expressive`: bottom sheet on phones, larger radius.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-side-panel.html`; checks cover closed state, panel beside the list, sticky position, own scroll, sheet bounds, inert list, focus and 200% text (Chromium, 2026-12-18). `checks()` ends by reopening the panel on the long-title row, so the `--shots` screenshots show the open state: at 1440 the panel sits beside the list, at 320 and 390 it is a full-height sheet. A second `checks()` call closes it first; run twice on one page at 390 and 1440 with no failure. Observed in the `github-pull-diff` entry: a file tree beside diff cards, replaced by a Jump to dropdown at 390px; `case-layout-github` records sticky tree and headers as Verified from computed styles. Observed in the `excalidraw-canvas` entry: a properties panel about 196px wide that drops down on the left when a tool is selected. Neither entry shows a modal sheet; that part is practice.

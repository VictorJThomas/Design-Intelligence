---json
{
 "title": "Sticky region: one stuck stack, offsets from one variable, focus not covered",
 "summary": "A sticky bar with section headings that stick below it. The offset comes from one measured variable, ancestors never clip or scroll, headings release at the end of their section, scroll padding keeps focused links out from under the stack, and the stack stays under a share of the screen.",
 "patterns": [
  "data-table",
  "article",
  "documentation"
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
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries github-pull-diff, anthropic-article, linear-changelog, pkg-go-dev-package (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/github-pull-diff.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "overlay",
  "models": [
   "positioning"
  ],
  "responsive": [
   "hide",
   "relocate"
  ],
  "references": [
   "github-pull-diff",
   "anthropic-article",
   "linear-changelog",
   "pkg-go-dev-package"
  ],
  "library": [
   "table"
  ],
  "example": "knowledge/layout-composition/examples/lp-sticky-region.html"
 },
 "id": "lp-sticky-region",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
Regions that stay in view while the page scrolls: an app bar at the top and section headings beneath it. Sticky keeps the element in flow until a threshold, then holds it until its containing block ends.

## Why it works
The user always knows where they are (the section heading) and keeps the key action (the bar). Because sticky releases at the end of the section, the next heading replaces it without a script. A single stack, with every offset read from one variable, keeps two stuck layers from overlapping when the bar wraps.

## Use when
- A long page with sections, or a long list with a header the user needs.
- The stuck stack stays small (the example caps it at 30% of the viewport height).

## Avoid when
- The viewport is short (under about 30rem high): let the bar scroll.
- Sticky content would cover form fields or focus (2.4.11).
- The scroll happens inside a container with `overflow`: the sticky element binds to that container.

## Structure
```
[ App bar: sticky top:0 (height may change: wraps at narrow widths) ]
[ Section heading: sticky top:var(--bar-h) ]
  items ...   <- scroll under the stack
[ next heading takes over when the section ends ]
```
```css
html{scroll-padding-block-start:var(--stack)}          /* focus and anchors clear the stack */
.bar{position:sticky;inset-block-start:0;z-index:3}
.rel > h2{position:sticky;inset-block-start:var(--bar-h,0px);z-index:2}
@media (max-height:30rem){.bar,.rel > h2{position:static}}
```
Script: a `ResizeObserver` on the bar sets `--bar-h` and `--stack` (bar plus heading height).

## Responsive
Sticky is by height as well as width. Collapse (stop sticking) at a viewport height of 30rem (480px, Android's compact height, `layout-breakpoints`). At narrow widths the bar wraps and gets taller: the variable follows it. In the example the stack was 172px at 390px wide, 19% of a 900px viewport but 27% of a 640px one; test short phones.

## Accessibility
- Focus must not be entirely covered by sticky content (2.4.11). `scroll-padding-block-start` equal to the stack makes the browser scroll the focused item clear of it. In the example, removing it left a focused link 10px under the stack.
- Keep DOM order equal to visual order.
- A sticky bar adds to the 320px reflow budget (1.4.10): test at 200% text.
- A sticky element needs an inset such as `top` (MDN), or it behaves as relative.

## Mistakes
- An ancestor with `overflow: hidden`, `auto` or `scroll`: sticky measures against it. Measured: with `overflow:hidden` on `main`, the heading did not stick. Use `overflow: clip` where clipping is needed.
- Hard-coded offsets (`top: 56px`) that break when the bar wraps.
- Several sticky bars stacked from nothing but magic numbers.
- Sticky inside a flex or grid item that stretches (`layout-flex-advanced`).
- A tall sticky header on a short landscape phone.

## Alternatives
`lp-page-header` (title and actions at the top), a scroll-in table header (`table` with sticky header), `lp-content-sidebar` for a sticky outline, `lp-app-shell` where the shell scrolls the content.

## Directions
Tokens only. `quiet`: hairline under the bar, same canvas colour, no shadow. `editorial`: a one-line contents bar; the reader's place beats chrome. `fintech`: keep totals and the column header stuck, with a stronger rule. `expressive`: avoid tall sticky chrome on phones.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-sticky-region.html`; checks cover ancestor overflow, bar at 0, heading below the bar, stack budget, release at section end, handover, focus clearance and 200% text (Chromium, 2026-12-18). Verified in `case-layout-github` (computed style): four elements on the pull request screen are `position: sticky`; their stacked height was not measured there. Observed in the `anthropic-article` entry: contents collapse into a sticky one-line bar at 390px. `case-layout-linear`: the changelog date column is sticky at 834px and above. `pkg-go-dev-package`: a sticky outline that becomes a select at 390px (entry text). Implementation of the observed ones is not known.

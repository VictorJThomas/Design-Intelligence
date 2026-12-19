---json
{
 "id": "lp-content-sidebar",
 "title": "Content with sidebar: one main column and one supporting column",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A main column with a fixed-width supporting column (page index, related links, summary) that is sticky when wide and stacks after the main content when narrow. Covers the sticky offset, the stretch trap, measure, and what goes in the sidebar.",
 "directions": [],
 "patterns": ["documentation", "article", "detail-panel"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-content-sidebar.html", "tier": "internal"},
  {"label": "layout-flex-advanced (sticky inside flex: stretch leaves no travel; overflow hidden stops sticky)", "url": "internal:knowledge/layout-composition/flexbox/flex-advanced.md", "tier": "internal"},
  {"label": "layout-composition-levels (main plus supporting pane; Android 70/30 is not universal)", "url": "internal:knowledge/layout-composition/fundamentals/composition-levels.md", "tier": "internal"},
  {"label": "Case study: GitHub (256 px sticky sidebar beside a 1280 px capped column, Verified from layout.json)", "url": "internal:knowledge/layout-composition/case-studies/github.md", "tier": "internal"},
  {"label": "Reference entries resend-docs, stripe-docs-payments, supabase-docs, pkg-go-dev-package", "url": "internal:references/entries/resend-docs.json", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum), updated 2026-06-15", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html", "tier": "primary"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid", "positioning"],
  "responsive": ["stack", "reflow"],
  "references": ["resend-docs", "stripe-docs-payments", "supabase-docs", "pkg-go-dev-package", "github-pull-diff"],
  "library": ["detail-panel"],
  "example": "knowledge/layout-composition/examples/lp-content-sidebar.html"
 }
}
---
## What
Main content in a flexible column, plus one supporting column of fixed width: an index of the page, related links, a summary. The supporting column is meaningless without the main one.

## Why it works
Main keeps the measure it needs; the aside gives context without a second focal point. The aside is fixed, the main is fluid, so the text length is stable across widths (`layout-visual-hierarchy`).

## Use when
- Reading or reference pages with an in-page index or related links.
- A detail view with a summary or metadata beside it.

## Avoid when
- The side content is independent and reused (a list to browse): that is list-detail, `lp-multi-panel`.
- The aside holds primary actions: they must not hide below a long page when stacked.
- There is no supporting content: use a single centred column (`lp-editorial`).

## Structure
```
>= 1024                 < 1024
+------------+------+   +------------+
| main       | aside|   | main       |
| (fluid)    | 16rem|   +------------+
|            | stick|   | aside      |
+------------+------+   +------------+
```
```css
.page{display:grid;grid-template-columns:minmax(0,1fr);gap:2rem}
.main p{max-inline-size:68ch}
@media (min-width:1024px){
  .page{grid-template-columns:minmax(0,1fr) 16rem;align-items:start}
  .aside{position:sticky;inset-block-start:calc(var(--top-h) + 1rem);
         max-block-size:calc(100dvh - var(--top-h) - 2rem);overflow:auto}
}
html{scroll-padding-block-start:calc(var(--top-h) + 1rem)}
```

## Responsive
Stack, by viewport at 1024 px, because the decision is page structure (`layout-breakpoints`). Below it the aside follows the main in the DOM and on screen; the index then sits at the end, so give long pages an in-page link or a short "On this page" at the top if the index matters on phones. Do not hide the aside.

## Accessibility
- `main` first in the DOM, `aside` with a label after it; tab order equals reading order.
- `scroll-padding` at least the sticky header height so anchors and focus do not land under it (WCAG 2.4.11).
- A scrolling sticky aside must be reachable by keyboard: it holds links, so it is.

## Mistakes
- Dropping `align-items: start`: the aside stretches to the row height and sticky has no travel. In the example the `max-block-size` hid this; removing `position: sticky` was what the check caught.
- `overflow: hidden` on an ancestor of the sticky aside (it becomes the scroll container).
- A text column wider than 68 ch at wide widths: the example caps paragraphs, not the column.
- Unbroken URLs in either column without `overflow-wrap: anywhere`.

## Alternatives
`lp-multi-panel` for browsing plus detail. `lp-editorial` for notes in a margin. A top-of-page disclosure for the index if it must lead on phones.

## Directions
Tokens only: `--side-w`, `--gap`, `--measure`, border and radius of the panels. Quiet: hairline panels, compact. Editorial: no panel boxes, a rule instead, larger `--measure` and gap. Fintech: summary aside with tabular figures, stronger rule. Expressive: one feature surface on the aside at most.

## Evidence
- Recorded in entries (captures not reopened here): `resend-docs` has a 576 px reading column with an on-this-page rail that disappears at 390 px; `stripe-docs-payments` a 280 px section tree that moves into the menu; `supabase-docs` a roughly 700 px reading column with a right index rail. Whether the rail is sticky was not recorded.
- Verified, `case-layout-github`: issues and releases use a sticky 256 or 296 px sidebar; content width policy differs per screen.
- Weak support: those are navigation sidebars on the left. A right-hand index is the same structure but was not measured on these products.
- Example check, Chromium 160: aside at 64 px (header 48 + 16) after a 500 px scroll; with `position: sticky` removed it was at -356. Lines capped at 68 ch.

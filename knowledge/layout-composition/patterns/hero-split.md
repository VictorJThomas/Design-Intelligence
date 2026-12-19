---json
{
 "id": "lp-hero-split",
 "title": "Hero split: copy and action beside a visual, stacked with copy first",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "The first block of a page: headline, one sentence, one or two actions, beside a visual. Two columns from 1024 px, stacked below with the action still on the first screen. Covers long headlines, a missing visual, and why the visual comes second in the DOM.",
 "directions": [],
 "patterns": ["hero", "landing-section"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-hero-split.html", "tier": "internal"},
  {"label": "Case study: marketing pages (Vercel three-column hero stacks by 834 px; Linear left headline over product frame; Verified from layout.json)", "url": "internal:knowledge/layout-composition/case-studies/marketing-pages.md", "tier": "internal"},
  {"label": "layout-responsive-composition (fluid type with a rem term; svh for first screen)", "url": "internal:knowledge/layout-composition/responsive/responsive-composition.md", "tier": "internal"},
  {"label": "Reference entries rootly-home, wise-home, vercel-home, framer-home", "url": "internal:references/entries/rootly-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid"],
  "responsive": ["stack", "reflow"],
  "references": ["rootly-home", "wise-home", "vercel-home", "framer-home"],
  "library": ["landing-page", "button"],
  "example": "knowledge/layout-composition/examples/lp-hero-split.html"
}
}
---
## What
Eyebrow, headline, lede, action(s) on one side; a visual or a working preview on the other. One idea and one next step.

## Why it works
Text and visual share the first screen, so the claim and the proof arrive together. Copy first in the DOM means the headline and action are first for readers, focus and screen readers; the visual is supporting.

## Use when
- A product or offer with something to show.
- Landing, home or feature pages.

## Avoid when
- There is no visual worth showing: a text-only hero with a measure (second block in the example).
- The visual is the content (portfolio): `lp-full-bleed`.
- Equal halves with a task on one side: `lp-split-screen`.

## Structure
```
>= 1024                     < 1024
+------------+------------+ +------------+
| eyebrow    |            | | eyebrow    |
| HEADLINE   |   visual   | | HEADLINE   |
| lede       | (4:3 box)  | | lede       |
| [Act][Act] |            | | [Act][Act] |
+------------+------------+ | visual     |
                            +------------+
```
```css
.hero{display:grid;grid-template-columns:minmax(0,1fr);gap:2rem;align-items:center}
.hero h1{font-size:clamp(2rem,1.25rem + 3.2vw,3.5rem);overflow-wrap:anywhere}
.hero-media>*{inline-size:100%;aspect-ratio:4/3}
@media (min-width:1024px){ .hero{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:4rem} }
.hero--text{grid-template-columns:minmax(0,40rem)}
```

## Responsive
Stack, by viewport at 1024 px, copy then visual. The primary action must be within the first screen at 390 px: the example checks its bottom is inside 900 px. The visual keeps a reserved aspect ratio (no layout shift). Vercel's three-column hero is stacked by 834 px in the case study.

## Accessibility
- One `h1`. Actions are links or buttons at least 44 px high.
- The visual is `role="img"` with a name or decorative with empty alt.
- Fluid headline type has a `rem` term so it responds to zoom.
- Long URLs in the lede wrap.

## Mistakes
- Visual first in the DOM and the action below the fold on phones.
- Headline sized in `vw` only, or a 7-line headline at 390 px.
- No reserved box for the visual: the headline jumps on load.
- Stretching the copy column when there is no visual.

## Alternatives
`lp-split-screen`, `lp-full-bleed`, `lp-feature-split` for the rows that follow, or a centred single-column hero when there is nothing to show.

## Directions
Tokens only: headline size and tracking, `--gap`, radius, button shape. Expressive: oversized headline under seven words, one saturated field. Editorial: serif headline, image meets the edge. Quiet: modest headline, product visual. Fintech: a working figure beside copy, as Wise does.

## Evidence
- Observed, `wise-home` desktop capture (opened): headline and one action left, a transfer calculator card right; the entry records the order flipping at 390 px to headline, paragraph and action first, calculator below, with its fee rows below the fold.
- Verified, `case-layout-marketing-pages`: Vercel's hero is three columns that stack by 834 px; Linear a short left headline above a wide frame.
- Recorded in entries (not reopened): `rootly-home` left 66 px headline, right sub text and buttons, a wide product panel; at 390 px one column. `framer-home` a left 54 px headline.
- Weak: which element is first in the DOM on these products was not checked.
- Example check, Chromium 160: copy and media centred on each other from 1024 px; with `.hero-media` start-aligned and no aspect ratio the centring and reserved-space checks failed.

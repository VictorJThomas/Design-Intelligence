---json
{
 "id": "lp-editorial",
 "title": "Editorial: one measure on named lines, with margin notes and wide figures",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A long-form page on a named-line grid: a 38 rem text measure, margin notes that sit beside their paragraph from 1024 px and follow it below, and figures or quotes that widen past the text. Covers the auto-placement rule that lines notes up and what long titles do.",
 "directions": [],
 "patterns": ["article", "typography-system"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-editorial.html", "tier": "internal"},
  {"label": "layout-grid-advanced (named lines, auto-placement, asymmetric editorial grids)", "url": "internal:knowledge/layout-composition/grid/grid-advanced.md", "tier": "internal"},
  {"label": "layout-responsive-composition (wide screens add margin, not longer lines; WCAG C20 advisory 80 characters)", "url": "internal:knowledge/layout-composition/responsive/responsive-composition.md", "tier": "internal"},
  {"label": "layout-advanced-composition (asymmetric grid, evidence on anthropic-article, linear-changelog)", "url": "internal:knowledge/layout-composition/fundamentals/advanced-composition.md", "tier": "internal"},
  {"label": "Reference entries anthropic-article, linear-changelog, stripe-press, ai-in-design-report", "url": "internal:references/entries/anthropic-article.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid", "flow"],
  "responsive": ["reflow", "stack", "relocate"],
  "references": ["anthropic-article", "linear-changelog", "ai-in-design-report"],
  "library": [],
  "example": "knowledge/layout-composition/examples/lp-editorial.html"
 }
}
---
## What
An article or essay: title, dek, byline, body at one measure, and three kinds of exception: margin notes, wide figures, pull quotes.

## Why it works
A single measure and left edge make long text easy to follow; exceptions are placed on the same named lines, so asymmetry reads as intended (`layout-alignment-proximity`). Width past the measure becomes margin, not longer lines.

## Use when
- Sustained reading: essays, reports, case studies, release notes.
- The page has marginalia worth having: notes, citations, side comments.

## Avoid when
- Operational screens or lists: use `lp-data-page`.
- The side content is navigation or metadata that stays: `lp-content-sidebar`.
- No original writing: the pattern needs real text to hold.

## Structure
```
>= 1024:  | gutter | text 38rem        | 2rem | note 14rem | gutter |
< 1024:   | gutter | text (fluid, max 38rem)          | gutter |
figures:  | full span, content capped at 62rem                   |
```
```css
.article{display:grid;row-gap:1.25rem;
  grid-template-columns:[full-start] minmax(1rem,1fr) [content-start] minmax(0,38rem)
                        [content-end] minmax(1rem,1fr) [full-end]}
.article>*{grid-column:content}
.article>.wide{grid-column:full}
@media (min-width:1024px){
  .article{grid-template-columns:[full-start] minmax(1rem,1fr) [content-start] minmax(0,38rem)
           [content-end] 2rem [note-start] 14rem [note-end] minmax(1rem,1fr) [full-end]}
  .note{grid-column:note}
}
```
A note placed right after its paragraph lands on the same row: with sparse auto-placement a definite column later than the cursor stays in the row (`layout-grid-advanced`). Below 1024 px the note is an ordinary block with a left rule.

## Responsive
Reflow, stack and relocate, by viewport at 1024 px, because it is page structure. Notes relocate from the margin into the flow; figures keep the full width with the gutter. Titles use a fluid size with a `rem` term (`clamp(2rem, 1.2rem + 2.5vw, 3.25rem)`) and `overflow-wrap: anywhere` so a 70-character token cannot widen the page.

## Accessibility
- DOM order equals reading order; notes follow their paragraph in the source.
- Contrast on notes (muted grey) still at least 4.5:1.
- Links with long URLs wrap; link text should say where it goes.
- Figures have alt text and captions.

## Mistakes
- Text width in `px` that grows with the screen: lines of 150 characters at 1920 px.
- Notes absolutely positioned with negative margins: they overlap at zoom.
- Pull quotes that break the left edge with no reason.
- Fixed heading sizes in `vw` only (do not scale with zoom).

## Alternatives
`lp-full-bleed` when bands run edge to edge. `lp-content-sidebar` for an index beside the text. Plain single column for short pieces.

## Directions
Tokens only: `--measure`, `--note-w`, `--rhythm`, font families and sizes. Editorial: serif body 18 px, a 60 to 70 character column, hairline rules, loose rhythm. Quiet: sans, smaller measure and rhythm. Fintech: sans for reports, tabular figures in tables. Expressive: oversized title, same grid.

## Evidence
- Recorded in the `anthropic-article` entry (capture not reopened here): centred title over a 625 px serif column, a TOC left and a ruled metadata table right; the TOC becomes a sticky one-line selector on scroll; at 390 px the rails drop out and metadata becomes two ruled rows. Our 38 rem (608 px) measure is close but chosen by us.
- Recorded in `linear-changelog`: a sticky date rail beside a 620 px entry column; at 390 px the date moves above the title.
- Observed in `layout-advanced-composition`: asymmetry as a choice, about 400 px empty beside a 624 px column at 1440 px.
- Inferred only: that these products place notes with named lines; implementation not read. Margin notes are not shown in any reviewed capture, so the note mechanism rests on our example, not on a reference.
- Example check, Chromium 160: paragraphs at most 75 ch; every note within 2 px of its paragraph's top from 1024 px; with `.note` not assigned to the note column the placement check failed; with a fixed 38 rem track (no `minmax(0, …)`) 320 px overflowed.

---json
{
 "id": "lp-feature-split",
 "title": "Feature split: alternating text and media rows that decide by their container",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "A run of feature rows, each text beside media, alternating sides. Rows swap sides with grid areas, so the DOM stays text-first. A container query on the list decides when rows go side by side. A row with no media keeps its measure instead of leaving a hole.",
 "directions": [],
 "patterns": ["landing-section", "hero"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-feature-split.html", "tier": "internal"},
  {"label": "layout-container-queries (container on a wrapper, rules style descendants only)", "url": "internal:knowledge/layout-composition/responsive/container-queries.md", "tier": "internal"},
  {"label": "layout-advanced-composition (visual order versus DOM order, WCAG 1.3.2)", "url": "internal:knowledge/layout-composition/fundamentals/advanced-composition.md", "tier": "internal"},
  {"label": "Reference entries arc-home, notion-home, resend-home", "url": "internal:references/entries/arc-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid", "container-query"],
  "responsive": ["stack", "reflow"],
  "references": ["arc-home", "notion-home", "resend-home"],
  "library": ["landing-page"],
  "example": "knowledge/layout-composition/examples/lp-feature-split.html"
}
}
---
## What
A sequence of rows, each explaining one feature: a heading, a short text, maybe a list, and a visual. Sides alternate.

## Why it works
Each row is one idea; the alternation sets rhythm and keeps long pages from becoming a stack of identical blocks. Every row repeats the same box ratio and text measure, so only the content differs.

## Use when
- Three to five features that each deserve a visual and a paragraph.
- Marketing and onboarding pages with room for scroll.

## Avoid when
- Unlike items of different rank: `lp-bento`.
- Many small items: `lp-card-collection`.
- The visuals are decoration: skip the media and keep the text rows.

## Structure
```
odd row:   | text 34rem max | media 4:3 |
even row:  | media 4:3 | text 34rem max |
no media:  | text 34rem max |             (not stretched)
narrow:    text, then media, always
```
```css
.features{container:features/inline-size}
.feature{display:grid;grid-template-columns:minmax(0,1fr);gap:2rem;align-items:center}
.feature-copy{max-inline-size:34rem;min-inline-size:0}
.feature-media>*{inline-size:100%;aspect-ratio:4/3}
@container features (min-width:46rem){
  .feature{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"copy media"}
  .feature:nth-of-type(even){grid-template-areas:"media copy"}
  .feature.feature--text{grid-template-columns:minmax(0,34rem);grid-template-areas:"copy"}
}
```
Use `nth-of-type`, not `nth-child`, when the container also holds a heading; otherwise the first row is even.

## Responsive
Stack by the container's width, at 46 rem, so the list behaves the same in a narrow column or a wide page (`layout-container-queries`). Text always comes first when stacked. Media is not hidden.

## Accessibility
- The DOM is text then media in every row; on even rows the visual order is media then text. Focus order stays text-first; keep media non-interactive or accept the mismatch (WCAG 1.3.2 and 2.4.3 need meaning to survive).
- Each row has its own heading.
- Media has a text alternative.

## Mistakes
- Swapping sides with `order` or by changing DOM order per row.
- Free-form image ratios: rows of different heights, a jagged page.
- Stretching a text-only row across both columns (line length).
- Alternating when only two rows exist: it reads as indecision.

## Alternatives
`lp-hero-split` for the first block. `lp-bento` for a summary of unlike features. `lp-card-collection` for many.

## Directions
Tokens only: `--gap`, media radius, text sizes, section spacing. Editorial: loose spacing, images meet the edge, no boxes. Expressive: one saturated media field per page. Quiet and fintech: product screenshots with hairline frames; real data in the visuals.

## Evidence
- Recorded in `arc-home` (entry, not reopened): a tabbed feature explainer with alternating image and text rows; at 390 px stacked.
- Recorded in `notion-home`: three-column claim rows with bold lead-ins, not media rows; `resend-home` centred sections that each open with a render, a headline and a panel. Neither is a true alternating split, so support is weak.
- Inferred only: how Arc builds the alternation. No reviewed capture proves the DOM stays text-first.
- Example check, Chromium 160: even rows have media on the left from a 46 rem container; all media boxes 4:3; with the even-row override removed the side check failed, and with `aspect-ratio` removed the ratio check failed.

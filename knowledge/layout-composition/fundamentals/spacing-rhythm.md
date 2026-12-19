---json
{
 "id": "layout-spacing-rhythm",
 "title": "Spacing and rhythm: whitespace as grouping, pace and section structure",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Spacing is the primary grouping tool: smaller gaps inside groups, larger between. A short scale, reused, gives rhythm. Design systems agree on scales (Carbon, Atlassian); no study supports exact whitespace percentages or ratios, so ratios here are practice.",
 "directions": [],
 "patterns": ["landing-section", "article", "app-shell"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Carbon Design System - Spacing overview", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"},
  {"label": "Atlassian Design System - Spacing", "url": "https://atlassian.design/foundations/spacing", "tier": "primary"},
  {"label": "NN/g - Proximity Principle in Visual Design (2020-08-02)", "url": "https://www.nngroup.com/articles/gestalt-proximity/", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.12 Text Spacing, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 2.5.8 Target Size (Minimum), Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.8 Visual Presentation, Understanding (AAA)", "url": "https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Spacing does three jobs: it groups (proximity), it paces (rhythm) and it separates sections. Use one short scale and apply it by relationship, not by taste, so that equal relationships look equal and a reader can parse structure without borders.

## Concepts
- **Inside less than between.** Related items sit closer than unrelated ones (Atlassian; NN/g proximity). The ratio, not the absolute value, carries the grouping. A label 4 px from its field and 16 px from the previous field groups correctly; 12 and 12 does not.
- **A scale.** Carbon: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160 px; small steps for detail, 48 px and up to control layout density. Atlassian: 8 px base token, small (0 to 8), medium (12 to 24) and large (32 to 80) bands, large for page-level layout. Both discourage off-scale values and both let you step down at narrower widths (Carbon's example: 16 px at 1440 to 8 px at 768). Both are single-vendor choices; the agreement is on having a scale, not on the numbers.
- **Rhythm.** Repeated spacing creates predictable pace. Rows on one pitch, blocks on a few gaps. Rhythm lets the eye skip detail; a break in rhythm signals a boundary or an exception.
- **Whitespace as structure.** Macro space (between sections, around the page) paces and ranks; micro space (line height, paragraph gaps, padding) affects legibility. More space around an item also raises its rank.
- **Ownership.** Outer spacing belongs to the parent as `gap` or padding, not to a reusable child (`layout-ownership`). This keeps the same component correct in every context.
- **Reading comfort.** WCAG 1.4.8 (AAA) names about 80 characters per line, line spacing of at least 1.5 within paragraphs and paragraph gaps at least 1.5 times line spacing as a mechanism users must be able to get. 1.4.12 (AA) requires nothing break when users set line height 1.5, paragraph spacing 2, letter spacing 0.12 and word spacing 0.16 times the font size. Do not fix heights on text containers.

```
tight  : label  ->  field          4-8
related: field  ->  field          12-16
group  : group  ->  group          24-32
section: section -> section        48-96 (marketing/article), gap 24-32 (app screens)
```
Those bands are this library's practice, consistent with the scales above, not a study result.

## Evidence
- Observed, `anthropic-article`: body paragraphs about 25 px apart (one line height of 25.5 px); h2 about 50 px above and 25 px below, so it attaches to its paragraph; body 16.7 px on 25.5 px line height (1.53).
- Observed, `linear-changelog`: about 130 px between entries, about 85 px above subheads, about 20 px between paragraphs.
- Observed, `stripe-home`: airy marketing frame (about 130 px from nav to first line) around dense product fragments (9 to 11 px text, 25 px row pitch); spacing sets a different density per zone.
- Observed, `grafana-play`: about 8 px between panels, so tiles read as one surface.
- No study found that gives a whitespace percentage or an ideal ratio. NN/g's claims on whitespace in the pages opened are qualitative.

## Examples
Form: label to field 4 to 8, field to field 16, group to group 32. Card: padding p, internal gap p/2, outside gap controlled by the grid. Article: paragraph gap equal to one line height; heading above-gap twice its below-gap.

## Mistakes
- One gap value everywhere: nothing groups.
- Margins inside a reusable component, so it breaks beside a different parent.
- Padding in px on text boxes with fixed height; text spacing overrides clip it.
- Dense tap targets: under 24 px with less than 24 px clear circle fails 2.5.8.
- Off-scale values sprinkled to fix one screen (drift; see `layout-system-consistency`).

## Apply
1. Are all gaps on the project's token scale? Zero raw values?
2. Is every between-group gap at least 1.5 times the inside-group gap (practice)?
3. Does a heading have more space above than below?
4. Do repeated items share one pitch?
5. Do text containers avoid fixed heights, and survive the 1.4.12 values?
6. Does the line length of body text stay at or under about 80 characters (AAA, `ch`-based max-width)?
7. Does the section gap in app screens stay at gap-6 to gap-8 and in marketing pages use the section token (this library)?
8. Is outer spacing set by the parent?

## Limits
Scales differ by vendor; copy the relationship, not the numbers. Ratios are practice. Spacing needs a content reason to depart from the scale. See `layout-density` for how the scale compresses.

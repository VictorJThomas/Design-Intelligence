---json
{
 "id": "lp-full-bleed",
 "title": "Full bleed: bands that run edge to edge on a three-track page grid",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "Media or colour bands span the whole viewport while text keeps one column. Done with named grid lines, not 100vw or negative margins, so there is no scrollbar overflow. Text on media sits on an opaque panel that is measured for contrast.",
 "directions": [],
 "patterns": ["article", "landing-section", "hero"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-full-bleed.html", "tier": "internal"},
  {"label": "layout-advanced-composition (full bleed row: inner container with max width; 4.5:1 for text on image)", "url": "internal:knowledge/layout-composition/fundamentals/advanced-composition.md", "tier": "internal"},
  {"label": "layout-grid-fundamentals (line names form an area; subgrid in layout-grid-advanced)", "url": "internal:knowledge/layout-composition/grid/grid-fundamentals.md", "tier": "internal"},
  {"label": "MDN Subgrid (Baseline widely available since September 2023; last modified 2025-11-07; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Subgrid", "tier": "primary"},
  {"label": "Reference entries anthropic-home, superhuman-home, stripe-press, ai-in-design-report", "url": "internal:references/entries/anthropic-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["grid"],
  "responsive": ["reflow"],
  "references": ["anthropic-home", "superhuman-home", "stripe-press", "ai-in-design-report"],
  "library": [],
  "example": "knowledge/layout-composition/examples/lp-full-bleed.html"
}
}
---
## What
A page where most children sit in a 40 rem text column and some (images, colour bands) take the full width. A band that holds text hands its children back to the text column with subgrid.

## Why it works
The page sets the edges once. The wide element never needs to know the viewport: it spans `full`. Text keeps the measure whatever the screen, and the band changes rhythm and pace without breaking the left edge.

## Use when
- Immersion or a change of section: a photograph, a quote band, a colour block.
- Articles and marketing pages where text and media alternate.

## Avoid when
- Every section is bleed: nothing is the exception (see `layout-visual-composition`).
- Text must overlay a busy image: use an opaque panel (as here) or move the text out.
- App screens: panels, not bands (`lp-dashboard`).

## Structure
```
| gutter | content 40rem | gutter |       text
|<--------- full span ---------->|       bleed image / band
|<--------- full span ---------->|       band with text:
|        | content (subgrid)     |         children return to content
```
```css
.page{display:grid;row-gap:1.25rem;
  grid-template-columns:[full-start] minmax(1rem,1fr) [content-start] minmax(0,40rem)
                        [content-end] minmax(1rem,1fr) [full-end]}
.page>*{grid-column:content}
.page>.bleed{grid-column:full}
.band{display:grid;grid-template-columns:subgrid;padding-block:2.5rem}
.band>*{grid-column:content}
```
The gutter track is `minmax(1rem, 1fr)`, so the text never touches the edge at 320 px.

## Responsive
Reflow only: tracks change, nothing is removed. Bleed images may need a different crop on phones (`object-fit`, or a taller frame); keep the focal point inside the cropped region. Text keeps at least the 1 rem gutter.

## Accessibility
- Images carry alt text, or `aria-hidden` if decorative.
- Text over media sits on an opaque panel with at least 4.5:1 (3:1 for large text, WCAG 1.4.3). The example computes the ratio from computed colours.
- Do not rely on the image for information; the caption is real text.
- No horizontal scroll at 320 px (WCAG 1.4.10; see `layout-responsive-composition`).

## Mistakes
- `width: 100vw` with a negative margin: it includes the scrollbar and creates horizontal overflow.
- Band inner text at a different left edge from the body text.
- A caption that overlays the photo with no background.
- A bleed band with an `aspect-ratio` that crops the subject at 390 px.

## Alternatives
`lp-editorial` when only figures widen. A framed image in the column for ordinary photos. `lp-hero-split` for a hero.

## Directions
Tokens only: `--measure`, `--gutter`, band colours, band padding. Editorial: images meet the grid edge or bleed; one feature band per page. Expressive: one saturated band. Quiet and fintech: rarely; if used, flat neutral bands and no overlay text.

## Evidence
- Recorded in entries (captures not reopened): `anthropic-home` has a full-width illustration under a text-led opening, cropped to a tall frame at 390 px; `superhuman-home` a full-bleed photograph hero whose floating cards disappear at 390 px; `ai-in-design-report` flat colour blocks with a narrow text column.
- Observed in `layout-advanced-composition`: bleed with a column on `anthropic-home` and `ai-in-design-report`.
- Inferred only: the products' markup; grid lines versus other methods was not read.
- Example check, Chromium 160: every bleed element at left 0 and right `clientWidth` at six widths; with `grid-column: content` on bleeds the edge check failed; with the band's subgrid removed the text edge check failed.

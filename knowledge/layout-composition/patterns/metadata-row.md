---json
{
 "title": "Metadata row: inline values or label-value pairs that wrap without dangling separators",
 "summary": "Two forms of small facts under a title: an inline row of values separated by gap alone, and a definition list of label and value pairs in an auto-fit grid. Long values break, missing values are dropped or marked, and secondary text keeps 4.5:1.",
 "patterns": [
  "article",
  "documentation"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "WCAG 2.2 Understanding 1.4.3 Contrast (Minimum)",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.12 Text Spacing",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries pkg-go-dev-package, anthropic-article (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/pkg-go-dev-package.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "component",
  "models": [
   "flex",
   "grid"
  ],
  "responsive": [
   "wrap",
   "reflow"
  ],
  "references": [
   "pkg-go-dev-package",
   "anthropic-article"
  ],
  "library": [
   "badge"
  ],
  "example": "knowledge/layout-composition/examples/lp-metadata-row.html"
 },
 "id": "lp-metadata-row",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
Facts that qualify a title: author, date, read time, status, version, licence. Two shapes. Inline: a list of values. Labelled: a `dl` whose pairs sit in a grid.

## Why it works
Gap-only spacing has no separator glyphs, so a wrap never leaves a bar at the start or end of a line. A `dl` pair keeps label and value together (proximity) and `auto-fit` gives all pairs one width, so values line up in columns (`layout-alignment-proximity`).

## Use when
- Inline: two to five short facts under a title; the facts are self-explanatory ("6 min read").
- Labelled: values are ambiguous without a label (version, licence), or readers compare across records.

## Avoid when
- The facts are actions: use `lp-action-group`.
- Many attributes per record: use a `table`.
- A fact decides the item's state: use a `badge`, not grey text.

## Structure
```
Inline:   Maria Fernández   12 Dec 2026   6 min read   Draft      (wraps, left-aligned)
Labelled: Version     Published    Licence        Maintainer ...
          v2.14.0     1 Dec 2026   Apache-2.0...  ledger_rec...   (auto-fit columns)
```
```css
.meta{display:flex;flex-wrap:wrap;gap:.125rem 1rem;list-style:none;color:var(--muted)}
.meta > li{min-inline-size:0;overflow-wrap:anywhere}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:.75rem 1.5rem}
.facts > div{min-inline-size:0}
.facts dd{margin:0;overflow-wrap:anywhere}
```

## Responsive
Wrap and reflow; no breakpoint. Inline items wrap by whole item. Labelled pairs reflow from several columns to one by `auto-fit` as the container narrows, with a `10rem` minimum. An unbroken value (an ID or URL) needs `overflow-wrap: anywhere` and `min-inline-size: 0` on the pair, or it widens the grid (`layout-flex-sizing`).

## Accessibility
- Use `dl`, `dt`, `dd` for pairs and `time` with `datetime` for dates.
- A list of values gets `aria-label`.
- Muted text still needs 4.5:1 (1.4.3). The example computes the ratio from the real colours: muted text over its card background.
- Do not put a fact only in a tooltip or a colour.
- At 200% text nothing may be cut (1.4.12 spirit): values wrap.

## Mistakes
- A pipe or dot separator in `::before`: after a wrap it starts a line. Use gap, or a separator only where wrapping is impossible.
- Showing "—" for every missing value, so the row is mostly dashes. Inline: omit the item. Labelled: keep the label and write "Not available" when absence is information.
- Different value order per record.
- Truncating an ID with an ellipsis when the reader needs to copy it.
- Fixed columns that push a long value outside the card: in the example, removing the break rules made the unbroken string overflow at 320px.

## Alternatives
`badge` for state, `table` for comparison, `lp-page-header` for the title with actions, `lp-card-anatomy` footer for one or two facts.

## Directions
Tokens only. `quiet`: 13px muted text, one grey step below primary. `editorial`: plain text categories, hairline rules between pairs; no chips. `fintech`: tabular figures, currency once, status with dot and word. `expressive`: larger type, label above value, few facts.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-metadata-row.html`; checks cover containment, wrapped-line start edge, no generated separators, `dt` above `dd`, equal cell width, computed contrast and 200% text (Chromium, 2026-12-18). Observed in the `pkg-go-dev-package` entry: one row of label and value pairs divided by vertical bars, wrapping onto four lines at 390px, the case this pattern avoids by using gap (entry text, capture not reopened; how the bars are made is unknown). Observed in `anthropic-article`: metadata as ruled label-value rows, stacked as two ruled rows at 390px.

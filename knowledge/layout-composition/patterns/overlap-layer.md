---json
{
 "title": "Overlap layer: grid stacking for captions, absolute corners for badges",
 "summary": "Two ways to put one thing over another. Grid stacking puts a caption over an image so the box grows with the text. Absolute positioning with logical insets puts a badge on a corner of a fixed-size box. Covers contrast, containment and stacking context.",
 "patterns": [
  "gallery",
  "hero"
 ],
 "stance": "adopt-selectively",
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
   "label": "Reference entries mercury-demo, githubstatus, excalidraw-canvas (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/mercury-demo.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "overlay",
  "models": [
   "grid",
   "positioning"
  ],
  "responsive": [
   "reflow"
  ],
  "references": [
   "mercury-demo",
   "githubstatus",
   "excalidraw-canvas"
  ],
  "library": [
   "badge",
   "icon-button"
  ],
  "example": "knowledge/layout-composition/examples/lp-overlap-layer.html"
 },
 "id": "lp-overlap-layer",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
Intentional overlap. A: a caption over the lower part of an image. B: a count or status dot on the corner of an avatar or icon button.

## Why it works
In A both children share one grid cell (`grid-area: 1 / 1`), so the cell is as tall as the taller child: a long caption grows the box instead of overflowing it. In B the box has a fixed size, so an absolutely positioned badge cannot change it. Each technique keeps the overlap from altering the layout around it (`layout-advanced-composition`).

## Use when
- A: text must sit on a picture and the picture is not informational at that spot.
- B: a small marker qualifies a fixed-size object (unread count, online status).

## Avoid when
- The overlap covers content, links or the subject of the image.
- Text needs to be read at length: put it beside or below the image.
- You want an offset card in a section: that is a layout, not a layer (`lp-bento`, `lp-hero-split`).

## Structure
```
A: ┌──────────────────────────┐      B:   (MF)③
   │ image                    │            avatar 3rem, badge top-right
   │▓▓ caption on a scrim ▓▓▓▓│
   └──────────────────────────┘
```
```css
.stack{display:grid;isolation:isolate;overflow:hidden}
.stack > *{grid-area:1 / 1}
.stack > .pic{inline-size:100%;min-block-size:12rem;block-size:100%;object-fit:cover}
.stack > .cap{align-self:end;background:rgb(0 0 0 / .72);color:#fff;overflow-wrap:anywhere}
.has-badge{position:relative;inline-size:3rem;block-size:3rem}
.badge{position:absolute;inset-block-start:-.25rem;inset-inline-end:-.25rem;min-inline-size:1.25rem;white-space:nowrap}
```

## Responsive
Reflow only: A scales with its container, and its height follows the caption length, so no query. B is a fixed size at every width. Keep badges inside the viewport at the edge of a narrow screen; the example checks their rectangles. At 200% text the caption grows the box and stays inside it.

## Accessibility
- Text over an image needs 4.5:1 for normal text (1.4.3) against what is behind it. WCAG gives no single worst-case rule, so the example uses a solid 72% black scrim and computes the ratio over a white pixel: 9.3:1 by its measure. A gradient scrim needs sampling at the text's position.
- Badges: give the count an `aria-label` ("more than 99 unread"); status dots need `role="img"` and a name; never colour alone.
- Overlays must not cover focusable content. Text spacing overrides must not clip the caption (1.4.12).
- `isolation: isolate` keeps `z-index` local.

## Mistakes
- Caption in `position: absolute` over a box with a fixed height: long captions overflow. In the example, switching to that made the caption leave its box at 320px.
- Physical offsets (`right`) in a right-to-left page.
- Badge text without `white-space: nowrap`: "99+" wraps.
- Contrast checked on the mean image colour, not the worst.
- Global `z-index` values.

## Alternatives
Caption below the image (`lp-card-anatomy`), image and text side by side (`lp-media-object`, `lp-feature-split`), floating tool islands for canvas apps (fixed corners).

## Directions
Tokens only. `quiet`: little overlap; badges neutral unless action is needed. `editorial`: images bleed and carry captions on rules, not scrims. `fintech`: status dot always with a word nearby. `expressive`: larger radii, one feature surface; keep status off it.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-overlap-layer.html`; checks cover caption containment and growth, bottom pinning, computed contrast, badge size, corner position and hit-test, 99+ fit, viewport containment, isolation and 200% text (Chromium, 2026-12-18). Observed in entries, not reopened: `mercury-demo` has a floating onboarding checklist overlapping the right card; `githubstatus` has a green banner overlapping the bottom of an illustration; `excalidraw-canvas` floats control islands about 16px from the canvas corners. None of the entries says how the overlap is built; do not infer positioning.

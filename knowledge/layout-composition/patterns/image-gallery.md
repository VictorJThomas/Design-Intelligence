---json
{
 "id": "lp-image-gallery",
 "title": "Image gallery: fixed-ratio frames, cover fit, captions on shared rows",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "Photos of mixed shapes in a grid of identical frames. Every frame has one aspect ratio, images cover it, captions line up through subgrid, and order is DOM order. A failed image keeps its slot. Native masonry is not usable yet, so the uniform grid is the default.",
 "directions": [],
 "patterns": ["gallery"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-image-gallery.html", "tier": "internal"},
  {"label": "layout-grid-advanced (subgrid; dense packing; grid-lanes limited availability as of 2026-12-18)", "url": "internal:knowledge/layout-composition/grid/grid-advanced.md", "tier": "internal"},
  {"label": "layout-grid-fundamentals (images and aspect-ratio boxes in grid cells, measured)", "url": "internal:knowledge/layout-composition/grid/grid-fundamentals.md", "tier": "internal"},
  {"label": "layout-responsive-composition (reserve image space with width and height or aspect-ratio)", "url": "internal:knowledge/layout-composition/responsive/responsive-composition.md", "tier": "internal"},
  {"label": "Reference entries pudding-home, anthropic-home, raycast-store-attio, stripe-press", "url": "internal:references/entries/pudding-home.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "collection",
  "models": ["grid"],
  "responsive": ["reflow"],
  "references": ["pudding-home", "anthropic-home", "raycast-store-attio"],
  "library": ["skeleton"],
  "example": "knowledge/layout-composition/examples/lp-image-gallery.html"
}
}
---
## What
A collection where the image is the content: a frame, an optional caption. Sources vary in ratio (landscape, portrait, panorama); the frames do not.

## Why it works
One frame ratio gives straight rows and columns whatever the photos; `object-fit: cover` crops to it. Width and height attributes reserve space, so nothing shifts while images load. The grid, not the image, decides sizes.

## Use when
- Photos, screenshots or thumbnails to scan and open.
- Ratios vary and a tidy edge matters more than showing every pixel.

## Avoid when
- Cropping destroys meaning (charts, documents, product shots): use contain with a neutral fill, or a list with larger images.
- Items have text bodies: `lp-card-collection`.
- Many images of very different heights where a ragged edge is acceptable: native grid-lanes (masonry) is limited availability (MDN, read in `layout-grid-advanced`, 2026-12-18); use it only inside `@supports` over this grid.

## Structure
```
auto-fill, 10rem min:  [4:3][4:3][4:3][4:3] ...
tile = frame (row 1) + caption (row 2, optional), rows shared by subgrid
```
```css
.gallery{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,10rem),1fr))}
.tile{display:grid;grid-row:span 2;grid-template-rows:subgrid;row-gap:.375rem;min-inline-size:0}
.frame{display:block;aspect-ratio:4/3;overflow:hidden}
.frame img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.tile figcaption{overflow-wrap:anywhere}
```
Give every `img` `width`, `height` and `alt`. A tile without a caption omits `figcaption`; the row still exists.

## Responsive
Reflow by the container's width; 2 columns at 390 px, 1 at 320 px with a 10 rem minimum. The ratio stays; crop moves with the box, so set `object-position` for subjects near an edge. A "view" action opens the full image; showing it in a dialog is `lp-dialog-body`.

## Accessibility
- Meaningful alt text on each image; decorative images empty alt.
- Each frame is a link or button with a visible focus ring and the caption as its name when useful.
- Source order is the visual order; no dense packing.
- A failed image keeps the box and says so (role="img" with a name).

## Mistakes
- Fixed frame heights with `width: auto`: portraits are tiny.
- No dimensions on `img`: layout shift.
- Letting a 3000 px panorama set the row height.
- Caption overflow from an unbroken file name (use `overflow-wrap: anywhere`).
- Dense packing or masonry polyfills that reorder focus.

## Alternatives
`lp-card-collection`, `lp-media-object`, `lp-bento` for curated sets. Native masonry only as an enhancement.

## Directions
Tokens only: `--tile-min`, `--gap`, frame radius, caption size. Editorial: square corners, images meet the edge, larger frames. Expressive: bigger radius, fewer columns. Quiet: hairline frames, small captions. Fintech: rare; documents shown with contain.

## Evidence
- Observed, `pudding-home` desktop capture (opened): a three-column grid of equal tiles, each a colour field around a screenshot (portrait and landscape artwork inside equal frames), title and one grey line below; entry notes one column of 358 px tiles at 390 px.
- Recorded in `anthropic-home` (not reopened): a row of tall collage tiles as the story index; `raycast-store-attio` a screenshot strip. Neither was checked for aspect-ratio handling.
- Inferred only: the products' CSS. No reference was found that uses a uniform-ratio frame for user photos.
- Example check, Chromium 160: all frames 4:3 while natural ratios span 0.64 to 3.75; with `aspect-ratio` removed the ratio check failed (down to 0.64 and 12.5); with subgrid removed the caption alignment check failed at 390 and 768 px.

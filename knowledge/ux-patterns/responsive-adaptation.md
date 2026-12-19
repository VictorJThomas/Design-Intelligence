---json
{
 "updated": "2026-12-18",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "app-shell",
  "sidebar-navigation"
 ],
 "id": "ux-responsive-adaptation",
 "title": "Responsive adaptation",
 "kind": "ux-pattern",
 "horizon": "recommendation",
 "summary": "Adapt components to the width they receive with container queries, keep type fluid but zoomable, and choose navigation by link count and width. The report's breakpoint blueprint is a synthesis; the evidence and procedures are in the layout-composition responsive files.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "CSS Conditional Rules 5, Container queries (W3C Working Draft, 2025-10-30)",
   "url": "https://www.w3.org/TR/css-conditional-5/#container-queries",
   "tier": "primary"
  },
  {
   "label": "MDN, container-type (Baseline widely available, since February 2023; read 2026-12-18)",
   "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Failure F94, viewport units for text",
   "url": "https://www.w3.org/WAI/WCAG22/Techniques/failures/F94",
   "tier": "primary"
  },
  {
   "label": "NN/g, Hamburger Menus and Hidden Navigation Hurt UX Metrics (2016-06-26)",
   "url": "https://www.nngroup.com/articles/hamburger-menus/",
   "tier": "primary"
  },
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  }
 ]
}
---
## Claim
Cards and panels should adapt to their container, not only to the viewport, because a collapsible sidebar changes the width a component receives while the viewport stays the same. Page structure still follows the viewport.

## Evidence
- Container queries select the nearest ancestor size container; they are Baseline widely available since February 2023 (MDN). The element with `container-type` cannot be styled by its own query (css-conditional-5).
- WCAG 1.4.10 asks for content without two-dimensional scrolling at 320 CSS px wide, which is 1280px at 400% zoom. 200% text resizing is a separate criterion, 1.4.4. F94 fails text sized mainly with viewport units; we measured `clamp(1rem, 1rem + 1vw, 2rem)` growing 1.56x at 200% zoom and `2vw` growing 1.00x.
- NN/g (179 users, six sites, 2016): hidden navigation lowered content discoverability by more than 20%; with four or fewer top-level links show them on a phone, and avoid hidden navigation on desktop.
- The report's blueprint (under 640px bottom bar or drawer, 640-1024px icon rail, 1024px and over desktop, about 1200px content width) is a synthesis with no primary source. Its former secondary sources were not opened and are dropped here.

## Apply
- Put `container-type: inline-size` on a wrapper and style descendants with `@container`; give the wrapper a width from its parent.
- Use `clamp()` with a `rem` term and `rem` bounds; check the page at 200% zoom.
- Test at 320px width for reflow (1.4.10) and separately at 200% text size (1.4.4).
- Show primary navigation when there are four or fewer links; below 640px use a bar or drawer otherwise; use viewport queries for shell changes at 640, 768, 1024, 1280 and 1536.
- Keep targets at least 24x24 CSS px (see `a11y-target-size`).
- For the mechanisms, procedures and checks see `layout-responsive-composition`, `layout-container-queries`, `layout-breakpoints` and `layout-adaptive-transformations`.

## Limits
- The icon-rail width and the drawer threshold have no primary source; derive them from content (`layout-breakpoints`).
- NN/g figures are from 2016 and did not test visible-only navigation on phones.
- Measurements are from one engine (Chromium 160); Safari and Firefox were not tested.

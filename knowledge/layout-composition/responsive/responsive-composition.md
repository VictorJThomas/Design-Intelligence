---json
{
 "id": "layout-responsive-composition",
 "title": "Responsive composition: transform the layout, do not shrink it",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Responsive design changes what is shown, in which order and in which layout model as space changes. Covers cascade direction, fluid sizes, type and spacing, viewport units, safe areas, wide screens, images, overflow, source order and WCAG reflow.",
 "directions": [],
 "patterns": ["app-shell", "sidebar-navigation", "data-table"],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  { "label": "MDN, Responsive design (last modified 2026-11-30)", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design", "tier": "primary" },
  { "label": "NN/g, Mobile-First Design: Think Beyond Mobile (2016-07-24)", "url": "https://www.nngroup.com/articles/mobile-first-not-mobile-only/", "tier": "primary" },
  { "label": "Primer, Layout foundations", "url": "https://primer.style/foundations/layout", "tier": "primary" },
  { "label": "Android Developers, Use window size classes", "url": "https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 1.4.10 Reflow", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 1.4.4 Resize Text", "url": "https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html", "tier": "primary" },
  { "label": "WCAG 2.2 Failure F94, viewport units for text", "url": "https://www.w3.org/WAI/WCAG22/Techniques/failures/F94", "tier": "primary" },
  { "label": "CSS Values 4, viewport-relative lengths", "url": "https://www.w3.org/TR/css-values-4/#viewport-relative-lengths", "tier": "primary" },
  { "label": "web.dev, The large, small, and dynamic viewport units", "url": "https://web.dev/blog/viewport-units", "tier": "primary" },
  { "label": "MDN, env() (Baseline widely available, since January 2020; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/env", "tier": "primary" },
  { "label": "WebKit, Designing Websites for iPhone X (2017-09-22)", "url": "https://webkit.org/blog/7929/designing-websites-for-iphone-x/", "tier": "primary" },
  { "label": "web.dev, Optimize Cumulative Layout Shift (updated 2025-02-07)", "url": "https://web.dev/articles/optimize-cls", "tier": "primary" },
  { "label": "MDN, Responsive images", "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images", "tier": "primary" },
  { "label": "Chrome Developers, Keyboard focusable scrollers", "url": "https://developer.chrome.com/blog/keyboard-focusable-scrollers", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 1.3.2 Meaningful Sequence", "url": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 2.4.3 Focus Order", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html", "tier": "primary" },
  { "label": "MDN, reading-flow (last modified 2026-11-10)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/reading-flow", "tier": "primary" },
  { "label": "Chrome Developers, reading-flow (2025-05-01)", "url": "https://developer.chrome.com/blog/reading-flow", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim
A responsive interface is one composition with several arrangements, each chosen for the space and input it has. Shrinking a desktop layout, or stretching a phone layout, fails because relationships (what leads, what groups, what is dropped) change with space. Decide the arrangement per size; let fluid sizing handle only the space between decisions.

## Concepts
**Cascade direction.** Mobile-first means base rules with no query describe the narrowest arrangement, and `min-width` queries add. Desktop-first means base rules describe the wide arrangement and `max-width` queries undo it. Mobile-first usually needs less overriding, because a one-column flow is the default behaviour of block layout. It also forces a priority order: whatever sits in the base DOM order is what a narrow user meets first. MDN describes the mobile-first approach this way. NN/g warns that mobile-first must not become mobile-only: patterns ported from the phone, such as hidden navigation, performed worse on desktop. Primer no longer ties its breakpoints to a `min-width` cascade. Android's guidance is to optimise the expanded layout first, then the medium one. Practice here: write the base for the narrowest width, then design each wider arrangement on purpose, not by letting the base stretch.

**Fluid versus fixed.** Fluid sizing (`fr`, `%`, `minmax()`, `flex`, intrinsic keywords) absorbs small changes in space. Fixed sizes (a 240px rail, a 48px icon) hold what must not change. A layout needs both: fluid regions between fixed anchors. A change that fluid sizing cannot absorb is a breakpoint (`layout-breakpoints`) or a container query (`layout-container-queries`).

**Responsive type.** A size set from viewport units alone does not respond to zoom or text-size settings; WCAG failure F94 names viewport units used as the main way to size text. Measured in Chromium (below): `2vw` text grows 1.00x when the user zooms to 200%, while `clamp(1rem, 1rem + 1vw, 2rem)` grows 1.56x. Only rem-only text grows 2.00x. The rem term lets the user's setting scale the size; the `vw` term is the fluid part. Keep the `vw` term small, keep minimum and maximum in `rem`, and check type at 200% zoom.

**Responsive spacing.** Spacing follows the same rule: tokens in `rem`, stepped at the same viewport changes as the layout, or a bounded `clamp()`. Section rhythm is in `layout-spacing-rhythm`.

**Viewport units on mobile.** `100vh` equals the large viewport, which assumes browser toolbars are retracted, so a `100vh` element can extend past the visible area on load. `svh` assumes toolbars expanded, `lvh` retracted, `dvh` follows them and is throttled (not 60fps). The on-screen keyboard does not change these units by default. For a hero or shell that must fit on first view, use `svh`; for a panel pinned to the visible area, `dvh`.

**Safe areas.** Without `viewport-fit=cover` Safari insets content automatically. With it the page runs to the screen edge, so fixed bars need `env(safe-area-inset-*)`, with a fallback value and `max()` to keep a minimum margin.

**Orientation and short heights.** Android classifies width and height separately: a phone in landscape is often medium width but compact height (under 480dp), where two panes are impractical. Treat low height as a second axis: no tall sticky headers, no full-height hero.

**Wide screens.** Extra width should add columns or margin, not longer lines. WCAG C20 (advisory) points to lines averaging 80 characters or less. Primer caps full-page layouts at 1280px. Past the cap: centre the measure, add a supporting column, or add grid columns.

**Images.** Reserve space before load: `width` and `height` attributes with `height: auto`, or `aspect-ratio`. `sizes` tells the browser the slot width before CSS is known; it takes lengths, not percentages. Keep one aspect ratio across a `srcset`.

**Overflow.** Content that must be wider than the viewport belongs in a scroll container, not the page. Chrome 132 makes scrollers without focusable children keyboard focusable; for older browsers add `tabindex="0"`. Show that more exists (a cut-off edge, per NN/g).

**Source order.** A visual order that differs from DOM order is allowed by WCAG 1.3.2 only if meaning survives, and 2.4.3 requires focus order to preserve meaning and operability. `reading-flow` (Chrome 137) aligns focus order with visual order in flex and grid containers; MDN lists it as limited availability and experimental.

**Reflow (1.4.10).** At 320 CSS px wide (256 tall for horizontal text) content must work without two-dimensional scrolling. Exceptions: parts that need two-dimensional layout, such as data tables, maps, video, and toolbars that stay in view. Only that part is excepted; its headings, search and pagination must still reflow.

## Evidence
Sources above. Measured here, Chromium 160.0.8195.19, Playwright, 2026-12-18: base 1280px viewport and 16px root versus 200% zoom (640px viewport, result doubled). `2vw`: 25.6px to 25.6px. `clamp(1rem,2vw,2rem)`: 25.6 to 32. `clamp(1rem,1rem + 1vw,2rem)`: 28.8 to 44.8. Any size that depends on viewport width grows less than 2x under zoom, because zoom narrows the viewport. A Tab keypress focused an `overflow:auto` div with only text children. Not measured: real mobile toolbars (desktop Chromium has none); Safari behaviour.

## Examples
Recipes live in the pattern catalog: `lp-app-shell`, `lp-content-sidebar`, `lp-table-overflow`, `lp-card-collection`. Decisions between arrangements: `layout-adaptive-transformations`.

## Mistakes
- Hiding a desktop sidebar below a width and giving nothing in its place.
- Sizing text in `vw` only.
- `height: 100vh` shells on phones.
- Letting a 1,600px screen show 200-character lines.
- Fixed bars under a notch or home indicator.
- Page-level horizontal scroll caused by one wide child.
- Reordering with `order` while leaving DOM order wrong for keyboard users.

## Apply
1. The base styles (no query) describe the narrowest arrangement. Yes or no.
2. Each wider arrangement was designed on purpose and states what it adds. Yes or no.
3. No font size uses a viewport unit without a `rem` term. Yes or no.
4. Type bounds are in `rem`, and the page was read at 200% zoom. Yes or no.
5. Full-height regions use `svh` or `dvh`, not `vh`. Yes or no.
6. Fixed or sticky bars at screen edges include `env(safe-area-inset-*)`. Yes or no.
7. No text column exceeds 80 characters on average at 1920px. Yes or no.
8. Every `img` has dimensions or `aspect-ratio`. Yes or no.
9. At 320px wide there is no page-level horizontal scroll, except inside a table, map or similar. Yes or no.
10. Each scroll container is keyboard reachable and shows that more exists. Yes or no.
11. Where visual order differs from DOM order, tab order was checked at each size. Yes or no.

## Limits
Primary guidance on Apple's layout and size classes was not readable (the HIG page returned no body text), and Material 3's own pages returned 404; Android's page states that its classes map to Material's. Safari viewport-unit behaviour is from vendor text, not tested. The zoom numbers are one engine's computed values. A mandatory 2x rule for fluid type is not in the standard; the F94 text only condemns viewport units as the primary means.

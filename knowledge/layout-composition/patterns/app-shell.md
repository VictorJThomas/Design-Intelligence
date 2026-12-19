---json
{
 "id": "lp-app-shell",
 "title": "App shell: navigation column, sticky top bar, one scrolling main",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "The frame of a signed-in product. A navigation column beside one main region that holds the task, with a sticky top bar. The column steps from full sidebar to icon rail to a collapsed menu. Shows what each step owns, and the nested-grid minimum-size trap found while building it.",
 "directions": [],
 "patterns": ["app-shell", "sidebar-navigation", "header-toolbar"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-app-shell.html", "tier": "internal"},
  {"label": "layout-adaptive-transformations (sidebar and navigation rows; NN/g hidden-navigation costs)", "url": "internal:knowledge/layout-composition/responsive/adaptive-transformations.md", "tier": "internal"},
  {"label": "Case study: analytics dashboards (Grafana nav 320 px, Mercury sticky 220 px sidebar; Verified from layout.json)", "url": "internal:knowledge/layout-composition/case-studies/analytics-dashboards.md", "tier": "internal"},
  {"label": "Reference entries grafana-play, github-issues-list, mercury-demo, excalidraw-canvas (captured 2026-12-16 to 18)", "url": "internal:references/entries/grafana-play.json", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum), updated 2026-06-15", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html", "tier": "primary"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid", "positioning"],
  "responsive": ["reflow", "collapse"],
  "references": ["grafana-play", "github-issues-list", "mercury-demo", "excalidraw-canvas"],
  "library": ["app-shell", "drawer", "icon-button"],
  "example": "knowledge/layout-composition/examples/lp-app-shell.html"
 }
}
---
## What
A two-column page frame: a navigation column and a body that holds a sticky top bar and the main region. Nothing else is persistent. The page scrolls; the column and the bar stay.

## Why it works
Destinations are recognised, not recalled, so a stable map beats a menu opened on demand (`layout-composition-levels`). One region scrolls, so the user always knows what moves. The shell is container-first: its widths are fixed, the content adapts to the slot.

## Use when
- Three or more top-level areas that people switch between in one session.
- Work happens in one main region that needs most of the width.

## Avoid when
- A single-task flow (checkout, sign-up): navigation distracts. Use `lp-split-screen` or a plain header.
- Reading or marketing pages: use `lp-page-header` and `lp-editorial`.
- Fewer than three destinations: top tabs in the page header do the job.

## Structure
```
>= 1024        768-1023       < 768
+----+------+  +--+-------+   +-----------+
|nav | top  |  |r | top   |   | brand [M] |  M = Menu button
|    +------+  |a +-------+   +-----------+
|    | main |  |i | main  |   | top       |
|    |      |  |l |       |   | main      |
+----+------+  +--+-------+   +-----------+
```
```css
.shell{display:grid;grid-template-columns:minmax(0,1fr);min-block-size:100dvh}
.body{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr;min-inline-size:0}
.top{position:sticky;inset-block-start:0}
html{scroll-padding-block-start:calc(var(--top-h) + .5rem)}
@media (min-width:768px){
  .shell{grid-template-columns:3.5rem minmax(0,1fr)}   /* rail */
  .side{position:sticky;inset-block-start:0;block-size:100dvh;overflow:auto}
}
@media (min-width:1024px){ .shell{grid-template-columns:15rem minmax(0,1fr)} }
```
Labels are visually hidden in the rail, never removed.

## Responsive
Collapse, then reflow, by viewport, because the shell is page chrome (`layout-breakpoints`). Below 768 px the column becomes a bar with a labelled Menu button (`aria-expanded`); 768 to 1023 px an icon rail; from 1024 px a 15 rem sidebar. The main region never changes arrangement because of the shell: its own patterns respond to their container (`layout-container-queries`).

## Accessibility
- `nav` landmark with a label; skip link first; nav before main in the DOM.
- Collapsed items are `display: none`, so they are not focusable while closed.
- `scroll-padding` equal to the top bar height keeps focused controls out from under it (WCAG 2.4.11).
- Rail icons are `aria-hidden`; the visually hidden label is the name.

## Mistakes
- `.body` left with an implicit `auto` column: a nowrap breadcrumb made the page 763 px wide at 320 px. Found by the example's own check. Nested grids need `minmax(0, 1fr)` too.
- `height: 100vh` on the shell (use `dvh` or `min-block-size`).
- Hamburger on desktop; NN/g found hidden navigation costs discoverability (`layout-adaptive-transformations`).
- A sticky aside with `overflow: hidden` ancestors (`layout-flex-advanced`).

## Alternatives
Top navigation only (`lp-nav-bar`) for few destinations. `lp-multi-panel` when the shell also holds list and detail panes. `lp-sticky-region` for the sticky rules.

## Directions
Tokens only: widths (`--nav-w`, `--rail-w`, `--top-h`), `--radius`, line colours. Quiet: chrome on the canvas colour, 1px lines, compact 36px rows. Fintech: same structure, a stronger rule under the top bar, medium rows. Editorial and expressive rarely use a shell; if they do, widen `--gutter`, keep structure. A direction never moves the nav.

## Evidence
- Observed, `grafana-play` (capture opened): a docked left navigation, a top bar with breadcrumb and search, and an inset content panel at 1440 px. The `layout.json` figures (nav container 320 px, 48 px top bar) are Verified in `case-layout-analytics-dashboards`. Its entry records the rail collapsing to a hamburger at 390 px.
- Observed, `mercury-demo` (capture opened at 390 px): the rail is a hamburger; the top bar keeps search and actions. Mercury's sticky 220 px sidebar is Verified in the case study.
- Inferred: which model each product uses; widths are measured, authored rules were not read.
- Example check, Chromium 160: nav widths 56 and 240 px at the steps; sticky top bar and sidebar stay at 0 after a 400 px scroll; with `position: static` on the sidebar the check failed at 768 to 1920 px.

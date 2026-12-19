---json
{
 "title": "Navigation bar: one row, two rows, then a labelled menu, by container width",
 "summary": "A primary navigation bar that shows every link on one row when it fits, wraps links under the brand row in the middle, and collapses behind a labelled menu button on narrow containers, while keeping the current page visible.",
 "patterns": [
  "sidebar-navigation",
  "header-toolbar",
  "app-shell"
 ],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {
   "label": "WAI-ARIA APG, Disclosure pattern",
   "url": "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 2.5.8 Target Size (Minimum), page updated 16 Nov 2026",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries airbnb-home, github-issues-list, mercury-demo, radix-dialog-docs (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/airbnb-home.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "component",
  "models": [
   "grid",
   "flex",
   "container-query"
  ],
  "responsive": [
   "reflow",
   "wrap",
   "collapse",
   "relocate"
  ],
  "references": [
   "airbnb-home",
   "github-issues-list",
   "mercury-demo",
   "radix-dialog-docs"
  ],
  "library": [
   "tabs",
   "dropdown-menu",
   "drawer",
   "app-shell"
  ],
  "example": "knowledge/layout-composition/examples/lp-nav-bar.html"
 },
 "id": "lp-nav-bar",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
A horizontal bar with brand, primary links and tools (search, account). Its arrangement follows the width of its own container: wide, one row; middle, links on a second row; narrow, links behind a Menu button that names the current page in the bar.

## Why it works
Links stay visible while they fit, so nothing is hidden for free. Hiding has measured costs: `layout-adaptive-transformations` records NN/g's 2016 finding that hidden navigation lowered discoverability and that, on mobile, four or fewer links should stay visible. The bar therefore collapses late, and only after the links stop fitting.

## Use when
- Five to nine top-level destinations of similar weight.
- A marketing site or a small product without a persistent sidebar.

## Avoid when
- Many destinations or deep hierarchy: use the `app-shell` sidebar (`lp-app-shell`).
- Four links or fewer on a phone: show them; skip the menu.
- Switching views of one object: use `tabs`.

## Structure
```
>= 64rem  [Brand] [Overview Payments Cards ... Settings]        [tools]
48-64rem  [Brand]                                               [tools]
          [Overview Payments Cards ... (wraps to more rows)]
< 48rem   [Brand] Payments(current)                  [tools] [Menu]
          (open) vertical list, one link per line
```
```css
.nav-host{container:nav / inline-size}
.bar{display:grid;grid-template-columns:minmax(0,auto) minmax(0,1fr) minmax(0,auto);
  grid-template-areas:"brand current tools" "links links links"}
.links{display:flex;flex-wrap:wrap;gap:.25rem}
@container nav (inline-size < 48rem){
  .links{display:none}                         /* not focusable while closed */
  .nav-host[data-open] .links{display:flex;flex-direction:column;flex-wrap:nowrap}
  .menu-btn{display:inline-flex}
}
@container nav (inline-size < 26rem){        /* current-page label gets its own row, wraps by word */
  .bar{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"brand tools" "current current" "links links"}
}
@container nav (inline-size >= 64rem){
  .bar{grid-template-areas:"brand links tools"} .links{flex-wrap:nowrap}
}
```
The Menu button toggles `data-open` and sets `aria-expanded`. Escape closes it and returns focus.

## Responsive
- Reflow to one row at container 64rem (1024px): library value for a persistent layout.
- Wrap under the brand row between 48rem and 64rem: links break by whole item. Trigger is the longest label; with the 35-character label at 768px the last link wrapped alone.
- Collapse below 48rem (768px). Container query on the header, so a bar inside a narrower frame collapses on its own width.
- Below 26rem (416px) the current-page label moves to its own row and wraps by word. A one-row label with ellipsis showed "Paym..." at 320px; with `overflow-wrap:anywhere` it broke mid-word ("Paymen/ts").

## Accessibility
- The Menu button is a disclosure: name, `aria-expanded`, `aria-controls` (APG disclosure pattern). Links are in a `nav` with a label.
- `aria-current="page"` plus a non-colour mark (weight and underline bar).
- Collapsed links use `display:none`, so they leave the tab order.
- Targets at least 24px; the example links are 40px. Long labels wrap with `overflow-wrap:anywhere`.
- At 200% text the bar still fits at 320px: brand wraps, tools wrap.

## Mistakes
- A hamburger on wide screens (`layout-adaptive-transformations`).
- Viewport query on a bar that lives in a resizable frame.
- Ellipsis on link or current-page labels: the unique part is often at the end.

## Alternatives
`lp-app-shell` (sidebar or rail), `tabs` for views, an overflow `dropdown-menu` when four or five links must stay visible and the rest can go. Bottom tab bar on phones for three to five destinations.

## Directions
Tokens only. `quiet`: chrome shares the canvas colour, small text, underline for current. `editorial`: sans for navigation, rule below the bar, text current marker. `fintech`: 36px links, current page also named in a breadcrumb. `expressive`: pill links, 42px targets, bottom bar on phones is the common choice (other pattern).

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-nav-bar.html` checks the mode at each width, hidden links when closed, button name and state, open-menu geometry, one current page, a clipping check on the current-page label with the short and the long label, and 200% text (Chromium, 2026-12-18). Observed in the `airbnb-home` capture at 390px (opened): a fixed bottom bar with three labelled items, and category chips clipped at the right edge as a scroll cue. Observed in `github-issues-list` at 390px (opened): Code and Issues tabs, then a More menu. Observed in the entries, not reopened: `mercury-demo` rail becomes a hamburger at 390px; `radix-dialog-docs` sidebar moves behind a menu icon. None of them says how the collapse is built; do not infer container versus viewport query. NN/g figures are 2016 and from six sites.

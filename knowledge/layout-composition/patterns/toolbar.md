---json
{
 "title": "Toolbar: grouped controls on one line, end group pushed, groups wrap whole",
 "summary": "A row of tools split into groups. Groups keep their members together, the end group is pushed to the inline end with an auto margin, long labels wrap, selection adds a group without moving the others, and role toolbar is used only with arrow-key navigation.",
 "patterns": [
  "header-toolbar",
  "filters",
  "data-table"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "WAI-ARIA APG, Toolbar pattern (no date shown, copyright 2026)",
   "url": "https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/",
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
   "label": "Reference entries github-issues-list, grafana-play, excalidraw-canvas, mercury-demo (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/github-issues-list.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "component",
  "models": [
   "flex"
  ],
  "responsive": [
   "wrap",
   "collapse"
  ],
  "references": [
   "github-issues-list",
   "grafana-play",
   "excalidraw-canvas",
   "mercury-demo"
  ],
  "library": [
   "button",
   "icon-button",
   "input",
   "dropdown-menu",
   "filter-bar",
   "tabs"
  ],
  "example": "knowledge/layout-composition/examples/lp-toolbar.html"
 },
 "id": "lp-toolbar",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
A strip of related controls above a list, table or canvas: search, filters, view toggles, bulk actions, export. Controls form groups; one group sits at the end.

## Why it works
Groups express proximity (`layout-alignment-proximity`): controls that act together stay together when the row wraps. An auto margin on the end group pushes it away without `space-between`, which misplaces a single group (`layout-flex-fundamentals`, `layout-flex-advanced`). `align-items: stretch` makes every control on a line the same height, even when one label wraps.

## Use when
- Three or more controls act on the same object.
- Actions change with selection.

## Avoid when
- One or two actions: use `lp-action-group`.
- Filters are many and need chips and a summary: use the `filter-bar` pattern.
- Controls belong to a form field: `lp-form-control-row`.

## Structure
```
[ search ............. ] [Filters 3][List][Grid]      [↻][Export]
[12 selected] [Approve all selected...][Categorise | Delete]   [✕]
 group          group                                  end group
```
```css
.toolbar{display:flex;flex-wrap:wrap;align-items:stretch;gap:.5rem 1rem}
.group{display:flex;flex-wrap:wrap;align-items:stretch;gap:.25rem;min-inline-size:0}
.group.search{flex:1 1 14rem}
.group.end{margin-inline-start:auto}
.tb{min-block-size:2.25rem;min-inline-size:2.25rem;overflow-wrap:anywhere;flex:0 1 auto}
```

## Responsive
Wrap by group. No viewport query: when a group does not fit it moves to the next line as a unit, and the end group stays at the inline end of its line. A group wider than the toolbar breaks inside itself; the example check allows that only when its natural width exceeds the toolbar. If actions are rare, collapse them into a `dropdown-menu` below a container width; never hide the only way to do a task (`layout-adaptive-transformations`).

## Accessibility
- `role="toolbar"` is for three or more controls (APG). It makes the toolbar one tab stop; arrow keys move, Home and End are optional. The example uses roving tabindex. Without this, drop the role: a plain group of buttons is correct.
- Avoid controls that use the arrow keys inside a toolbar (APG); a text field is the usual conflict, so the example only hands over arrows at the field's edges.
- Icon-only buttons need names. Toggles use `aria-pressed`.
- Targets at least 24px; the example uses 36px. WCAG 1.4.10 excepts toolbars that must stay visible, but not the content around them.

## Mistakes
- `space-between` across groups: one group lands in the middle.
- `flex:none` on every button: a long label overflows at 320px. In the example this gave 531px of page width until buttons could shrink and wrap.
- Disabled actions removed on selection, so the layout jumps. Add a group instead and keep the end group fixed.
- Separators drawn by borders on items, which dangle after wrapping.
- Label hidden at a width and no accessible name left.

## Alternatives
`lp-action-group` (few actions), `filter-bar` (filters with chips), `tabs` (views), `lp-page-header` (title with actions).

## Directions
Tokens only. `quiet`: ghost or secondary controls at small size, one primary at most. `editorial`: rare; links with arrows. `fintech`: 36px controls, export and date range grouped at the end, counts in tabular figures. `expressive`: pill controls at 42px, fewer visible tools.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-toolbar.html`; checks cover equal heights, split groups, end-group edge, containment, names, 24px targets, one tab stop and 200% text (Chromium, 2026-12-18). Observed in the `github-issues-list` capture at 390px (opened): the layout toggle sits on its own row under the state tabs, and the filter controls are not visible. The entry says the filters overflow behind an ellipsis. Observed in entries, not reopened: `excalidraw-canvas` moves its tool strip to a bottom bar of seven tools plus overflow at 390px; `grafana-play` toolbar wraps to two rows at 390px (`case-layout-analytics-dashboards`). Implementation of any of these is not known.

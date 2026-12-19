---json
{
 "id": "lp-multi-panel",
 "title": "Multi-panel: list, detail and inspector that each scroll on their own",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "Browse in a list, read in a detail pane, inspect in a third pane. Three columns from 1280 px, two columns with the inspector under the detail from 768 px, one pane at a time below that. Each pane scrolls alone and keeps a name and a keyboard stop.",
 "directions": [],
 "patterns": ["detail-panel", "review-approval", "app-shell"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-multi-panel.html", "tier": "internal"},
  {"label": "layout-composition-levels (list-detail versus supporting pane; Android canonical layouts)", "url": "internal:knowledge/layout-composition/fundamentals/composition-levels.md", "tier": "internal"},
  {"label": "layout-adaptive-transformations (relocate; keyboard focus for scrollers, Chrome 132)", "url": "internal:knowledge/layout-composition/responsive/adaptive-transformations.md", "tier": "internal"},
  {"label": "Reference entries github-pull-diff, calcom-booking, grafana-play", "url": "internal:references/entries/github-pull-diff.json", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 1.4.10 Reflow (updated 2026-10-04)", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid", "positioning"],
  "responsive": ["reflow", "relocate", "collapse"],
  "references": ["github-pull-diff", "calcom-booking", "grafana-play"],
  "library": ["detail-panel", "review-queue", "app-shell"],
  "example": "knowledge/layout-composition/examples/lp-multi-panel.html"
 }
}
---
## What
Up to three panes in one screen: a list to choose from, a detail that is the task, an inspector with metadata. Exactly one pane leads (the detail).

## Why it works
Switching items does not change context: the list stays put, the detail changes. Independent scrolling keeps the list position while a long detail is read. The detail is meaningful without the inspector, so the inspector can move or go.

## Use when
- Many items, frequent switching (mail, tickets, review queues).
- The user needs the detail and the list at once on desktop.

## Avoid when
- Few items or long forms: a page with a back link is simpler.
- The inspector is independent of the detail (then it is a second main: two focal points).
- Narrow-only products: build the one-pane flow, not this.

## Structure
```
>= 1280                 768-1279              < 768 (one pane)
+----+--------+-----+   +----+----------+     list  OR  detail
|list| detail | insp|   |list| detail   |                + insp under it
|    |        |     |   |    +----------+
+----+--------+-----+   |    | insp     |
                        +----+----------+
```
```css
.mp{display:grid;grid-template-columns:minmax(0,1fr)}
.mp[data-pane=list] .detail,.mp[data-pane=list] .insp,.mp[data-pane=detail] .list{display:none}
@media (min-width:768px){
  .mp{block-size:100dvh;grid-template-columns:16rem minmax(0,1fr);
      grid-template-rows:minmax(0,1fr) auto;grid-template-areas:"list detail" "list insp"}
  .mp[data-pane] .pane{display:block}
  .list,.detail,.insp{overflow:auto}  .insp{max-block-size:12rem}
}
@media (min-width:1280px){
  .mp{grid-template-columns:16rem minmax(0,1fr) 18rem;grid-template-rows:minmax(0,1fr);
      grid-template-areas:"list detail insp"}
  .insp{max-block-size:none}
}
```

## Responsive
Reflow, then relocate, then collapse. At 1280 px the inspector joins as a column; below it moves under the detail (relocate); below 768 px only one pane shows (collapse), chosen by `data-pane`, with a visible Back control. Viewport queries, because the panes are page structure. Choosing an item moves focus to the detail heading.

## Accessibility
- Source order list, detail, inspector; areas do not reorder the DOM.
- Each scrolling pane: `tabindex="0"` and `aria-label`, or it cannot be reached by keyboard unless it holds focusable children.
- Hidden panes use `display: none`, so they leave the tab order.
- Back control is a real button; restore focus to the selected item.

## Mistakes
- Fixed `100vh` panes on phones; use `dvh` and fall back to page scroll on short screens (the example does under 600 px high).
- A pane scrolling without `min-block-size: 0` on its grid row: the page scrolls instead (the check reads `overflow-y` and page height).
- Three panes at 1024 px: the detail drops under 500 px.
- Unbroken ids in the inspector without `overflow-wrap`.

## Alternatives
Split detail to its own route below a width. `lp-side-panel` for an inspector that opens on demand. `lp-dashboard` when panes are peers.

## Directions
Tokens only: pane widths, `--pad`, borders, selected-row fill. Quiet: hairline separators, grey selected row. Fintech: inspector with ruled totals, aligned figures. Editorial: not a fit for the operational panes. Expressive: not a fit.

## Evidence
- Observed, `calcom-booking` day-selected capture (opened, 1440 px): three zones in one card (profile, calendar, time slots), the third scrolling; the entry records the zones stacking at 390 px. It is a booking flow, closer to progressive columns than to list-detail.
- Recorded in `github-pull-diff` (not reopened): a 280 px file tree beside diff cards; at 390 px the tree becomes a Jump to control. `case-layout-github` Verified the tree plus diff grid has no width cap.
- Weak: no capture shows a three-pane inbox with an inspector. The 16/18 rem widths are ours; Android's 70/30 split is first-party and not universal (`layout-composition-levels`).
- Example check, Chromium 160: 1, 2 and 3 visible columns at the steps; choosing an item shows the detail and hides the list below 768 px. With `overflow` removed from the panes, the scroll and page-height check failed.

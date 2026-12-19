---json
{
 "id": "layout-composition-levels",
 "title": "Composition levels: page, section, component, nesting and panel roles",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Compose at four levels with one owner each, decide who sizes whom (content-first or container-first), and give navigation, main and supporting regions distinct roles. Shows what dashboards, app shells, forms, editorial, marketing and mobile screens each optimise, with a technique table.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "detail-panel", "sidebar-navigation"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Android Developers - Canonical layouts (list-detail, feed, supporting pane)", "url": "https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts", "tier": "primary"},
  {"label": "NN/g - Sticky Headers: Findings and Recommendations (2021-04-04)", "url": "https://www.nngroup.com/articles/sticky-headers/", "tier": "primary"},
  {"label": "NN/g - Progressive Disclosure (2006-12-03)", "url": "https://www.nngroup.com/articles/progressive-disclosure/", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.3.2 Meaningful Sequence, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.10 Reflow, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"},
  {"label": "Carbon Design System - Spacing overview", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Composition decisions are made at four nested levels, and each level has one job and one owner. Most inconsistency comes from a lower level deciding something that belongs higher (a card sets its own outer margin) or a higher level reaching into content (a page fixing a card height).

## Concepts
**Levels.** Page: regions and their roles (header, navigation, main, supporting, footer). Section: a group of content with its own heading and rhythm. Component: one unit (card, row, toolbar) whose internals are self-contained. Nested: a component inside another; separate levels with spacing first, then a divider, and a box last, and do not put a card in a card (`DESIGN.md`). Parent owns outer spacing and column count; child owns its internals (`layout-ownership`).

**Content-first versus container-first (practice, no study).** Content-first: let content set the sizes (intrinsic columns, `minmax`, wrapping) and add breakpoints where the content breaks. Container-first: fix regions (sidebar 280 px, main fluid) and make content adapt to the slot. Use container-first for chrome and panes (stable, learnable); content-first for collections and reading text.

**Region roles.** Navigation tells where you are and where you can go; main holds the task; supporting holds material meaningful only beside main. Android's canonical layouts state the distinction: in list-detail the detail is meaningful without the list; in a supporting pane the secondary content is meaningless alone. Their supporting pane gives about 70% to main and 30% to supporting at expanded width, equal split at medium, and bottom content or sheet when compact (first-party Android guidance, not a universal ratio).

**Persistent versus contextual.** Persistent UI (navigation, global search, status) must earn permanent space: NN/g advises putting only things needed often or all session in a sticky header, after a cost-benefit check, because it permanently takes space. Contextual UI (panels, popovers, toolbars on selection) appears when the task needs it and gives space back.

**Techniques**

| Technique | What / why | Use when | Avoid when | Implementation | Responsive | Accessibility |
|---|---|---|---|---|---|---|
| Persistent sidebar | Stable map; destinations are recognised, not recalled | many peer destinations, daily use | few destinations | grid columns `auto 1fr`; sidebar scrolls alone | rail, then drawer | `nav` landmark; return focus on close |
| Main + supporting pane | Context beside task | side material tied to main | supporting is independent (use list-detail) | grid `minmax(0,1fr) minmax(16rem,30%)` | stack or sheet below width | DOM: main first; labelled region |
| List-detail | Browse and inspect in place | many items, frequent switching | few items; long forms | two scroll containers in a grid | one pane at a time, back control | focus to detail on select; back restores |
| Sticky header | Controls stay in reach | needed all session | tall header; rare actions | `position: sticky`, opaque, short | shrink or hide on small screens | keep focus unobscured (2.4.11) |
| Nested containers | Group inside group | real sub-structure | decoration | spacing, then a divider; at most one surface step | flatten on small | logical heading levels |

## Evidence
- Observed, `grafana-play`: nav rail 280 px, top bar, inset content panel, right 40 px tool strip, 24-column panel grid. Persistent shell, contextual tool strip.
- Observed, `github-pull-diff`: 280 px file tree beside diff cards; header collapses to a slim bar on scroll; at 390 px tree becomes a Jump to dropdown.
- Observed, `calcom-booking`: three zones (about 280, 480, 280 px) in one card; the slot zone appears only after a day is chosen without moving the calendar; at 390 px they stack.
- Observed, `anthropic-article`: three columns (about 200 px TOC, 625 px text, metadata); TOC becomes a sticky one-line selector on scroll.

## Examples
What each composition optimises:

| Type | Optimises | Typical structure |
|---|---|---|
| Dashboard | comparison and monitoring | one lead metric, grid of panels, filters on top |
| App shell | orientation and speed across tasks | persistent nav, toolbar, scrolling main |
| Form | completion and error recovery | single column, grouped fields, one primary action |
| Editorial | sustained reading | one measure (about 65 to 80 characters), generous rhythm, marginalia |
| Marketing | persuasion and one next step | full-width bands, a clear leading statement per band |
| Mobile | thumb reach and focus | one column, bottom bar, sheets over panels |

## Mistakes
- Siblings setting their own outer margins.
- A supporting pane treated as a second main (two focal points).
- Persistent UI for rare actions.
- Mobile as a scaled desktop.
- Reordering visually with `order` or absolute position while DOM order carries meaning (1.3.2).

## Apply
1. Can you name the owner of spacing and column count at each of page, section and component level?
2. Are there exactly one main region and at most one supporting region visible?
3. Is the sidebar, header or toolbar content used in most sessions?
4. Does each pane have a defined narrow-width behaviour (stack, sheet or one at a time)?
5. Is the DOM order main-first or meaningful, and does tab order follow the visual order?
6. Is nesting at most two surface levels?
7. Does the page reflow at 320 CSS px except marked two-dimensional parts (1.4.10)?

## Limits
The 70/30 split is Android's, not universal. Content-first versus container-first is a working distinction, not an established term. Observed claims cover one capture date and a few viewports.

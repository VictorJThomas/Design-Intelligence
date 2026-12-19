---json
{
 "id": "layout-adaptive-transformations",
 "title": "Adaptive transformations: reflow, stack, wrap, collapse, scroll, hide, relocate",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "A decision procedure for what to do with each block when space or input changes: reflow, stack, wrap, collapse, scroll, hide or move to another surface, chosen by what the user is doing at that size, with the cost of each to the user, per content type.",
 "directions": [],
 "patterns": ["app-shell", "sidebar-navigation", "data-table"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  { "label": "NN/g, Hamburger Menus and Hidden Navigation Hurt UX Metrics (2016-06-26)", "url": "https://www.nngroup.com/articles/hamburger-menus/", "tier": "primary" },
  { "label": "NN/g, Mobile-First Design: Think Beyond Mobile (2016-07-24)", "url": "https://www.nngroup.com/articles/mobile-first-not-mobile-only/", "tier": "primary" },
  { "label": "NN/g, Mobile Tables: Comparisons and Other Data Tables (2017-09-17)", "url": "https://www.nngroup.com/articles/mobile-tables/", "tier": "primary" },
  { "label": "Primer, Layout foundations", "url": "https://primer.style/foundations/layout", "tier": "primary" },
  { "label": "Android Developers, Use window size classes", "url": "https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 1.4.10 Reflow", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary" },
  { "label": "MDN, pointer media feature (Baseline widely available, since December 2018; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/pointer", "tier": "primary" },
  { "label": "MDN, hover media feature (Baseline widely available, since December 2018; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/hover", "tier": "primary" },
  { "label": "WCAG 2.2 Understanding 2.4.3 Focus Order", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html", "tier": "primary" },
  { "label": "Chrome Developers, Keyboard focusable scrollers", "url": "https://developer.chrome.com/blog/keyboard-focusable-scrollers", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim
When space shrinks, ask what the user is doing at that size, then pick the cheapest transformation that keeps that task intact. Cost order for the user, lowest first: reflow, wrap, stack, scroll, collapse, relocate, hide. Hiding is last because it removes content or makes it harder to find.

## Concepts
**The priority question.** "What is the user doing at this size?" Width is not a measure of need: Android's classes describe the window, not the device, and a phone user can be doing the full task. Name one task per size (read, scan, compare, edit, monitor, decide, navigate) and rank each block: required for that task, supporting, or reference. Required blocks stay in view. Supporting blocks move after them, or collapse. Reference blocks relocate.

**The seven transformations.**

| Transformation | What changes | Cost to the user |
|---|---|---|
| Reflow | Track count or sizes change; same blocks, same order | Almost none; positions shift |
| Wrap | Items continue on a new line | Rows lose alignment; ragged lines |
| Stack | Side-by-side becomes one column, in DOM order | More scrolling; relations that were visible side by side must be remembered |
| Scroll | Content keeps its size inside a scroll container | Part is off-screen; needs affordance, sticky headers and keyboard access |
| Collapse | Content sits behind a control (drawer, accordion, overflow menu, icon rail) | One extra action; lower discoverability |
| Relocate | Content moves to another surface (bottom sheet, dialog, separate page) | Context switch; loses side-by-side view |
| Hide | Content is absent at this size | Information or function is gone |

**Evidence on costs.** NN/g tested 179 people on six sites: hidden navigation showed more than 20% lower content discoverability than visible or combined navigation on desktop and mobile; on desktop tasks took at least 39% longer; on mobile 15% longer than with combined navigation. NN/g's rule: with four or fewer top-level links on mobile, show them; with more, hiding some is acceptable. On desktop it advises against hidden navigation. This is a 2016 study.

**Per content type.**

| Content | Default | Use instead when | Check |
|---|---|---|---|
| Prose, article | Reflow, cap the measure | None | Line length, source order |
| Form fields | Stack | Short related fields (date parts, city and zip) wrap | Label stays beside its control |
| Primary navigation | Visible; wrap or reflow | More than four top-level links on a phone: collapse to a drawer or bar. Wide shell: persistent sidebar; middle width: icon rail | Active state visible, every item has a name. See `ux-navigation-and-ia` |
| Sidebar or supporting pane | Persistent beside content at wide widths | Narrow: stack above or below content, or relocate to a bottom sheet (Primer lists both) | Content still reachable by keyboard |
| Card collection | Reflow by container width | Cards lose their meaning when narrower than their minimum: stack | Equal heights, no clipped text |
| KPI row | Reflow, then stack | A fixed order of importance: show the lead metric and collapse the rest | Order matches priority |
| Data table, lookup task | Relocate each row to a detail view, or stack as cards | Users still need to scan one column: scroll | Row identity visible |
| Data table, compare task | Scroll in a container with sticky header and first column; let users choose columns | Few columns: reflow | Affordance, keyboard focus |
| Toolbar, actions | Wrap; then collapse low-use actions into an overflow menu | Never hide the only way to do something | Targets stay 24px or larger |
| Filters | Collapse behind one labelled control with a count of applied filters | Few, essential filters: wrap inline | Applied state visible |
| Media and charts | Reflow keeping aspect ratio; relocate the legend or detail | Need two dimensions: scroll in a container | Alternative text, table form |
| Duplicated or decorative items | Hide | Never hide unique content | Task completes without them |

NN/g's mobile-table article recommends legible columns without zoom, scroll affordance, sticky headers and first column, and column selection. It does not discuss stacking rows into cards. Our claim that stacking breaks column scanning is inferred, not studied.

**Surface choices.** Primer's responsive options for a pane: split into a separate page, show a bottom sheet, or stack above or below content. Two panes are impractical at compact height (Android), whatever the width.

**Input changes.** `pointer: coarse` describes the primary input only. Enlarge hit areas and spacing there (see `a11y-target-size`, 24 CSS px minimum, AA). `hover: none` describes the primary input; many touch devices emulate hover after a long tap, so hover reveals must have a non-hover path. MDN's own example treats hover as an enhancement. Use `any-pointer` to ask whether a fine pointer exists at all.

**Order and access.** Every transformation keeps DOM order meaningful (1.3.2) and focus order operable (2.4.3). Collapsed content must not stay focusable while closed. Scroll regions need keyboard focus (Chrome 132 does it by default for scrollers with no focusable children; add `tabindex="0"` otherwise).

**Reflow limit.** At 320 CSS px, all but excepted content reflows without two-dimensional scrolling. Tables, maps and toolbars that stay in view are excepted, but their surrounding headings, search and pagination are not.

## Evidence
Cost figures come from NN/g (2016); the table guidance from NN/g (2017); surfaces from Primer; size logic from Android; reflow from WCAG. The per-content-type table is our synthesis of these and of practice. No study compares stacked-card tables with scrolling tables: practice, no study found.

## Examples
`lp-app-shell`, `lp-content-sidebar`, `lp-table-overflow`, `lp-card-collection`, `lp-toolbar`, `lp-side-panel`. Responsive principles: `layout-responsive-composition`. Breakpoint choice: `layout-breakpoints`. Component-level triggers: `layout-container-queries`.

## Mistakes
- Hiding because it does not fit, before asking whether it is needed at this size.
- A hamburger menu on desktop.
- Cutting a table's columns without letting users choose them.
- Tooltip-only information on touch.
- Stacking a pane under a long page so that it is never reached.
- Collapsing without a visible control or a name.
- Using `display: none` on content that should be relocated.
- A scroll container with no sign that more exists.

## Apply
1. A task is written down for each size. Yes or no.
2. Every block is ranked required, supporting or reference. Yes or no.
3. Each required block is visible at every size without an extra action. Yes or no.
4. Hide is used only for duplicated or decorative content. Yes or no.
5. Each collapsed block has a visible, named control. Yes or no.
6. Each scroll container shows that more exists, has a sticky header if taller than one screen, and takes keyboard focus. Yes or no.
7. Primary navigation with four or fewer links is visible on a phone. Yes or no.
8. No information is available only on hover. Yes or no.
9. Under `pointer: coarse`, targets meet 24 CSS px and spacing. Yes or no.
10. DOM order matches the visual order at each size, or the difference was checked with Tab. Yes or no.
11. At 320px wide, nothing outside the excepted content scrolls in two directions. Yes or no.

## Limits
NN/g navigation figures are from 2016 on six sites, and visible-only navigation was not tested on phones. The choice per content type is a recommendation, not the output of a controlled study. Apple's and Material's own guidance pages were not readable in this work.

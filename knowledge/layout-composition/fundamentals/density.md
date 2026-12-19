---json
{
 "id": "layout-density",
 "title": "Density: how much information per screen, and when more is right",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Density is information per area, set by task and expertise, not by taste. Dense and clear are compatible if hierarchy, alignment and subtraction hold; sparse is not automatically usable. Gives tests for choosing and compressing density without breaking targets or reflow.",
 "directions": [],
 "patterns": ["data-table", "dashboard-overview", "app-shell"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "NN/g - Designing for Complex Applications (2020-11-08)", "url": "https://www.nngroup.com/articles/complex-application-design/", "tier": "primary"},
  {"label": "NN/g - Progressive Disclosure (2006-12-03)", "url": "https://www.nngroup.com/articles/progressive-disclosure/", "tier": "primary"},
  {"label": "Carbon Design System - Spacing overview", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"},
  {"label": "WCAG 2.2 - 2.5.8 Target Size (Minimum), Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.10 Reflow, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.12 Text Spacing, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Choose density from the task: repeated expert work (triage, monitoring, review) rewards more information per screen; first-time, persuasive or reading tasks reward less. Density is not clutter. NN/g's guidance for complex applications is to make a screen look less busy without removing capability.

## Concepts
- **Density is four things:** information per area, control size, spacing, and the number of simultaneous items. Change them together or the result looks inconsistent.
- **Clutter versus density.** Clutter is competing, unranked elements. NN/g: remove nonessential visuals, use staged disclosure, keep secondary details one interaction away, and let key data stand out by subtraction rather than louder emphasis.
- **Floors set by access.** Targets at least 24 by 24 CSS px, or a spacing exception with a 24 px clear circle (2.5.8). Content must reflow at 320 CSS px width, except parts needing two-dimensional layout such as data tables (1.4.10). Text must survive user spacing overrides (1.4.12). So density may compress padding and gaps, not target size or text legibility.
- **Compress in steps.** Carbon puts finer steps (2, 4, 8) on detail and larger steps (48 and up) on layout density, and lets spacing step down at breakpoints. Compress the largest gaps first, controls last.
- **Disclosure.** Two levels is the practical norm; more usually makes users lose their place (NN/g 2006). Choose the initial set by frequency of use, not by guess.
- **Zones.** Density can differ inside one page: an airy frame around dense product fragments.

```
Comfortable   control 40  row 48  gap 24   reading, onboarding, marketing
Compact       control 32  row 36  gap 16   daily expert work (this project, DESIGN.md)
Dense         control 28  row 24-32 gap 8  monitoring grids, diff review
```
Those three rows are examples observed or set in this library, not a standard.

## Evidence
- Observed, `grafana-play`: controls 28 px tall, nav pitch 32 px, 14/22 px text, about 8 px between panels. A very dense operations view; on 390 px the stats stack and lose the single-row comparison.
- Observed, `github-pull-diff`: 20 px code rows, 12 px monospace, about 22 lines visible after the header on a 900 px viewport.
- Observed, `github-issues-list`: about 64 px single-line rows, 32 px filter buttons, about eight rows per 900 px screen.
- Observed, `stripe-home`: product fragments at 9 to 11 px text and 25 px row pitch inside an airy frame, so density is a zone property. Marketing fragments are illustrations; do not read them as usable text sizes.
- `ux-dashboards` and `principle-progressive-disclosure` give 5 to 9 default elements from one agency blog (low confidence): treat as a heuristic, not a limit.
- I found no primary study that sets an ideal density; none was opened that compares compact and comfortable on task time.

## Examples
Compact table with a sticky header and numeric columns right-aligned (`table` component, density prop). Dense diff with a collapsible file card. Comfortable booking card with 59 px day cells (`calcom-booking`).

## Mistakes
- Shrinking targets to fit more rows.
- Fixing density once for all users and contexts; no way to change.
- Dense plus equal weight: everything small and everything bold.
- Muting text under 4.5:1 to look calm (`principle-luminance-before-size`).
- Hiding frequent controls behind hover only (this library's Do not list).
- Adding a third disclosure level instead of simplifying.

## Apply
1. Name the task and user (expert, repeated or first-time). Is density chosen from it?
2. Are interactive targets at least 24 by 24 CSS px, or spaced to pass the 24 px circle test?
3. Does the layout work at 320 CSS px, except for table or canvas regions marked as two-dimensional?
4. Do text containers lack fixed heights?
5. Are text, control height, row height and gap all from one density level?
6. Is each hidden detail reachable in one interaction, and at most two disclosure levels used?
7. Is there still exactly one focal point per region after compression?
8. For a density change, is no structure changed, only token values?

## Limits
Row heights and control sizes shown are observed instances, not norms. Density preferences vary by user; offer a setting where the audience is mixed. Mobile density is limited by touch, not by information needs.

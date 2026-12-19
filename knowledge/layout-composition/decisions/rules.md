---json
{
 "id": "layout-rules",
 "title": "Layout rules: the short list an agent loads while writing layout code",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Thirty-five one-line, checkable layout rules grouped by the moment they are used (before writing, structure, sizing, spacing, responsive, accessibility, consistency, before finishing), each with a strength and the file that justifies it.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "form", "data-table", "gallery"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  { "label": "MDN: Relationship of grid layout with other layout methods, modified 7 Apr 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods", "tier": "primary" },
  { "label": "WCAG 2.2", "url": "https://www.w3.org/TR/WCAG22/", "tier": "primary" },
  { "label": "Chromium 160.0.8195.19 measurements for this file (Playwright, 2026-12-18)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

A layout rule is worth loading only if a reviewer can check it with yes or no and a file explains why. These rules compress the mechanics, decision and consistency files. They are defaults: a deviation needs a recorded reason (rule 31).

## Concepts

**Strength.** MUST: a standard (WCAG) or a breakage shown by measurement. SHOULD: a strong default that has valid exceptions. MAY: a choice. The id after each rule is the file to read when the rule is questioned. Rules apply to the plain-CSS result, whatever the framework.

## Evidence

The owner's starting rules were checked and changed as follows.

- **"Prefer Grid when alignment in rows and columns matters."** Changed (rule 5). Per-row grids did not align: column 3 sat at x=199, 255, 315, the same as Flex rows; one grid gave 469 for all. The rule now says one grid, a subgrid or a table, never a grid per row.
- **"Prefer Flexbox for one-dimensional distribution and content-driven sizing."** Kept, with a guard (rule 6): add `min-width: 0` and choose `flex: 1 1 0`, `auto` or `none` on purpose.
- **"The parent should own spacing between siblings."** Narrowed (rule 20). Measured: child margins plus parent gap gave 98px between cards, not 74px, and a trailing 24px. It forbids margin on reusable roots, not on prose in block flow, where margins collapse (64px against 88px in a flex column).
- **"Do not nest layout containers without a reason."** Made testable (rule 10): a wrapper whose `display` can be removed with no change is deleted. The script produces candidates, not verdicts.
- **"Responsive changes should preserve hierarchy and task."** Made checkable (rules 1, 24): write a task per size, keep every required block visible.
- **"Similar page types should share a composition."** Made checkable (rule 30): same container tier, padding and header anatomy, from tokens.
- **"A deviation needs a reason."** Made checkable (rule 31): recorded in one reviewed list, not in a comment.

New: rules 2, 7, 12, 19 and 26 to 28 come from measurement or standards, not from the owner. No study compares these rules with alternatives: practice, no study found.

## Examples

A new settings page: rules 1 to 4 set the task and model, 5 and 20 give a form grid with parent gap, 13 and 15 size it, 23 and 27 check narrow and order, 30 reuses the page container, 33 tests long labels.

## Mistakes

- Loading the rules as a style guide, not a checklist.
- Quoting a rule without the id that justifies it.
- Treating SHOULD as MUST, or MUST as optional.

## Apply

**Before writing**
1. SHOULD Write the task for each size and rank each block required, supporting or reference. `layout-adaptive-transformations`
2. SHOULD Choose the model in this order: table, block flow, multicol, positioning, Grid, Flex. `layout-decision-framework`
3. SHOULD Name the owner of width, gap and column count for each region. `layout-ownership`
4. SHOULD Start from the matching `lp-` pattern before composing a new one. `layout-decision-framework`

**Structure**
5. SHOULD Use Grid when the container sets sizes or items align across rows; use one grid, a subgrid or a table, never a grid per row. `layout-grid-vs-flex`
6. SHOULD Use Flex for one axis where content sets sizes; give each item `flex: 1 1 0`, `auto` or `none` on purpose. `layout-flex-sizing`
7. SHOULD Use `<table>` with header cells for records compared by column. `layout-decision-framework`
8. SHOULD Use block flow for text and plain stacks. `layout-decision-framework`
9. MUST NOT use `order`, `dense` or line placement to fix a logical order; change the HTML. `layout-grid-advanced`
10. SHOULD Delete a layout container whose `display` can be removed with no visible change. `layout-ownership`
11. SHOULD Use subgrid when parts of sibling cards must align. `layout-grid-advanced`
12. SHOULD Use Flex wrap only where a ragged last row is fine; use Grid `auto-fit` for cards. `layout-flex-advanced`

**Sizing**
13. MUST Write flexible tracks as `minmax(0, 1fr)` where content can be long. `layout-grid-track-sizing`
14. MUST Put `min-width: 0` on every flex or grid item between a container and truncating text. `layout-flex-sizing`
15. MUST Size repeating card tracks as `minmax(min(100%, <rem>), 1fr)`. `layout-grid-track-sizing`
16. MUST NOT set a fixed height on a text container or a fixed `grid-auto-rows`. `layout-grid-fundamentals`
17. SHOULD Give icons, avatars and buttons `flex: none`. `layout-flex-sizing`
18. SHOULD Add `overflow-wrap: anywhere` to user text in flexible items. `layout-flex-sizing`
19. MUST Zero the minimum at every flex-in-grid or grid-in-flex boundary. `layout-flex-advanced`

**Spacing**
20. MUST Space siblings with `gap` on the parent and put no outer margin on a reusable component's root. `layout-ownership`
21. SHOULD Take every gap from the token scale, with between-group gaps at least 1.5 times within-group gaps (practice). `layout-spacing-rhythm`
22. SHOULD Separate nested levels by spacing, then a divider, then a box last; no card in a card. `layout-composition-levels`

**Responsive**
23. MUST Reflow at 320 CSS px with no two-dimensional scroll, except tables and similar marked parts. `layout-responsive-composition`
24. SHOULD Use hide only for duplicated or decorative content; keep required blocks visible. `layout-adaptive-transformations`
25. SHOULD Use 640, 768, 1024, 1280 and 1536 for page-level queries and container queries for components. `layout-breakpoints`
26. MUST Style a container's children, not the container, and give the container a width from its parent. `layout-container-queries`

**Accessibility**
27. MUST Keep DOM order equal to reading and focus order. `layout-responsive-composition`
28. MUST Make each scroll container reachable by keyboard and show that more exists. `layout-responsive-composition`
29. MUST Keep touch targets at 24 CSS px or a 24px clear circle. `layout-density`

**Consistency**
30. SHOULD Give pages of one type the same container tier, page padding and header anatomy, from tokens. `layout-visual-consistency`
31. MUST Record each deviation with a reason in one reviewed list. `layout-system-consistency`
32. MUST NOT change structure for a visual direction; change token values. `layout-system-consistency`

**Before finishing**
33. SHOULD Test a 200-character title, a 62-character unbroken string and a missing field in each flexible region. `layout-flex-sizing`
34. SHOULD Check 320px, each library breakpoint, widths between them, and 200% zoom. `layout-breakpoints`
35. SHOULD Run the delete test and the greps; any hit is read, not trusted. `layout-anti-patterns`

## Limits

Thirty-five rules is the upper end of what an agent applies reliably; drop the SHOULDs first when context is short. Rules 21 and 33 give practice numbers, not study results. Rule 32 follows the project's `DESIGN.md` and the brief, not a web standard. Chromium only for the measurements.

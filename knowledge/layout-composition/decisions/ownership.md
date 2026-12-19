---json
{
 "id": "layout-ownership",
 "title": "Layout ownership: what the parent decides, what the child decides, and how to spot needless nesting",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Which layout decisions belong to the parent (outer spacing, width, column count, sibling alignment) and which to the child (internals, minimum sizes), how components should expose layout, how hybrids split the work, and a measurable test for unnecessary nesting.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "form"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  { "label": "MDN: Relationship of grid layout with other layout methods, modified 7 Apr 2026, read 2026-12-18", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout_with_other_layout_methods", "tier": "primary" },
  { "label": "Chromium 160.0.8195.19 measurements for this file (Playwright, 2026-12-18)", "url": "internal:docs/layout-composition/BRIEF.md", "tier": "internal" }
 ],
 "updated": "2026-12-18"
}
---
## Claim

Every layout decision has one owner. The parent owns how its children sit in relation to each other: outer spacing, width, column count and cross-sibling alignment. The child owns what is inside it and what it cannot be smaller than. A component that sets its own outer margin or width is correct in one place and wrong in the rest. A parent that sets a child's internal heights is wrong the first time content changes.

## Concepts

**The split.**

| Decision | Owner | Mechanism |
|---|---|---|
| Space between siblings | Parent | `gap`; padding for the container edge |
| Space around the group | The parent's parent | `gap` or padding there |
| Width of a slot | Parent | Track, `flex-basis`, container width |
| Column count | Parent | Track list, `auto-fit`, container query |
| Alignment across siblings | Parent | `align-items`, shared tracks, subgrid |
| Internal spacing and structure | Child | Padding, own `gap`, own grid or flex |
| Minimum usable size | Child | `min-inline-size`, content floor, truncation rule |
| Whether to truncate or wrap | Child | Ellipsis or `overflow-wrap: anywhere` |

**Why outer spacing is the parent's.** Measured in Chromium 160: two cards with `margin-block-end: 24px` inside a grid with `gap: 24px` sat 98px apart (50px plus 48px) and the stack was 172px high, including a trailing 24px. With gap only, 74px apart and 124px high. A margin in the child adds to the parent's gap and leaks past the last item. Margins also behave differently by context: block siblings collapse (24 and 24 gave a 64px stack), flex and grid items do not (88px). Prose in block flow may keep paragraph margins; reusable components may not.

**How a component should expose layout.**
- Do expose: `inline-size: 100%` behaviour (fill the slot), a minimum, internal density, and slots with documented order.
- Do not expose: outer margin props, a fixed width prop, or a column count on a leaf. Those are the container's job.
- A child may declare a preference, such as `min-inline-size`, and the parent decides if it fits.
- A layout component (Stack, Grid, Cluster, Page) owns gaps and columns from tokens, with enumerated options. See `layout-system-consistency`.

**Hybrids.** A grid of cards: the grid owns columns and gap; each card is a flex column that owns title, body and footer. If footers must line up across cards, the grid exposes rows by subgrid, so the parent still owns alignment (`layout-grid-advanced`). Container queries let a child react to the width the parent gave it without knowing the viewport (`layout-container-queries`).

**Minimum sizes cross the boundary.** A flex or grid child can force its parent wider. The parent's `minmax(0, 1fr)` or `min-width: 0` protects the layout; the child's truncation rule protects its content. Neither is enough alone (`layout-flex-sizing`).

**Needless nesting.** A wrapper that is a flex or grid container with one child, no padding, border, background, overflow or position, and whose child does not move when the wrapper becomes `display: block`, is deletable. Measured with a script on a fixture (Chromium 160): a single-child grid wrapper around a paragraph was flagged; a centring wrapper, a padded card and a column that stretched its child were not. The script missed an outer flex wrapper on the first run because removing its `display` changed the inner grid's width; delete the flagged one and run again. A `display: contents` wrapper was flagged although it had two children, so read each flag. Practice: count levels in DevTools; three levels of layout containers inside one component deserves a reason (`layout-composition-levels`).

## Evidence

MDN's grid page describes absolutely positioned and `display: contents` children as parts of the grid's own model. The ownership table is practice, no study found. `layout-spacing-rhythm` and `layout-composition-levels` state the same split. Measurements are one engine.

## Examples

Page header: the page owns margin and gap; the header owns title and actions (`lp-page-header`). A form row: the form grid owns columns; the field owns label, control, help, error (`lp-form-grouped`). A card with a footer button: the card pins the footer with a flex column; the grid decides how wide the card is (`lp-card-anatomy`).

## Mistakes

- `margin-top` on a reusable card to separate it from what is above.
- A card with a fixed `width` or `height`.
- A wrapper `div` with `display:flex` and one child.
- Two nested containers that exist only to align across rows, where subgrid or one grid would do.
- A child sized in `vw`, reading the viewport not its slot.
- Parent sets `align-items: stretch` and the child also sets a fixed height.

## Apply

1. Does any reusable component set `margin` on its root? Yes or no (should be no).
2. Is every gap between siblings declared once, on the parent?
3. Does the parent set column count, or does the component?
4. Does each component fill its slot and declare a minimum?
5. Does each wrapper container pass the delete test (no change when `display` is removed)? Delete it if so.
6. At each container boundary, is the minimum zeroed where content may be long?

## Limits

The delete test cannot see a wrapper that exists for a future breakpoint or for a test hook; ask before pruning, as the project rules say. Wrappers needed for `position`, `overflow` or a container-query context are real. The split suits component libraries; a one-off marketing page may set margins directly.

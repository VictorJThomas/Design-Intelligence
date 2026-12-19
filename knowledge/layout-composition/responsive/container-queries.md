---json
{
 "id": "layout-container-queries",
 "title": "Container queries: components that respond to their own space",
 "kind": "layout",
 "horizon": "observed",
 "summary": "Container queries let a component change arrangement by the width of the box it sits in. Covers containment side effects, why an element cannot query itself, size versus inline-size, collapse in shrink-to-fit contexts, naming, cq units and when viewport queries stay right.",
 "directions": [],
 "patterns": ["app-shell", "sidebar-navigation"],
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  { "label": "CSS Conditional Rules 5, Container queries (W3C Working Draft, 2025-10-30)", "url": "https://www.w3.org/TR/css-conditional-5/#container-queries", "tier": "primary" },
  { "label": "CSS Containment 3, inline-size containment", "url": "https://www.w3.org/TR/css-contain-3/#containment-inline-size", "tier": "primary" },
  { "label": "MDN, container-type (Baseline widely available, since February 2023; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/container-type", "tier": "primary" },
  { "label": "MDN, Container queries (last modified 2026-07-08)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries", "tier": "primary" },
  { "label": "MDN, Container size and style queries", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_size_and_style_queries", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim
Use a container query when a component's arrangement depends on the width it is given, and a viewport query when the page structure depends on the screen. A card in a sidebar and the same card in a main column have the same viewport but different widths; only a container query can tell them apart.

## Concepts
**What it does.** An ancestor declares `container-type`. Descendants then use `@container (width > 400px)`. Without a name, the nearest ancestor that is a size container is queried. With `container-name`, a rule can target a farther ancestor, or match by name alone. Names are case-sensitive; shorthand is `container: name / inline-size`.

**Why an element cannot query itself.** Size queries need a container whose size does not depend on its contents, otherwise a style could change the size that selected it (a loop). The spec picks the query container "from among the element's ancestor query containers"; if none qualifies the query is unknown. So the element with `container-type` is never styled by its own `@container`. Put the container on a wrapper and style the child. Measured: a `.c` rule inside `@container (min-width:200px)` did not apply to the 300px container itself, and applied to its child.

**Containment side effects.**
- `inline-size` applies style and inline-size containment: the inline intrinsic size is computed as if the element had no content. `size` does the same in both axes.
- `size` therefore collapses the height to 0 unless one is set. Measured: a container with an 80px child was 80px high with `inline-size`, 0px with `size`. Use `inline-size` unless you must query height.
- Width collapse: in a shrink-to-fit context an `inline-size` container gets the width of its padding only. Measured (Chromium 160): a 400px-wide child inside an `inline-size` container was 0px wide as a flex item without grow, 0 as `inline-block`, 0 as a float, and 20px with 10px padding. The same container as `flex:1`, or in an `auto` grid track, took the available 984px, and a non-container flex item took 400px. Give the container a width from its parent: block flow, `flex: 1`, `1fr`, or an explicit size.

**Query units.** `cqi`, `cqb`, `cqw`, `cqh`, `cqmin`, `cqmax` are 1% of the container. With no eligible container they fall back to the small viewport unit. Measured: `width:10cqi` was 100px at a 1000px viewport with no container, and 50px inside a 500px container. Bound them with `clamp()` so a container at 200px does not produce unreadable type.

**Naming.** Name containers by role (`card`, `sidebar`, `main`), not by size. Name when a query must skip a nearer container. Measured: with an inner 200px and an outer 800px container, an unnamed `(min-width:500px)` rule matched nothing (it queried the inner one); `@container outer (...)` matched.

**Nesting cost.** Every container is a containment boundary and a layout dependency. MDN says size queries need containment because querying every element would hurt performance. We found no published measurement of the cost of nested containers; practice is to put containers at component boundaries (card, panel, shell slot), not on every wrapper.

**Style queries.** `@container style(--theme: dark)` works on custom properties, and MDN states other properties are not supported in any browser (statement written February 2024; page edited later). Measured: a custom-property style query matched in Chromium 160. The spec also defines `scroll-state` containers; `container-type: scroll-state` parsed in Chromium 160. Treat both as emerging: do not make layout depend on them.

**When viewport queries remain right.** Page chrome (header height, shell, nav pattern, margins), anything fixed to the screen, `pointer`/`hover` and `orientation` changes, and print. If the same component can appear in two widths on one page, use a container query.

## Evidence
Spec sections and MDN pages above. Measurements: Chromium 160.0.8195.19 through Playwright, 2026-12-18, plain HTML, viewport 1000x700. Not tested: Safari and Firefox behaviour.

## Examples
`lp-feature-split`, `lp-page-header` and `lp-media-object` in the catalog query a container. `lp-card-collection` and `lp-kpi-row` do not need one: `auto-fill` and `auto-fit` already respond to the grid's own width. In `lp-kpi-row`, `container-type` on a subgrid item broke the row alignment. Choice of layout model inside the container: `layout-decision-framework`. Where the viewport still decides: `layout-breakpoints`.

## Mistakes
- Putting `@container` rules on the same element that has `container-type`.
- `container-type: size` on an element with no explicit height.
- A container as an unsized flex item, or inside `inline-block`, `fit-content`, or a float.
- Naming a container `narrow` or `wide`.
- Containers on every `div`.
- Querying a container for a decision about the screen (nav, safe area).
- Relying on non-custom-property style queries.

## Apply
1. Each `@container` rule styles a descendant of the container, never the container. Yes or no.
2. Containers use `inline-size` unless a height query is needed. Yes or no.
3. Each container has a width from its parent (block, `flex: 1`, `1fr`, explicit). Yes or no.
4. Container names describe a role, not a size. Yes or no.
5. A rule that must skip the nearest container names its target. Yes or no.
6. `cq*` units sit inside `clamp()`. Yes or no.
7. Containers sit at component boundaries only. Yes or no.
8. Page chrome and screen-bound decisions use viewport queries. Yes or no.
9. No layout depends on `scroll-state` or non-custom-property style queries. Yes or no.
10. The component was checked at its narrowest and widest container in the app, not only at viewport widths. Yes or no.

## Limits
Specification is a Working Draft (css-conditional-5); size queries are Baseline widely available but style and scroll-state queries are less settled. No cost data for nesting depth. Print and iframe behaviour were not tested.

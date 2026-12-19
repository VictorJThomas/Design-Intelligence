---json
{
  "id": "case-layout-polaris",
  "title": "Shopify Polaris: flex page layout with child-owned gutters, then a move to container-query web components",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "The archived Polaris React library built Page and Layout from Flexbox with negative-margin gutters and min-width guards, and kept Grid for an opt-in 6/12-column primitive. Its replacement, Polaris Web Components (released 2025-10-01 per the archive README), documents Grid and Stack with container-query strings. Read from the archived source and the current docs.",
  "directions": [],
  "patterns": ["app-shell", "settings", "dashboard-overview"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "Shopify/polaris-react-archive README at commit 3f7954a (archived, deprecation notice; read 2026-12-18)", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/README.md", "tier": "primary"},
    {"label": "Layout.module.css at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-react/src/components/Layout/Layout.module.css", "tier": "primary"},
    {"label": "Page.module.css at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-react/src/components/Page/Page.module.css", "tier": "primary"},
    {"label": "page-layout mixin at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-react/postcss-mixins/page-layout.css", "tier": "primary"},
    {"label": "Grid.module.css at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-react/src/components/Grid/Grid.module.css", "tier": "primary"},
    {"label": "BlockStack.module.css, InlineStack.module.css, InlineGrid.module.css at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-react/src/components/InlineGrid/InlineGrid.module.css", "tier": "primary"},
    {"label": "polaris-tokens breakpoints.ts at commit 3f7954a", "url": "https://github.com/Shopify/polaris-react-archive/blob/3f7954ae42fabf26d63cee68c23ceebfd7ef0972/polaris-tokens/src/themes/base/breakpoints.ts", "tier": "primary"},
    {"label": "Polaris web components: Grid (shopify.dev, read 2026-12-18)", "url": "https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/grid", "tier": "primary"},
    {"label": "Polaris web components: Stack (shopify.dev, read 2026-12-18)", "url": "https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack", "tier": "primary"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
Polaris shows two eras of one system. The React era (archived) used Flexbox for the page and a wrapping Layout whose gutters were made by negative margin on the parent and positive margin on every child; Grid was a separate, opt-in primitive. The web-component era keeps the same split (Stack for linear, Grid for matrices) but lets each prop take a container query. The transferable lesson: a layout primitive that must work inside an iframe of unknown width (an embedded admin app) should respond to its container, not the viewport.

## Status of the sources
**Verified:** `Shopify/polaris` redirects to `Shopify/polaris-react-archive`. The GitHub API reports it archived; the last push was 2026-09-11 and the last commit 2026-09-09 (read 2026-12-18). Its README says the React library is deprecated, and that "On October 1, 2025" Polaris Web Components were released for app development. So the React sources below describe the superseded implementation. The web-component source is not in a public repo I could find, so web-component claims come from the docs pages only.

## Screens
No capture was made for this study; the evidence is source and documentation text. No reference id.

| Page | URL | Date | Viewports |
|---|---|---|---|
| Polaris web components, Grid docs | https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/grid | 2026-12-18 | not rendered |
| Polaris web components, Stack docs | https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/stack | 2026-12-18 | not rendered |

## Evidence
All source links are commit 3f7954a of the archive.

**Page level.**
- **Verified (source):** `Page` applies a mixin that sets `margin: 0 auto; padding: 0` and `max-width` to primary-max plus secondary-max plus inner spacing; at the `sm` breakpoint and up, `padding: 0 var(--p-space-600)` (`page-layout.css` L1-12). So the page is a centred block whose cap is the sum of its two columns. `fullWidth` removes the cap; `narrowWidth` caps at the primary max (`Page.module.css` L19-26).
- **Verified (source):** the page's content padding is vertical only and steps at `md`: `padding: space-200 0`, then `padding-top: space-500` (`Page.module.css` L28-34).

**Section level (Layout).** This is the strongest evidence in the study.
- **Verified (source):** `.Layout` is `display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-start`, with `margin-top` and `margin-left` of `-1 * space-400` (`Layout.module.css` L1-7).
- **Child-owned gutter, Verified (source):** each `.Section` and `.AnnotatedSection` carries `margin-top` and `margin-left` of `space-400` and `max-width: calc(100% - space-400)` (L54-58). The negative margin on the parent cancels the first child's offset. The space is owned by the children, the opposite of the "parent owns outer spacing" rule.
- **Minimum-size guards, Verified (source):** primary `Section` is `flex: var(--pg-layout-relative-size) ... var(--pg-layout-width-primary-min)` with `min-width: 51%` (L22-27); secondary sections and the annotation column use `min-width: 0` (L40, L46, L50, L91). **Inferred:** the 51% floor on the primary column makes the primary and secondary columns unable to share a row below a certain width, so the secondary column wraps beneath: wrapping is how the layout collapses. The token values behind `--pg-layout-*` were not found, so the actual widths are not stated.
- **Media use:** one rule at `md-up` adds bottom padding to the annotation (L84-87). Most responsiveness is `flex-wrap` plus the 51% floor, not media queries.
- **Divider rule between stacked annotated sections:** `+ .AnnotatedSection` gets a top border and padding (L60-63); the separator is a sibling selector, owned by the section that follows.

**Component level (stacks and grids).**
- **Verified (source):** `BlockStack` and `InlineStack` are `display: flex` with `gap` from a responsive-props mixin (`BlockStack.module.css` L8; `InlineStack.module.css` L4). `InlineGrid` is `display: grid` with `gap` and `grid-template-columns` from the same mixin (`InlineGrid.module.css` L9).
- **Verified (source):** `Grid` declares 6 columns at the smallest size and 12 from `lg` up, each as `repeat(var(--pc-grid-columns-*), minmax(0, 1fr))`, with default gap `space-400` (`Grid.module.css` L9-13, L17, L21). The `minmax(0, 1fr)` is the guard: a long word cannot widen a track.
- **Breakpoints, Verified (source):** `breakpoints.ts` lists xs 0, sm 490, md 768, lg 1040 and xl 1440 px. The library's 768 matches `md`; 490, 1040 and 1440 are Polaris's own.

**What changed in the web components (documentation, not source).**
- The Grid page says Grid "follows the CSS grid layout pattern", and "For simpler linear layouts (horizontal or vertical), use stack". `gridTemplateColumns` takes a custom string (default `none`), so the track list is the author's, not a fixed 12.
- The prop type listing includes `@container${string}`: "Container query string for conditional responsive styling based on container size." So a prop such as `gap` can differ per container width. **Inferred:** the components set `container-type` themselves; the docs text does not say.
- The Stack page says Stack "organizes elements horizontally or vertically", supports gap, alignment, wrapping and distribution.

## Responsive
- React era: **Inferred** from source, columns wrap by `flex-wrap` and the 51% floor; Grid changes columns at five viewport breakpoints (L23-50 of `Grid.module.css`). Not rendered.
- Web-component era: container queries replace viewport breakpoints, per the prop type. Not rendered.
- No computed-style or capture evidence in this study.

## Consistency
Spacing comes from one token set in both eras (`--p-space-*` in React; named sizes `small-500 ... large-500` in the web components, per the Grid docs). The React Layout hand-built gutters per child, so a new child type had to remember its own margin; the web-component Grid and Stack docs list a `gap` property on the parent (Observed in the docs text); whether a Layout-like component remains was not checked. This is the migration this library recommends, but only half of it is shown here.

## Apply
1. Prefer `gap` on the parent. If you inherit a negative-margin gutter, treat it as legacy and do not add children with their own margin.
2. Use `minmax(0, 1fr)` for every flexible track so content cannot widen it.
3. For a two-column page where one column must stay primary, give it a percentage min-width plus `flex-wrap`, and let the other wrap below it.
4. Let a primitive that may be embedded respond to its container (`@container`) and keep viewport media for the shell.
5. Keep Stack (one axis) and Grid (two axes) as separate primitives; pick by job.

## Limits
- The React repository is archived. Source reading says how Polaris was built, not how it is built now.
- No rendered evidence. Web-component claims come from documentation text and could not be checked against source or a live page.
- The `--pg-layout-*` values were not located, so column widths are not stated.
- Confidence is medium for this reason: strong first-hand source for the superseded code, documentation only for the current one.

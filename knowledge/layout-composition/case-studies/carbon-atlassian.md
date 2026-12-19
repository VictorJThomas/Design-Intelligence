---json
{
  "id": "case-layout-carbon-atlassian",
  "title": "Carbon and Atlassian compared: a column grid with margin gutters versus gap tokens on primitives",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Carbon's 2x Grid is a CSS grid of 4, 8 or 16 columns whose 32 px gutters are margins inside the columns (no gap), with a nested grid that redeclares the tracks instead of using subgrid, and a flex fallback that React still selects by default. Atlassian ships no column grid: its Flex, Stack, Inline and Grid primitives take gap only from space tokens, and its page shell is a named-area grid.",
  "directions": [],
  "patterns": ["app-shell", "documentation"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "carbon-design-system/carbon packages/grid/scss/_css-grid.scss at commit 655ba0d, read 2026-12-18", "url": "https://github.com/carbon-design-system/carbon/blob/655ba0dfdbcb66f1689b5a67b96d89c29648e0cc/packages/grid/scss/_css-grid.scss", "tier": "primary"},
    {"label": "carbon packages/grid/scss/_config.scss at commit 655ba0d (breakpoints, gutters)", "url": "https://github.com/carbon-design-system/carbon/blob/655ba0dfdbcb66f1689b5a67b96d89c29648e0cc/packages/grid/scss/_config.scss", "tier": "primary"},
    {"label": "carbon packages/grid/scss/_flex-grid.scss at commit 655ba0d", "url": "https://github.com/carbon-design-system/carbon/blob/655ba0dfdbcb66f1689b5a67b96d89c29648e0cc/packages/grid/scss/_flex-grid.scss", "tier": "primary"},
    {"label": "carbon packages/react/src/components/Grid/Grid.tsx at commit 655ba0d (feature flag)", "url": "https://github.com/carbon-design-system/carbon/blob/655ba0dfdbcb66f1689b5a67b96d89c29648e0cc/packages/react/src/components/Grid/Grid.tsx", "tier": "primary"},
    {"label": "Carbon 2x Grid documentation page (captured 2026-12-18; page shows last updated Sep 25, 2026)", "url": "https://carbondesignsystem.com/elements/2x-grid/overview/", "tier": "primary"},
    {"label": "@atlaskit/primitives 23.2.0 grid.js (published npm build, read 2026-12-18)", "url": "https://unpkg.com/@atlaskit/primitives@23.2.0/dist/es2019/compiled/components/grid.js", "tier": "primary"},
    {"label": "@atlaskit/primitives 23.2.0 stack.js", "url": "https://unpkg.com/@atlaskit/primitives@23.2.0/dist/es2019/compiled/components/stack.js", "tier": "primary"},
    {"label": "@atlaskit/primitives 23.2.0 inline.js", "url": "https://unpkg.com/@atlaskit/primitives@23.2.0/dist/es2019/compiled/components/inline.js", "tier": "primary"},
    {"label": "@atlaskit/page-layout 5.5.12 page-layout.js (marked deprecated)", "url": "https://unpkg.com/@atlaskit/page-layout@5.5.12/dist/es2019/components/slots/page-layout.js", "tier": "primary"},
    {"label": "@atlaskit/navigation-system 12.3.2 root.compiled.css", "url": "https://unpkg.com/@atlaskit/navigation-system@12.3.2/dist/es2019/ui/page-layout/root.compiled.css", "tier": "primary"},
    {"label": "Reference entry: carbon-2x-grid", "url": "internal:references/entries/carbon-2x-grid.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
Two enterprise systems answer "who owns the gutter" in opposite ways. Carbon puts it in the column (margin on each side, no `gap`), which lets a nested grid cancel the gutter with a negative margin and stay on the parent's lines. Atlassian puts it on the parent (`gap` with a closed list of space tokens) and offers no column grid at all. Both guard every flexible track with `minmax(0, 1fr)`. Atlassian's page shell is Grid with named areas; Carbon's own docs page is laid out on its Grid, but Carbon's React `Grid` still renders the older Flexbox implementation unless a feature flag is on.

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| Carbon 2x Grid, Overview | https://carbondesignsystem.com/elements/2x-grid/overview/ | 2026-12-18 | 390, 834, 1440, 1920 | `carbon-2x-grid` |

I opened the 390 and 1440 PNGs. The 834 and 1920 figures come from `layout.json` only. Atlassian was read in source (npm builds); no screen was captured.

## Evidence
Carbon links use commit 655ba0d. Atlassian links are pinned npm versions. Atlassian's own repository is a Bitbucket mirror that was not read.

**Carbon, system level (the grid).**
- **Breakpoints, Verified (source):** sm 320 px, 4 columns, margin 0; md 672 px, 8 columns, margin 16 px; lg 1056 px, 16 columns, margin 16 px; xlg 1312 px, 16 columns, margin 16 px; max 1584 px, 16 columns, margin 24 px. Gutter 32 px, condensed 1 px (`_config.scss` L27-64). Media are `min-width` (`_breakpoint.scss`).
- **Variables by breakpoint, Verified (source):** the mixin writes `--cds-grid-columns` and `--cds-grid-margin` on `:root`, and only where a value changes (`_css-grid.scss` L42-84). The grid element then reads them once.
- **Model and guard, Verified (source):** `.cds--css-grid` is `display: grid; grid-template-columns: repeat(var(--cds-grid-columns), minmax(0, 1fr)); inline-size: 100%; margin-inline: auto; max-inline-size: <largest breakpoint>; padding-inline: var(--cds-grid-margin)` (L89-106). Responsive column counts need no media query on the items, only the variable.
- **Gutter ownership, Verified (source):** there is no `gap`. The column class has `margin-inline: gutter/2 gutter/2` (L122-134). `narrow` zeros the start margin (L141-143), `condensed` swaps the gutter variable (L146-152), and `with-row-gap` adds `row-gap` equal to the gutter (L160-167). The flex fallback uses the same idea with `padding-inline: gutter * 0.5` (`_flex-grid.scss` L39).
- **Nested grid, Verified (source):** `.cds--subgrid` is `display: grid; grid-template-columns: repeat(var(--cds-grid-columns), minmax(0, 1fr))` with a negative inline margin equal to the column's gutter margin (L186-196). It does not use the CSS `subgrid` keyword (no `grid-template-columns: subgrid` in this file). It reuses the same column count and cancels the margin, so tracks stay aligned only because both grids use the same variable and width. Spanning percentages change the variable: `col-span-50` sets `--cds-grid-columns` to half (L302-306).
- **Default implementation, Verified (source):** React `Grid` renders `CSSGrid` only if the feature flag `enable-css-grid` is on, otherwise `FlexGrid` (`Grid.tsx` L15-21). The flex version uses `flex: 0 0 <percent>` plus `max-inline-size: <percent>` per column (`_flex-grid.scss` L70-71) on a `display: flex` row (L162).
- **Observed and Verified (docs page, computed):** the page's grid wrapper has `display: grid`, gap `normal`, and 4 tracks of 97.5 px at 390, 8 of 100.25 px at 834, 16 of 69.64 px at 1440, 16 of 96 px at 1920. At 1920 it is 1584 px wide at x=312, the max in source. The nested `cds--subgrid` elements have 12 tracks of the same width at 1440 and 1920 (836 and 1152 px wide), so the text column spans 12 of 16 columns. Track widths multiplied by count equal the grid width, which fits "gutter inside the column" (no gap).

**Carbon, page level (the docs shell).** **Observed (1440):** a fixed header (48 px), a fixed side nav (256 px) and a main area of 1184 px (`main` rect 256,48,1184,20392). At 390 the side nav is off-screen at x=-256 and a menu button replaces it; a collapsed "On this page" bar is pinned at the bottom of the screen. **Observed:** the page header and tab row (Overview, Guidelines, Code) sit in a white card above the grey content field; the tab row is `position: sticky`.

**Atlassian, component level (primitives).**
- **Verified (source):** `Stack` renders `Flex` with `direction: "column"`, `gap: space` and `justifyContent` (`stack.js` L41-51; default `alignBlock` is `stretch`, L31). `Inline` renders `Flex` with `direction: "row"`, `wrap` only if `shouldWrap` (default `false`, L38, L64) and default `alignBlock` of `start`, L37. `Grid` is `display: grid` with `gridAutoFlow`, `gap`, `rowGap`, `columnGap` props (grid.js; the compiled CSS lists `display:grid` and the five `grid-auto-flow` values).
- **Spacing is closed, Verified (source):** gap maps accept 21 keys: `space.0`, `space.025` ... `space.1000`, and `space.gap.xxsmall` to `space.gap.xxlarge` (`grid.js` L6-27). There is no way to pass a pixel value.
- **Observed discrepancy (weak):** the JSDoc example in `grid.js` writes `gridColumns="1fr 1fr"`, but `gridColumns` is not among the destructured props, so tracks must come through `xcss`. Not tested in a running app.
- **What the system forbids:** disable comments in `page-layout.js` name lint rules (`ui-styling-standard/no-unsafe-values`, `no-imported-style-values`, `design-system/no-nested-styles`, `use-compiled`, L8, L20, L39, L46), so the authors needed an explicit override to write raw values. **Inferred:** these rules are on for the system's own code.

**Atlassian, page level.**
- **Deprecated shell, Verified (source):** `@atlaskit/page-layout` 5.5.12 is a `display: grid; height: 100%` with `grid-template-areas` `left-panel banner right-panel / left-panel top-navigation right-panel / left-panel content right-panel`, columns `LEFT_PANEL_WIDTH minmax(0, 1fr) RIGHT_PANEL_WIDTH` and rows `banner-height top-nav-height auto` (L19-44). Below the `sm` media helper the right panel is dropped and columns become `LEFT minmax(0, 1fr)` (L45-52). Its JSDoc marks it `@deprecated`, pointing to `@atlaskit/navigation-system` (L62).
- **Current shell, Verified (delivered CSS):** `navigation-system` 12.3.2's root is `display: grid`, default `grid-template-areas: "banner" "top-bar" "main" "aside"`, columns `minmax(0, 1fr)`, rows `auto auto 1fr auto`. From `min-width: 64rem` (1024 px at a 16 px root) it becomes four columns `auto auto minmax(0, 1fr) auto` with areas for ribbon, side-nav, main and aside. There is also a `40rem` rule for a chat panel. So at the narrow end it is one stacked column; at wide it is a nav-plus-main grid whose main track is the only flexible one.
- **Not found:** `@container` in the files read; changes are media based.

## Responsive
- Carbon: the viewport picks the column count (4, 8, 16) through variables; items only choose spans. **Observed:** the same overview page shows 4, 8 and 16 tracks at 390, 834 and 1440 px, and no horizontal scroll.
- Atlassian: single column below 1024 px, named-area grid above (navigation-system); the older page-layout dropped its right panel below `sm`.

## Consistency
Carbon enforces alignment by arithmetic: the same variable, the same column count, and gutters that cancel. Atlassian enforces it by vocabulary: only token gaps and named areas can be written. Carbon's rule fails if two nested grids use different variables; Atlassian's fails only where authors bypass the primitives. Carbon's React default still being the flex grid means a team may mix two grids without noticing.

## Apply
1. For a content page with many blocks, define column count and margin as variables per breakpoint, and place content by spans.
2. If nested grids must align with the parent, use `gap` on the parent and real `subgrid` in new code (`layout-grid-advanced`). Carbon's margin gutter cancelled by a negative margin is a working older technique; keep it only where you inherit it.
3. For an app shell, use named grid areas with a `minmax(0, 1fr)` main track; collapse to one column below a documented width.
4. Accept `gap` only from a token list; reject pixel values in review.
5. Treat `1fr` alone as a bug; write `minmax(0, 1fr)`.

## Limits
- Carbon: the source shows the framework, and one docs page shows it in use; no product UI was captured. The docs site may add its own rules.
- Atlassian: published builds, not the source repository; compiled CSS class hashes hide authored intent. No page was rendered, so no number here is a measurement of an Atlassian screen.
- Pixel values for Atlassian space tokens were not read.
- "Observed discrepancy" about `gridColumns` is the weakest claim here.

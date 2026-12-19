---json
{
  "id": "case-layout-shadcn-radix",
  "title": "shadcn/ui and Radix Themes: flex app shell, container-query KPI grid, and layout primitives that hold almost no policy",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "The shadcn/ui sidebar is a flex row with a fixed-position panel and an in-flow spacer of the same width; the dashboard-01 block stacks sections with flex gap and puts its KPI cards in a Grid whose columns follow container queries. Radix Themes Flex, Grid and Box are near-empty wrappers whose only built-in guard is minmax(0, 1fr).",
  "directions": [],
  "patterns": ["app-shell", "sidebar-navigation", "dashboard-overview", "kpi-cards"],
  "stance": "n/a",
  "confidence": "high",
  "sources": [
    {"label": "shadcn-ui/ui sidebar.tsx (new-york-v4) at commit b37b8de, read 2026-12-18", "url": "https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/registry/new-york-v4/ui/sidebar.tsx", "tier": "primary"},
    {"label": "shadcn-ui/ui dashboard-01 page.tsx at commit b37b8de", "url": "https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/registry/new-york-v4/blocks/dashboard-01/page.tsx", "tier": "primary"},
    {"label": "shadcn-ui/ui dashboard-01 section-cards.tsx at commit b37b8de", "url": "https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/registry/new-york-v4/blocks/dashboard-01/components/section-cards.tsx", "tier": "primary"},
    {"label": "shadcn-ui/ui dashboard-01 site-header.tsx at commit b37b8de", "url": "https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/registry/new-york-v4/blocks/dashboard-01/components/site-header.tsx", "tier": "primary"},
    {"label": "shadcn-ui/ui use-mobile.ts at commit b37b8de", "url": "https://github.com/shadcn-ui/ui/blob/b37b8de86abf8da35698ac8a0249118959330ed6/apps/v4/registry/new-york-v4/hooks/use-mobile.ts", "tier": "primary"},
    {"label": "shadcn/ui Blocks page (captured 2026-12-18)", "url": "https://ui.shadcn.com/blocks", "tier": "primary"},
    {"label": "shadcn/ui Sidebar docs page (captured 2026-12-18)", "url": "https://ui.shadcn.com/docs/components/radix/sidebar", "tier": "primary"},
    {"label": "radix-ui/themes flex.css, grid.css, container.css, section.css, box.css at commit 1faff10 (repo last pushed 2026-04-11)", "url": "https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/grid.css", "tier": "primary"},
    {"label": "radix-ui/themes container.css at commit 1faff10", "url": "https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/components/container.css", "tier": "primary"},
    {"label": "radix-ui/themes breakpoints.css at commit 1faff10", "url": "https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/styles/breakpoints.css", "tier": "primary"},
    {"label": "radix-ui/themes grid-template-columns.css at commit 1faff10", "url": "https://github.com/radix-ui/themes/blob/1faff10ac26ae17f09944d418c6949b93fc6b566/packages/radix-ui-themes/src/styles/utilities/grid-template-columns.css", "tier": "primary"},
    {"label": "Radix Themes Grid docs page (captured 2026-12-18)", "url": "https://www.radix-ui.com/themes/docs/components/grid", "tier": "primary"},
    {"label": "Reference entry: shadcn-blocks", "url": "internal:references/entries/shadcn-blocks.json", "tier": "internal"},
    {"label": "Reference entry: radix-dialog-docs", "url": "internal:references/entries/radix-dialog-docs.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
shadcn/ui builds the app shell with Flexbox, not Grid, and uses Grid only where the job is a matrix (KPI cards), switching its columns with container queries instead of viewport media. Radix Themes goes the other way on policy: its layout components carry almost none. Both agree on one rule: every flexible grid track is `minmax(0, 1fr)`, never bare `1fr`. Common advice says "Grid for pages, Flex for components"; the shadcn shell contradicts it.

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| shadcn Blocks (dashboard-01 preview) | https://ui.shadcn.com/blocks | 2026-12-18 | 390, 834, 1440, 1920 | `shadcn-blocks` (state `blocks`) |
| shadcn Sidebar docs | https://ui.shadcn.com/docs/components/radix/sidebar | 2026-12-18 | 390, 834, 1440, 1920 | `shadcn-blocks` (state `sidebar-docs`) |
| Radix Themes Grid docs | https://www.radix-ui.com/themes/docs/components/grid | 2026-12-18 | 390, 834, 1440, 1920 | `radix-dialog-docs` (state `themes-grid-docs`) |

I opened the 1440 captures of all three and the 390 capture of the Sidebar docs. Other widths are cited only as computed numbers from `layout.json`.

## Evidence
shadcn links use commit b37b8de (read 2026-12-18); Radix links use commit 1faff10.

**Page level: the sidebar shell.**
- **Verified (source):** the provider is `flex min-h-svh w-full` (`sidebar.tsx` L142). On desktop (`md:block`, L210) the sidebar renders two elements: an in-flow "gap" spacer `relative w-(--sidebar-width)` that "handles the sidebar gap on desktop" (L217-227), and the real panel, `fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) ... md:flex` (L232). So the page is Flex; the sidebar is out of flow; a spacer reserves its width. Collapsing the sidebar animates the spacer's `width` (L221-226). Nothing is a grid column.
- **Verified (source):** width tokens are 16 rem, 18 rem on mobile and 3 rem collapsed (L30-32). Below 768 px (`useIsMobile` uses `max-width: 767px`, `use-mobile.ts` L3-9) the sidebar becomes a sheet (L190-193).
- **Content inset, Verified (source):** `SidebarInset` is `relative flex w-full flex-1 flex-col`; in the inset variant it adds margin, `rounded-xl` and `shadow-sm` from `md` up (L307-314). The `<main>` has no `min-w-0` in this file; the menu and group parts do (L390, L459).
- **Observed (capture, 1440):** the live Blocks page shows dashboard-01 inside a 1336 px frame, with sidebar about 288 px and content beside it. **Verified (computed, Docs page):** the docs shell element carrying the `group/sidebar-wrapper` class is `display: grid; grid-template-columns: 288px 1136px` at 1440 (a different element from the component shell above). **Inferred:** the docs site passes a grid class onto the same wrapper; the component default is flex.

**Section level: dashboard-01.**
- **Verified (source):** `page.tsx` sets `--sidebar-width: calc(var(--spacing) * 72)` and `--header-height: calc(var(--spacing) * 12)` (L15-22) on the provider: shell sizes are variables set by the page, not props.
- **Parent-owned vertical rhythm, Verified (source):** the stack of sections is `flex flex-col gap-4 py-4 md:gap-6 md:py-6` (L28). Gap grows at `md`, a viewport query.
- **Child-owned inline padding, Verified (source):** each section brings its own `px-4 lg:px-6`: the KPI grid (`section-cards.tsx` L15) and the chart wrapper (`page.tsx` L30). The header repeats `px-4 lg:px-6` (`site-header.tsx` L8). Vertical space belongs to the parent, horizontal padding to each child. The shared tokens keep them aligned; one missed `px-4` breaks the left edge.
- **Container queries, Verified (source):** the content wrapper is `@container/main` (page.tsx L27); the KPI grid is `grid grid-cols-1 gap-4 ... @xl/main:grid-cols-2 @5xl/main:grid-cols-4` (`section-cards.tsx` L15) and each card is `@container/card` (L16). So the KPI columns depend on the width of the main area, which changes when the sidebar collapses, not on the viewport. The pixel values behind `@xl` and `@5xl` were not read.
- **Header, Verified (source):** `flex h-(--header-height) shrink-0 items-center gap-2 border-b`; the action cluster takes `ml-auto` and its button is `hidden sm:flex` (`site-header.tsx` L7, L15-16). An auto margin pushes actions to the far edge; one item is hidden on small screens.

**Component level: sidebar internals.** **Verified (source):** menus are `flex w-full min-w-0 flex-col gap-1` (L459); the scrolling content region is `min-h-0 flex-1 flex-col gap-2 overflow-auto` (L377); menu buttons are `flex w-full items-center gap-2 overflow-hidden ... text-left` (L477). Minimum-size guards (`min-w-0`, `min-h-0`, `overflow-hidden`) are set on each flex parent that holds text, so rows truncate instead of stretching the sidebar.

**Radix Themes.**
- **Verified (source):** `.rt-Flex` is `display: flex; justify-content: flex-start` and nothing else (`flex.css` L1-6). `.rt-Box` is `display: block` (`box.css` L1-4). `.rt-Grid` is `display: grid; align-items: stretch; grid-template-columns: minmax(0, 1fr); grid-template-rows: none` (`grid.css` L1-10). The `columns` prop is a closed list `'1'` to `'9'` (`grid.props.tsx` L8) and emits `repeat(N, minmax(0, 1fr))` (`grid-template-columns.css` L5-13).
- **Container and section, Verified (source):** `Container` is a flex column with `align-items: center; flex-shrink: 0; flex-grow: 1`, and an inner element with `width: 100%` and `max-width` of 448, 688, 880 or 1136 px for sizes 1 to 4 (`container.css` L1-41). `Section` adds only block padding (space-5, space-7, space-9, or 80 px times the scaling factor; `section.css` L6-24). The cap lives on the inner element, so the outer can fill the row and the inner centres.
- **Spacing and breakpoints, Verified (source):** gap is a utility class per token (`rt-r-gap-0` to `rt-r-gap-6` seen in the part read) (`gap.css`); breakpoints are viewport media at 520, 768, 1024, 1280 and 1640 px (`breakpoints.css` L1-5). **Not found:** `@container` in the five layout files read. (The delivered CSS of the Radix docs page had 0 `@container` and 112 rules under `(min-width:520px)`, layout-probe count.)
- **Observed (computed, docs page, 1440):** the docs shell is a Radix `rt-Flex` row; the right "Quick nav" is fixed, 250 px wide at x=1190; the reading column is about 728 px wide at x=429.

## Responsive
- **Observed:** the shadcn Sidebar docs page at 390 px collapses the left menu and "On this page" aside into a header "Menu" button and shows only the article; the live demo is clipped inside a rounded frame (390 image).
- **Verified (source):** the app shell changes structure at 768 px (`md`) and the KPI grid changes at container widths. Header and gap changes use viewport media. Two systems of change run side by side: viewport for the shell, container for the content.
- Radix props take responsive objects (the props file's own examples are `display={{ sm: 'none', lg: 'grid' }}` and `wrap={{ sm: 'wrap', lg: 'nowrap' }}`); the only breakpoints offered are viewport ones.

## Consistency
shadcn passes sizes as CSS variables (`--sidebar-width`, `--header-height`) and reads them from every region, so the sidebar, header and inset agree without shared state. The weak point is child-owned `px-4 lg:px-6`: nothing enforces it. Radix has less to be inconsistent about because `Flex`, `Grid` and `Box` carry no spacing of their own; all gap and padding come in through tokens named in props.

## Apply
1. Keep a flex shell with a fixed or sticky side panel; add an in-flow spacer or a left offset equal to its width. Animate one width.
2. Set shell sizes as variables on the root and read them in every region.
3. Give the parent the vertical `gap`. If children keep their own inline padding, centralise it in one token and check the left edges.
4. Choose KPI columns by container width (`@container`), so a collapsed sidebar can give an extra column.
5. Use `minmax(0, 1fr)` for flexible tracks; put `min-w-0` on each flex parent holding text.
6. Put the max-width on an inner element and let the outer fill the row.

## Limits
- shadcn blocks are copied into the user's project; this is the starting point, not what a product ships.
- The dashboard preview sits in an iframe-like frame; its internals were read in source, not measured in the capture.
- Radix Themes source shows what is shipped by default. Apps may override it in many ways.
- The `@xl/main` and `@5xl/main` widths were not read, so no pixel values are stated for them.
- The 390 and 1920 captures of Blocks and Radix were not opened, so nothing here relies on them.

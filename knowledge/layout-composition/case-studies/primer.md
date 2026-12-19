---json
{
  "id": "case-layout-primer",
  "title": "Primer (GitHub): a flex page shell, a grid page header, and a closed vocabulary for space",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Primer React's PageLayout composes a whole page with Flexbox (flex-wrap, order variables, a flex-basis 0 content region), while its much smaller PageHeader uses Grid with named areas. The reverse of the usual advice. Spacing is owned by the layout parent and limited to three named sizes; the pane keeps a token width and drops below the content under 768 px.",
  "directions": [],
  "patterns": ["app-shell", "detail-panel", "header-toolbar"],
  "stance": "n/a",
  "confidence": "high",
  "sources": [
    {"label": "primer/react PageLayout.module.css at commit 8257ccf (read 2026-12-18)", "url": "https://github.com/primer/react/blob/8257ccf5901586885a9926b06b85a0addca652cc/packages/react/src/PageLayout/PageLayout.module.css", "tier": "primary"},
    {"label": "primer/react PageHeader.module.css at commit 8257ccf", "url": "https://github.com/primer/react/blob/8257ccf5901586885a9926b06b85a0addca652cc/packages/react/src/PageHeader/PageHeader.module.css", "tier": "primary"},
    {"label": "primer/react Stack.module.css at commit 8257ccf", "url": "https://github.com/primer/react/blob/8257ccf5901586885a9926b06b85a0addca652cc/packages/react/src/Stack/Stack.module.css", "tier": "primary"},
    {"label": "primer/react PageLayout.docs.json at commit 8257ccf (status alpha, prop types)", "url": "https://github.com/primer/react/blob/8257ccf5901586885a9926b06b85a0addca652cc/packages/react/src/PageLayout/PageLayout.docs.json", "tier": "primary"},
    {"label": "primer/primitives viewport.json5 at commit 1aac1ff (viewportRange media)", "url": "https://github.com/primer/primitives/blob/1aac1ff0281f01629cdab35f41a412b079f6452c/src/tokens/functional/size/viewport.json5", "tier": "primary"},
    {"label": "primer/primitives breakpoints.json5 at commit 1aac1ff", "url": "https://github.com/primer/primitives/blob/1aac1ff0281f01629cdab35f41a412b079f6452c/src/tokens/functional/size/breakpoints.json5", "tier": "primary"},
    {"label": "Primer React Storybook, PageLayout pull request story (captured 2026-12-18)", "url": "https://primer.style/react/storybook/iframe.html?id=components-pagelayout-features--pull-request-page&viewMode=story", "tier": "primary"},
    {"label": "Reference entry: primer-page-layout", "url": "internal:references/entries/primer-page-layout.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
Primer does not follow "Grid for pages, Flex for components". Its page layout (`PageLayout`: header, content, pane, footer) is Flexbox. Its page header (`PageHeader`: context row, title row, description, navigation) is Grid with named areas. The reason shows in the code: the page has one variable region (content) next to fixed-width regions that must reorder, and Flex with `order` does that. The header has rows whose cells must line up in columns, and Grid does that. Choose the model by the job (reorder and absorb leftover space versus align cells in two axes), not by the size of the thing.

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| PageLayout, pull request story (Storybook) | https://primer.style/react/storybook/iframe.html?id=components-pagelayout-features--pull-request-page&viewMode=story | 2026-12-18 | 390, 834, 1440, 1920 | `primer-page-layout` |

I opened all four PNGs. The story is placeholder content with a deliberate long-text box, not a product page.

## Evidence
Source links use commit 8257ccf (primer/react, read 2026-12-18; the repo is not archived).

**Page level (PageLayout).**
- **Verified (source):** the wrapper is `display: flex; flex-wrap: wrap` and caps its width with named values: 768, 1012, 1280 px or 100% (`PageLayout.module.css` L72-96). The page is centred with auto margins and keeps the cap, so 1440 and 1920 give the same 1280 px block. **Verified (computed):** header and content row measured 1280 px wide at x=80 (1440) and x=320 (1920).
- **Verified (source):** regions get an order variable (header 0, pane-start 1, content 2, pane-end 3, footer 4; L14-19). The pane changes `flex-direction` and `order` under the narrow range, so it moves above or below the content without changing the DOM (L431-450).
- **Minimum-size guards, Verified (source):** the content wrapper sets `min-width: 1px`, `flex-basis: 0`, `flex-grow: 1`, `flex-shrink: 1`. The comment says why: overflowing content must not push the pane to the next line, and without `flex-basis: 0` the content wraps on wide screens (L353-367). The pane is `overflow: auto` from 768 px (L597-599). So the guard is a flex-basis of zero plus a near-zero min width, not `min-width: 0`.
- **Spacing owner, Verified (source):** the root holds the padding (`padding: var(--spacing)`, L69), and the pane wrapper receives `margin-left` or `margin-right` from `--spacing-column` (L488-498). The pane itself does not carry outer margin. Values are 16 px and 24 px (`--spacing-normal` switches at 1012 px, L21-28). **Observed:** gap between main and pane 24 px at 1440 (main ends at x=1040, pane starts at 1064), 16 px at 834.
- **Pane width:** tokens 240/256 px at 768, 256/296/320 px at 1012 and above (L30-49). **Observed:** pane 256 px at 834, 296 px at 1440 and 1920; main 498, 960, 960 px.
- **Sticky and fullscreen:** the pane can be `position: sticky` with `max-height: 100vh` (L478-483). The sidebar variant fixes the whole page to a row of `[Sidebar] | [Header + Content + Footer]` and, at narrow widths, can become a fixed full-screen layer (L753-822).

**Section level (PageHeader).** **Verified (source):** `display: grid; grid-template-columns: auto auto auto auto 1fr` with four rows of named areas: context-area, then leading-action / breadcrumbs / title-area / trailing-action / actions, then description, then navigation (`PageHeader.module.css` L22-30). The title area inside it is `display: flex` (about L240). So one component uses both: Grid to place cells, Flex inside each cell.

**Component level (Stack).** **Verified (source):** `display: flex; flex-flow: column; gap: var(--stack-gap, ...)` (`Stack.module.css` L1-6). Items are `flex: 0 1 auto; min-inline-size: 0` (L567-569): the guard lives on the item, so the stack never needs to know its content. Gap, padding, direction, align, justify and wrap each have a responsive attribute per viewport range.

**System level.**
- **What the system forbids, Verified (source):** the props are closed enums. `padding`, `columnGap` and `rowGap` accept only `'none' | 'condensed' | 'normal'` (`PageLayout.docs.json`); Stack gap and padding accept none, tight, condensed, cozy, normal, spacious (Stack.module.css L60-88). There is no numeric gap. The `stylelint-disable primer/spacing` comments in the CSS show that a lint rule exists for raw spacing values.
- **Viewport vocabulary, Verified (source, delivered CSS):** `--viewportRange-narrow` is `max-width: breakpoint.medium - 0.02px`, `regular` is `min-width: medium`, `wide` is `min-width: xxlarge` (`viewport.json5` L3-18); medium is 768 px and xxlarge 1400 px (`breakpoints.json5` L24, L54). The story's delivered CSS shows `(width<=calc(48rem - .02px))` and `(width>=87.5rem)`, the same values (87.5 rem = 1400 px at a 16 px root, Inferred root size).
- **Status:** the docs file marks PageLayout and Stack `"status": "alpha"` at this commit.
- **Not found:** neither file contains `@container`. All responsive changes are viewport media. **Observed:** 0 `@container` and 12 narrow-range media rules in the story's delivered CSS (layout-probe count).

## Responsive
- **Observed:** at 390 px the pane stacks under the main column (main 326 px wide, `flex-direction: column`); at 834 px they sit side by side (main 498 px, pane 256 px); at 1440 and 1920 px main is 960 px and pane 296 px. The page never overflows horizontally (scrollsHorizontally false on all four).
- **Observed:** the tab row keeps one row and wraps its last label at 390 px ("Files changed"), so the tab text is the first thing to break.
- The shell reflows at the library's `regular` boundary (768 px), which is also the library's `md`. The 1012 px step changes spacing and pane width, not structure.

## Consistency
One set of tokens (three spacing names, three width names, one reorder mechanism) serves every page, so two screens built with it differ in content, not in structure. The cost is that a design cannot ask for a 20 px gap. Primer pays that cost deliberately, and ships a lint rule to enforce it.

## Apply
1. Put fixed-width regions beside one flex-grow region; give the grow region `flex-basis: 0` and a tiny `min-width` so long content cannot wrap the row.
2. Reorder regions with `order` and `flex-direction` at the narrow boundary, not with duplicate markup.
3. Pass the gap between regions from the layout parent (margin on the pane wrapper here, `gap` in new code); never from the child.
4. Use Grid with named areas for a header whose cells must align across rows; keep Flex inside a cell.
5. Offer spacing as a short list of names, not numbers, and lint raw values.
6. Cap the page at a named width and centre it.

## Limits
- A Storybook story, not a live product page. The real GitHub pages were not measured here; see `case-layout-github`.
- Computed styles show one viewport's result, not authoring intent. The Flex-versus-Grid claim rests on source files, not on capture.
- Only the PageLayout pull-request story was captured; sidebar, resizable pane and sticky pane variants were read in source and not rendered.
- The `alpha` status and the file contents are as of commit 8257ccf and may change.
- Pane tokens (256 to 320 px) fit a metadata pane, not a navigation sidebar.

---json
{
 "id": "layout-system-consistency",
 "title": "System consistency: tokens, recipes and composition APIs that prevent drift",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Drift is prevented by what a tool rejects, not by what a page recommends. Read from source: Atlassian, Primer, Polaris and Spectrum type or lint spacing values, while page width, header anatomy and collapse mostly live in component APIs and docs. This library lints colour, type, radius and arbitrary spacing, and leaves layout open.",
 "directions": [],
 "patterns": ["app-shell", "theming", "settings", "header-toolbar"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "@atlaskit/eslint-plugin-design-system 16.23.1, published package: rules and presets (read from the package)", "url": "https://registry.npmjs.org/@atlaskit/eslint-plugin-design-system/16.23.1", "tier": "primary"},
  {"label": "@atlaskit/primitives 23.2.0, published package: Stack typings (read from the package)", "url": "https://registry.npmjs.org/@atlaskit/primitives/23.2.0", "tier": "primary"},
  {"label": "Atlassian - use-tokens-space rule usage (footer 2026)", "url": "https://atlassian.design/components/eslint-plugin-design-system/use-tokens-space/usage", "tier": "primary"},
  {"label": "primer/stylelint-config index.js (main branch, read 2026-12-18)", "url": "https://raw.githubusercontent.com/primer/stylelint-config/main/index.js", "tier": "primary"},
  {"label": "primer/stylelint-config plugins/spacing.js (main, read 2026-12-18)", "url": "https://raw.githubusercontent.com/primer/stylelint-config/main/plugins/spacing.js", "tier": "primary"},
  {"label": "primer/stylelint-config plugins/responsive-widths.js (main, read 2026-12-18)", "url": "https://raw.githubusercontent.com/primer/stylelint-config/main/plugins/responsive-widths.js", "tier": "primary"},
  {"label": "Shopify/polaris stylelint-polaris index.js (main, read 2026-12-18)", "url": "https://raw.githubusercontent.com/Shopify/polaris/main/stylelint-polaris/index.js", "tier": "primary"},
  {"label": "adobe/react-spectrum s2 style/spectrum-theme.ts (main, read 2026-12-18)", "url": "https://raw.githubusercontent.com/adobe/react-spectrum/main/packages/@react-spectrum/s2/style/spectrum-theme.ts", "tier": "primary"},
  {"label": "adobe/react-spectrum s2 style/types.ts (main, read 2026-12-18)", "url": "https://raw.githubusercontent.com/adobe/react-spectrum/main/packages/@react-spectrum/s2/style/types.ts", "tier": "primary"},
  {"label": "Radix Themes - Box (no date; read 2026-12-18)", "url": "https://www.radix-ui.com/themes/docs/components/box", "tier": "primary"},
  {"label": "Radix Themes - Container (no date; read 2026-12-18)", "url": "https://www.radix-ui.com/themes/docs/components/container", "tier": "primary"},
  {"label": "Primer - PageLayout (no date; read 2026-12-18)", "url": "https://primer.style/components/page-layout", "tier": "primary"},
  {"label": "Carbon - Spacing (last updated Sep 30, 2026)", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"},
  {"label": "Carbon - Contributing overview (last updated Sep 1, 2026)", "url": "https://carbondesignsystem.com/contributing/get-started/overview/", "tier": "primary"},
  {"label": "Design Tokens Format Module 2025.10 (Final Community Group Report, 28 October 2025)", "url": "https://www.designtokens.org/tr/2025.10/format/", "tier": "primary"},
  {"label": "MDN - @layer (Baseline widely available since March 2022; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/@layer", "tier": "primary"},
  {"label": "MDN - @scope (Baseline 2026 newly available, since March 2026; read 2026-12-18)", "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/@scope", "tier": "primary"},
  {"label": "This repository: tooling/design-lint, packages/*/src, ADR 0002, read 2026-12-18", "url": "internal:tooling/design-lint/lint.ts", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
# System consistency

## Claim

Consistency at scale is a constraint problem. A rule holds across many authors only if something rejects the other values: a type, a lint rule, a component that has no prop for it. A rule that exists only in documentation drifts. The most useful question about any rule is "what stops the violation?"

## Concepts

Four token layers, as in `trend-dtcg-token-graph` and `principle-one-token-graph-for-humans-and-agents`: primitive (raw scale), semantic (role), component (one part of one component), and composition (page-level: container tiers, page padding, section gap, gutter). The DTCG format (28 October 2025) supplies `dimension` values with a unit, curly-brace aliases and type inheritance; it does not define layers, so the layering is a convention. Layout needs the fourth layer most, because width tiers and page padding otherwise live as literals in each page.

Recipes are named, reusable compositions: page template, header, card, form row, toolbar. A recipe fixes the structure and exposes a few slots and enumerated options. A page that needs another structure needs another recipe, not an override (see ADR 0002: a direction changes token values, never structure).

Composition APIs shift ownership to the parent. Layout primitives (Stack, Inline, Grid, Container) take `gap` and width from a scale, so a child never sets its own outer margin (`layout-ownership`). Slots (Primer PageHeader: TitleArea, Actions, Navigation) fix anatomy and order. Enumerated options (`containerWidth`, `inlineSize`, `padding: normal | condensed`) replace free values.

Specificity conflicts are handled in the cascade, not by stronger selectors. `@layer` orders sources: unlayered styles beat layered ones whatever the specificity, and a later layer beats an earlier one (MDN; Baseline widely available since March 2022). Declare `@layer tokens, base, components, layout, overrides;` once and exceptions have a place to live. `@scope` limits selector reach and adds scoping proximity after specificity (Baseline 2026 newly available since March 2026; MDN warns `&` handling varies by engine).

## Evidence

Enforced versus recommended, read from source unless marked:

| System | Enforced (lint, types, API) | Only documented or opt-in |
|---|---|---|
| Atlassian | `Stack` `space` is typed `GapSpace`. `use-tokens-space` flags hard-coded spacing and autofixes 1:1 matches. `no-html-heading` and `use-modal-title` are in the recommended preset. | `use-tokens-space` (error), `no-margin` ("breaks the component model"; use `gap`), `prefer-primitives` ("education only") and `no-global-z-index` (above 10) are in the `all` preset and absent from `recommended` (package 16.23.1) |
| Primer | `primer/spacing` on `padding`, `margin`, `top`, `right`, `bottom`, `left` (±1 px tolerance); `primer/responsive-widths` flags widths over 320 px; plus colours, typography, borders, box-shadow. Typed enums for `containerWidth`, `padding`, gaps. | `gap` is not in the spacing plugin's property list; page anatomy rules sit in docs |
| Polaris | Coverage categories forbid length units in `padding`, `margin` and `gap`, fix z-index and motion to tokens, and allow only listed media queries. | The `layout` category only warns ("consider a layout component") on `display`, `grid`, `flex`, `position`; Page action limits (one primary, three secondary) are documentation |
| Spectrum | `style()` types spacing and size to tokens; breakpoints are a fixed set (480, 640, 768, 1024, 1280, 1536 px). | An escape hatch, `[value]` and CSS functions, is part of the type, so deviation is allowed, typed and greppable |
| Radix Themes | `Container` `size` is 1 to 4 (448, 688, 880, 1136 px). | Padding props type is `enum | string`, width props are `string`: free values pass |
| Carbon | Scale and 2x grid specified | Spacing says to avoid deviating "when possible"; the contribution page did not describe a deviation process (not observed) |

Findings. Spacing is the dimension tools enforce. Width, header anatomy, collapse order and nesting are enforced only where a component owns them (`Page`, `PageLayout`, `PageHeader`), and then through enums, not lint. No source linted maximum widths. Defaults to the `warn` level or an `all`-only preset mean teams that adopt the recommended set get less than the documentation implies. Whether any product turns the stricter rules on was not observed.

**This library.** Read from `tooling/design-lint/lint.ts`, `contracts.ts` and the source: design-lint enforces raw colour, palette classes, arbitrary and default type, arbitrary radius, arbitrary `[Npx]` spacing, dark variants, crossed utilities, removed focus, blur and gradients, and rejects exceptions without a reason. Contracts check the five files, id match, exported barrel and that listed tokens exist. The schema requires eight states per contract and `unavailableReason` replaces `disabled` in the Button API.

**Gaps left open.** Observed in code with lint at zero violations: `max-w-4xl`, `5xl`, `6xl` and `7xl` in nine places; page padding as `p-gutter`, `p-4`, `p-6` and `px-4 sm:px-6 lg:px-8` side by side; 27 distinct `gap-*` utilities in patterns and the studio; raw `z-10` to `z-60`; `h-14` and `h-16` headers; arbitrary `grid-cols-[...]` and `w-[44ch]`; `h1` in four type roles; no page-header component; a free-text `responsive` field in contracts. `lint.ts` has no rule for width, gap, z-index, breakpoints or grid templates.

## Examples

- Arbitrary margins: forbid `margin` in feature code (Atlassian `no-margin` message); spacing lives in `gap` or padding of the parent.
- Random container widths: one `Container` or template with enumerated tiers.
- Inconsistent page headers: one header component with slots; a title size variant, not free classes.
- Needless nesting: a lint on card inside card, or a primitive that cannot nest.
- One-off exceptions: allow only with a reason and an owner, and report them (design-lint `unexplained-exception` does the first half).
- Piled-up exceptions: review the exception list on a schedule; promote a repeated one into a variant or delete it.

## Mistakes

- Adding a token for every observed value; the scale loses meaning.
- Enforcing colour but not width and gap, because colour is easier to match.
- Overriding a component's internal class instead of asking for a slot or variant (Atlassian `no-unsafe-style-overrides` exists for this reason).
- Fixing specificity with `!important` or longer selectors; use layer order.
- Letting a direction restructure a page.

## Apply

1. Is every layout-affecting value (width tier, page padding, section gap, gutter) a token? Yes or no.
2. Does a page template or `Container` own page width, with enumerated options only?
3. Is there one page-header component with fixed slots?
4. Do feature files avoid `margin` on reusable children?
5. Does lint cover `gap`, widths, z-index and breakpoints, not only colour and type?
6. Are exceptions recorded with a reason, in one list that someone reviews?
7. Are overrides placed in a declared `@layer` rather than raised in specificity?
8. Does a direction change only token values?

## Limits

The enforced-versus-documented table reflects source and packages read on 2026-12-18; presets and rules change. Polaris and Primer config shows what the lint can reject, not how the products' own repos configure it. The Carbon contribution page did not mention deviation; absence is not evidence of no process. No source measured the effect of these controls on drift.

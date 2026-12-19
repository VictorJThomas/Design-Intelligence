---json
{
 "id": "layout-visual-consistency",
 "title": "Visual consistency: the dimensions that must repeat across pages",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Visual consistency means the same few dimensions take the same values for the same job on every page: container width, edge, gap, header, type role, surface, radius, icon size, density, section rhythm. Systems name 3-4 width tiers and enforce spacing values; no study fixes the number.",
 "directions": [],
 "patterns": ["app-shell", "settings", "article", "landing-section"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Primer - PageLayout (no date on page; read 2026-12-18)", "url": "https://primer.style/components/page-layout", "tier": "primary"},
  {"label": "Primer - PageHeader (no date on page; read 2026-12-18)", "url": "https://primer.style/components/page-header", "tier": "primary"},
  {"label": "Radix Themes - Container (no date on page; read 2026-12-18)", "url": "https://www.radix-ui.com/themes/docs/components/container", "tier": "primary"},
  {"label": "Shopify Polaris web components - Page (api_version v2.0; read 2026-12-18)", "url": "https://shopify.dev/docs/api/app-home/polaris-web-components/layout-and-structure/page", "tier": "primary"},
  {"label": "Carbon - 2x Grid (last updated Sep 25, 2026)", "url": "https://carbondesignsystem.com/elements/2x-grid/overview/", "tier": "primary"},
  {"label": "Carbon - Spacing (last updated Sep 30, 2026)", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"},
  {"label": "NN/g - Ten usability heuristics, heuristic 4 (published 1994-04-24, reviewed 2024-01-30)", "url": "https://www.nngroup.com/articles/ten-usability-heuristics/", "tier": "primary"},
  {"label": "This repository: packages/patterns/src and apps/studio/src, read 2026-12-18", "url": "internal:packages/patterns/src", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
# Visual consistency

## Claim

A product looks consistent when the same job gets the same value in the same dimension on every page, and when each dimension has so few values that two pages cannot drift apart by accident. Consistency is a property of the values in use, not of how similar the pages look. Spacing in groups is covered by `layout-spacing-rhythm`, edges by `layout-alignment-proximity`, density by `layout-density`; this file lists what must repeat and how to tell.

## Concepts

Treat each dimension as a short list of allowed values, each tied to a job. Drift is a value outside the list, or a value used for a job it was not made for.

| Dimension | One rule to hold | Drift looks like |
|---|---|---|
| Container width | A few named tiers (narrow form, reading, standard, wide), one per page type | Each page picks its own max width |
| Page edge | One page padding at each breakpoint, from one token | Left edge moves between pages |
| Left edges | Content shares few vertical lines inside a page | Many x positions, a few pixels apart |
| Gap | Gap comes from the scale, by relation: tight inside a group, wider between groups | Same relation, different gap |
| Page header | One anatomy: context, title, description, actions, in one order and place | Title size, action position or breadcrumb differs per page |
| Heading level | A level maps to one type role everywhere | `h1` is `heading` here, `section` there |
| Surface | A role (canvas, panel, raised, overlay) maps to one token | Same role, different fill or border |
| Border and radius | A role maps to one radius; one border weight per role | Cards with three radii |
| Elevation | Shadow only for layers that float | Shadow used as decoration |
| Icon size | One size per control size | 16, 18 and 20 px beside the same label |
| Density | One density per product area; a mode switches everything together | Dense table in a roomy page |
| Section rhythm | One section gap for marketing and article pages, a smaller block gap in app screens | Each section picks its own padding |

Width tiers are the least obvious. Polaris `Page` has three (`small`, `base`, `large`), Primer `PageLayout` has four (`full`, `medium`, `large`, `xlarge`), Radix Container has four (448, 688, 880 and 1136 px, adjustable by variables). The systems agree on a few tiers, each named for a job, and none leaves the width as free input. No study was found on the best count.

Hierarchy across pages follows the same idea: the first heading on any page is the same type role, and a lower level is a smaller role, never a different family. A different role on one page is a different level of importance, so the reader reads it as such.

Recognisable language comes from invariants, not from identical pages. Hold edge, header anatomy, type roles, surfaces, radii and states fixed. Vary the template, the width tier, the density and the emphasis, and only along named axes. See `layout-consistency-audit` for the test that separates the two.

## Evidence

- Primer PageLayout exposes `containerWidth` (`full`, `medium`, `large`, `xlarge`; default `xlarge`), page `padding` (`none`, `condensed`, `normal`; default `normal`), and `columnGap` and `rowGap` (default `normal`). Header, Content and Footer map to landmarks. Observed in its documentation.
- Primer PageHeader has fixed slots (TitleArea, Description, Actions, Navigation, context parts) and a `variant` for title size (`subtitle`, `medium`, `large`), so the anatomy is a component, not a convention. Observed in its documentation.
- Polaris Page: `inlineSize` is `small`, `base` or `large`; actions go in named slots, with at most one primary and three secondary actions and none at the bottom. The documentation does not say whether the slot rules are checked at runtime.
- Carbon 2x Grid: padding is a fixed 16 px at all standard breakpoints, and outer margins are fixed within each breakpoint (0, 16 or 24 px by breakpoint). It asks for visible key lines. Carbon spacing says deviating from the scale "should be avoided when possible".
- NN/g heuristic 4 separates internal consistency (within a product or family) from external consistency (platform and industry convention) and links both to learnability.
- This library, read from code: `h1` uses `text-heading` in three patterns, `text-section` in three studio pages, `text-display` in the knowledge page and `text-hero` in the landing page. Containers use `max-w-4xl`, `5xl`, `6xl` and `7xl`. Page padding appears as `p-gutter`, `px-gutter`, `p-4`, `p-6` and `px-4 sm:px-6 lg:px-8`. There is no page-header component.

## Examples

- Two screens in one app both show a list with a 36 px row. One has 12 px icons, the other 16 px. Cause: one-off. Fix: icon size follows control size.
- In this library the settings page is `max-w-5xl` and has a 13rem nav column beside content; the review queue is `max-w-4xl` and is one column. A width tier tied to structure would justify the difference (inferred: no document says so). Until it is written down, a reviewer cannot tell it from an accident.
- A marketing hero uses `text-hero` and a docs page uses `text-display` for its title. Different page types, different declared role: fine. Two docs pages using different roles: drift.

## Mistakes

- Treating the visual match of two pages as consistency, while their values differ by 1 to 2 px.
- Fixing a drift by adding a new token rather than choosing between existing values.
- Letting a component set its own outer margin or width, so each use differs (`layout-ownership`).
- Reading a design system's width tiers as the answer to this product's page types without checking the content measure.
- Declaring a mode (compact density) but mixing it with default-density parts.

## Apply

1. Is the page container width one of the named tiers, from a token or one component? Yes or no.
2. Is page padding at every breakpoint one value, shared with the other pages?
3. Do the first heading and its subheads use the same type roles as every other page of that type?
4. Do all gaps of the same relation (inside a group, between groups, between sections) use one scale step each?
5. Do all cards, panels and fields share one radius and one border weight per role?
6. Does each control size pair with one icon size?
7. Does every page of a type have the same header anatomy, in the same order and place?
8. Is every value outside these lists recorded as an exception with a reason?

## Limits

No source here gives a correct number of width tiers, spacing steps or radii; the counts are practice. Carbon, Primer and Polaris pages describe design intent and do not show whether their own products follow it. The library readings are counts in source files, not rendered measurements; use `layout-consistency-audit` for rendered ones.

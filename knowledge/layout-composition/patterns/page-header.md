---json
{
 "id": "lp-page-header",
 "title": "Page header: breadcrumb, title and status, actions pushed to the end",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "The top of a page: a truncating breadcrumb, a title that wraps, a status badge, and an action group pushed to the inline end with an auto margin. It wraps by its own width through a container query and owns no outer margin. Covers a 90-character title and a header with no actions.",
 "directions": [],
 "patterns": ["header-toolbar", "detail-panel"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-page-header.html", "tier": "internal"},
  {"label": "layout-flex-advanced (auto margins push; every flex or grid item needs min-width 0)", "url": "internal:knowledge/layout-composition/flexbox/flex-advanced.md", "tier": "internal"},
  {"label": "Case study: Primer (PageHeader is Grid with named areas; Flex inside the title area; spacing owned by the parent; Verified from source)", "url": "internal:knowledge/layout-composition/case-studies/primer.md", "tier": "internal"},
  {"label": "Reference entries github-issues-list, raycast-store-attio, pkg-go-dev-package, linear-docs", "url": "internal:references/entries/raycast-store-attio.json", "tier": "internal"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "section",
  "models": ["flex", "container-query"],
  "responsive": ["wrap", "stack"],
  "references": ["raycast-store-attio", "pkg-go-dev-package", "github-issues-list", "linear-docs"],
  "library": ["badge", "button", "dropdown-menu"],
  "example": "knowledge/layout-composition/examples/lp-page-header.html"
}
}
---
## What
The identity and the commands of a page: where you are (breadcrumb), what it is (title, status, one description line) and what you can do (actions).

## Why it works
Title and actions on one line cost one row of height and keep the primary action near the title it applies to. The auto margin separates the groups without a spacer element. The title wraps rather than truncates, because it is the identity.

## Use when
- Any page or detail view with a title and one to four actions.
- A record page where status matters.

## Avoid when
- The page is a feed or dashboard with a filter bar as its first row: use `lp-toolbar` there.
- There are more than four actions: group them (`lp-action-group`), keep one primary.

## Structure
```
Payments / Payouts / ledger_export_2026-09-3…
Run ledger_export_2026-09-30T23:59… : Q3 close [Needs review]   [Download][Share][⋯][Approve]
Started by Maya Okafor, 2 hours ago.
narrow: actions drop below, aligned left
```
```css
.ph{container:ph/inline-size}
.ph-grid{display:flex;flex-wrap:wrap;align-items:flex-start;gap:.75rem 1.5rem}
.ph-main{flex:1 1 22rem;min-inline-size:0;display:grid;grid-template-columns:minmax(0,1fr)}
.ph-crumbs li{display:none;min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ph-crumbs .crumb-parent{display:block;flex:0 1 auto}
.ph-title h1{overflow-wrap:anywhere}
.ph-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin-inline-start:auto}
@container ph (max-width:40rem){.ph-actions{margin-inline-start:0;inline-size:100%}}
@container ph (min-width:40rem){
  .ph-crumbs li{display:block;flex:0 1 auto}
  .ph-crumbs li+li::before{content:"/";margin-inline-end:.375rem}
  .ph-crumbs li[aria-current]{flex-shrink:10000;min-inline-size:0}
  .ph-crumbs .back{display:none}
}
```
The header has no outer margin; the page sets the gap above and below it.

## Responsive
Wrap, then stack, decided by the header's own width (container query), since the same header appears in a page, a panel or a dialog. Wrapped actions start at the left, under the title. The breadcrumb follows the same width: below 40 rem only the immediate parent shows, as a back link (the h1 names the current page); the other crumbs and separators are `display: none`. Above it the current crumb, plain text with `aria-current="page"`, has `flex-shrink: 10000` against 1 for ancestors, so it truncates first; no minimum width is set.

## Accessibility
- One `h1`; the actions follow it in the DOM.
- Breadcrumb in a `nav` with a label; the current crumb is text with `aria-current="page"`, not a link. Hidden crumbs are `display: none`, so no invisible link can take focus.

## Mistakes
- Shrinking every crumb equally: at 320 and 390 px ancestors collapsed to 0 px, leaving invisible focusable links. The check needs every visible crumb link at least 24 px wide.
- `min-inline-size: min(5rem, max-content)`: `min()` takes no sizing keywords, so the browser drops it and the minimum stays 0.
- Nested grids with an implicit column: the nowrap breadcrumb widened the page to 787 px until `.ph-main` got `minmax(0, 1fr)`. The example's check caught it.
- Margin on the header: spacing then depends on where it sits (`layout-ownership`).

## Alternatives
Primer's PageHeader uses Grid with named areas when cells must align across several rows (Verified from source in `case-layout-primer`); Flex is enough for this one row. `lp-toolbar` for tools. `lp-metadata-row` for the line below.

## Directions
Tokens only: title size, `--gap`, badge shape, button style. Quiet: small title, ghost secondary actions, one ink primary. Fintech: amount or status in the title row, tabular. Editorial: large serif title, actions as text links. Expressive: a big title, pill buttons.

## Evidence
- Recorded in entries (captures not reopened): `raycast-store-attio` header with icon and install button, a centred stack at 390 px; `pkg-go-dev-package` metadata strip wrapping to four lines at 390 px.
- Verified in `case-layout-primer`: the header is Grid, its title area Flex; spacing comes from the parent.
- Weak: no reviewed capture shows a 90-character title or a back-link breadcrumb; the hard cases and the narrow breadcrumb are ours, from practice.
- Example check, Chromium 160: nothing clipped, no outer margin, actions at the right edge above 640 px and at the left below; with the grid minimum removed the page overflowed at 320 to 768 px; with the auto margin removed the end alignment failed at 768 px. The old crumb CSS failed the 24 px link check at 320, 390 and 1024 px.

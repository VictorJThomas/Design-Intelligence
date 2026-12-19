---json
{
 "id": "layout-behavioral-consistency",
 "title": "Behavioural consistency: the same situation gets the same response",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Behavioural consistency means one answer per situation: one hover and focus response, one loading, empty, error and disabled treatment, one dialog-or-drawer rule, one collapse order. WCAG fixes only three cases (3.2.3, 3.2.4, 3.2.6); the rest is enforced by shared components or not at all.",
 "directions": [],
 "patterns": ["app-shell", "form", "empty-state", "detail-panel", "sidebar-navigation"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "WCAG 2.2 (W3C Recommendation, 12 December 2024) - 3.2.3 Consistent Navigation (AA), 3.2.4 Consistent Identification (AA), 3.2.6 Consistent Help (A)", "url": "https://www.w3.org/TR/WCAG22/#consistent-navigation", "tier": "primary"},
  {"label": "NN/g - Ten usability heuristics, heuristic 4 (published 1994-04-24, reviewed 2024-01-30)", "url": "https://www.nngroup.com/articles/ten-usability-heuristics/", "tier": "primary"},
  {"label": "Primer - PageLayout (responsive pane and sidebar props; read 2026-12-18)", "url": "https://primer.style/components/page-layout", "tier": "primary"},
  {"label": "Android Developers - Canonical layouts (derived from Material 3; read 2026-12-18)", "url": "https://developer.android.com/develop/adaptive-apps/guides/canonical-layouts", "tier": "primary"},
  {"label": "@atlaskit/eslint-plugin-design-system 16.23.1, published package: rule sources and preset files", "url": "https://registry.npmjs.org/@atlaskit/eslint-plugin-design-system/16.23.1", "tier": "primary"},
  {"label": "This repository: component contracts and design-lint, read 2026-12-18", "url": "internal:packages/ui/src", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
# Behavioural consistency

## Claim

Users learn a product's responses once and reuse them. A page is behaviourally consistent when each recurring situation (hover, focus, loading, empty, error, unavailable, navigate, confirm, narrow) gets one response, owned by a shared component and not rewritten per page. Standards require this in three places only; everywhere else it holds because components enforce it, or it does not hold.

## Concepts

Group the situations by who must own them.

| Situation | One rule | Owner |
|---|---|---|
| Hover | One surface step; colour only, no movement | Component token |
| Focus | One visible ring on every control, never removed | Shared utility, lint |
| Loading | Skeleton keeps the final geometry; a button keeps its width and name | Component |
| Empty | Three kinds, each with one next step: first use, no results, load error | Pattern |
| Error | Next to the cause, text plus icon, never colour alone | Field |
| Unavailable | Stays focusable and says why | Component API |
| Navigation | Same items, same order, same place across pages | Shell |
| Validation | Same timing and same message place for every field | Field and form |
| Dialog or drawer | Short decision that blocks: dialog. Work that keeps the list visible, or a longer task: drawer | Decision rule |
| Narrow viewport | Same collapse order everywhere | Pattern |

Loading, empty and error also change layout. A state that moves the layout (skeleton of a different height, message that pushes content) breaks consistency of geometry as well as behaviour. State sizes belong to the contract (`principle-states-are-contracts`, `ux-loading-and-latency`, `ux-empty-states-and-onboarding`, `ux-forms-and-validation`, `a11y-focus-indicators`, `a11y-disabled-controls`).

Navigation consistency is the one case with a normative text. Criteria 3.2.3 and 3.2.4 ask that repeated navigation keeps one order and same-function components keep one identity; 3.2.6 asks the same order for help mechanisms. Order is judged in the serialised page, so a visual rearrangement by CSS does not hide an order change.

Responsive behaviour is consistent when the order of collapse is a shared rule: for example sidebar to drawer, then side panel to stacked section, then table to cards or scroll. One breakpoint set carries it (`layout-breakpoints`, `layout-adaptive-transformations`). The same component should not collapse at 768 px on one page and 1024 px on another unless its container differs (`layout-container-queries`).

## Evidence

- WCAG 2.2 text (read from the Recommendation of 12 December 2024): 3.2.3 Consistent Navigation, Level AA, "navigational mechanisms that are repeated on multiple web pages within a set of web pages occur in the same relative order each time they are repeated, unless a change is initiated by the user". 3.2.4 Consistent Identification, Level AA: components with the same functionality are identified consistently. 3.2.6 Consistent Help, Level A, new in 2.2: help mechanisms repeated across pages stay in the same order relative to other content; its Note 2 says order is judged as the page is serialised.
- NN/g heuristic 4 names internal consistency (inside a product) and external consistency (conventions elsewhere). Both reduce learning load; the article cites no figure.
- Primer PageLayout takes responsive props for pane and sidebar (`hidden`, `position`, divider), and its `responsiveVariant="fullscreen"` makes a sidebar act as a dialog below 768 px. The collapse behaviour is one prop on one component, not page code. Observed in its documentation.
- Android's canonical layouts (derived from Material 3) fix the collapse rule per layout: list-detail shows two panes at expanded width and one at medium or compact, and keeps the selected item when width changes; supporting pane moves below the main content or into a bottom sheet on compact. Documented behaviour, applied by scaffold components.
- Atlassian's published ESLint plugin (16.23.1, read from the package) carries behaviour rules: `use-modal-title` (error, in the recommended preset) requires a title in a modal, `require-field-error-message` (error) requires fields to give an error message, and `no-readonly-or-disabled-inputs` (warn, recommended) discourages plain disabled inputs. These push behaviour into lint, not just documents.
- This library, read from contracts: Button has no plain `disabled`; `unavailableReason` keeps it focusable and exposes the reason. Dialog and Drawer contracts state the dialog-or-drawer rule in `useWhen` and `avoidWhen`; Drawer becomes a bottom sheet below `sm`. Every contract must fill eight states, enforced by the schema.

## Examples

- Intentional: a destructive `ConfirmDialog` is modal, but a row detail is a non-modal Drawer. Different job, one declared rule.
- Contextual: a table is a table at 1024 px and a card list at 390 px. The collapse follows the system rule.
- Drift: one list's empty state offers a button, another says only "No data". Unnecessary inconsistency.
- Violation: `outline-none` on a control with no replacement ring (design-lint rule `focus-removed`).

## Mistakes

- Writing a bespoke loading or empty state per page, with its own copy and spacing.
- Using a dialog for a task that needs the page behind it, in one place, and a drawer in another.
- Hiding an action until hover with no other route (`DESIGN.md` lists it as a "do not").
- Moving navigation by CSS `order` between pages so the serialised order changes (3.2.3).
- Choosing a new breakpoint for one page.

## Apply

1. Does each state in the table above use a shared component or pattern, with no per-page restyle? Yes or no.
2. Do all controls show the shared focus ring, and does lint pass with no `focus-removed` hit?
3. Does the loading state keep the final width and height, so nothing shifts when data arrives?
4. Does every empty state name its kind and offer one next step?
5. Does every unavailable control stay focusable and give a reason?
6. Is the dialog-or-drawer choice made by the contract rule?
7. Do the navigation and help links keep order across the set of pages?
8. Does every collapse use a library breakpoint or a container rule, in the same order as other pages?

## Limits

WCAG 3.2.x covers navigation, identification and help only; hover, loading and validation rules above are practice. The Material 3 page itself returned 404 when opened; the canonical-layout rules come from Android's developer page that derives from it. No quantitative study of the cost of behavioural inconsistency was found.

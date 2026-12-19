---json
{
 "id": "layout-consistency-audit",
 "title": "Consistency audit: measure pages, classify each difference, report",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "A runnable audit: measure the same eight quantities on every page in a set, compare against the page type's baseline, and classify each difference as intentional variation, acceptable contextual difference, unnecessary inconsistency or violation by four ordered questions. Thresholds are practice; no study fixes them.",
 "directions": [],
 "patterns": ["app-shell", "settings", "theming"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "NN/g - Ten usability heuristics, heuristic 4 (published 1994-04-24, reviewed 2024-01-30)", "url": "https://www.nngroup.com/articles/ten-usability-heuristics/", "tier": "primary"},
  {"label": "WCAG 2.2 (W3C Recommendation, 12 December 2024) - 3.2.3, 3.2.4, 3.2.6", "url": "https://www.w3.org/TR/WCAG22/#consistent-navigation", "tier": "primary"},
  {"label": "primer/stylelint-config plugins/spacing.js (main, read 2026-12-18): +-1 px tolerance on spacing values", "url": "https://raw.githubusercontent.com/primer/stylelint-config/main/plugins/spacing.js", "tier": "primary"},
  {"label": "Carbon - Spacing (last updated Sep 30, 2026)", "url": "https://carbondesignsystem.com/elements/spacing/overview/", "tier": "primary"},
  {"label": "This repository: tooling/reference-capture/layout-probe.ts and tooling/design-lint/lint.ts, read 2026-12-18", "url": "internal:tooling/reference-capture/layout-probe.ts", "tier": "internal"}
 ],
 "updated": "2026-12-18"
}
---
# Consistency audit

## Claim

Consistency can be checked by numbers. Measure a fixed list of quantities on every page of one type, find the values that differ, and classify each difference with four questions. The result is a short list of fixes, not a general impression. A computed style is the result at one viewport, not the author's rule: say so in the report.

## Concepts

**Sample.** Choose 3 to 8 pages of one type (for example all settings pages), at 390, 834 and 1440 px, one state each. Add a second type only after the first. Pages in different types are compared on shared dimensions only (edge, type roles, surfaces).

**Measure per page and width.** `tooling/reference-capture/layout-probe.ts` prints the inputs for rows 1 to 5 on any URL (`node tooling/reference-capture/layout-probe.ts --id <id> --url <url> --widths 390,834,1440`). It writes `references/captures/<id>/layout.json`, which is private.

| # | Quantity | Source | Compare |
|---|---|---|---|
| 1 | Container max width | `containers[].maxWidth` and the width of `main` in `regions`, at 1440 and 1920 | Equal to a named tier |
| 2 | Page-header geometry | Rect of the `h1`, of its description and of the action group: top offset, left edge, size, order | Same on every page of the type |
| 3 | Distinct left edges | `leftEdges` (x and count) | Count of x values; edges within 1 px are one |
| 4 | Distinct gap values | `containers[].gap` over all pages | Each in the spacing scale; count the set |
| 5 | Collapse widths | Per-width run: the width at which columns or the nav change | One of 640, 768, 1024, 1280, 1536, or container-based |
| 6 | Heading sizes | `font-size`, weight and line height of `h1` to `h4` (snippet below) | Level to one size |
| 7 | Card paddings | Padding of each repeated card or panel (snippet) | One value per card kind |
| 8 | Radius, border, icon size | Computed on cards, controls and icons (snippet) | One value per role |

Snippet for 6 to 8, run in the page (DevTools console or Playwright `evaluate`):

```js
const pick = (s, k) => Object.fromEntries(k.map((p) => [p, getComputedStyle(s)[p]]));
const rows = [
  ...[...document.querySelectorAll("h1,h2,h3,h4")].map((e) => ["heading " + e.tagName, pick(e, ["fontSize", "fontWeight", "lineHeight"])]),
  ...[...document.querySelectorAll("[class*=card],[data-card],section>div")].slice(0, 20).map((e) => ["panel", pick(e, ["paddingTop", "paddingLeft", "borderRadius", "borderTopWidth"])]),
];
console.table(rows.map(([n, v]) => ({ n, ...v })));
```

Edit the selector to the product's own card element. If a measurement is absent (blocked page, login wall, lazy content), write it as not observed.

**Tolerance.** Round to whole pixels and treat a difference of 1 px as zero: Primer's own spacing rule accepts a value within 1 px of the token (read from its source). This threshold is practice, not a study.

**Classify each difference.** Ask in this order and stop at the first yes:

1. **Violation**: does it break a normative rule (token bypassed, contract broken, an exception with no reason, WCAG 3.2.3, 3.2.4 or 3.2.6 failed, a focus ring removed)? Fix now.
2. **Intentional variation**: does it carry a different meaning or job, and is it declared in a token, variant, template or direction (a danger button, a hero type role, a wide-data page tier)? Keep. Record where it is declared.
3. **Acceptable contextual difference**: does it follow the same rule fed by a different input (a container narrower, content longer, touch instead of pointer, compact density mode), or is it a value from the scale used for a different kind of group, such as a small step between toolbar buttons and a larger one between page sections? Keep. Check the rule, not the output.
4. Otherwise: **unnecessary inconsistency**. A user could not name a reason and no rule explains it. Fix in the normal cycle; choose the existing value that most pages use.

Compare like with like: the same role, on pages of the same type. Between two things of the same role, a difference with a plausible reason but no record is unnecessary until someone writes the reason down. Between different roles, an unrecorded value from the scale is contextual: list it as a note, not as a defect.

## Evidence

The questions follow NN/g's split between internal and external consistency: breaking either costs the learner effort, so a difference needs a reason users share or a rule they can learn. The measurements match what `layout-probe.ts` reports: computed styles from the live DOM (Verified for that page and width, Inferred for authoring intent), with the CSS counts from delivered CSS.

Worked run, from source, in this repository (apps/studio and patterns, 2026-12-18; counts not rendered):

| Quantity | Finding | Class |
|---|---|---|
| Container max width | `max-w-4xl`, `5xl`, `6xl`, `7xl` in nine places; studio pages `reference` (7xl) and `knowledge` (6xl) differ | Unnecessary until a tier is declared |
| Page padding | `p-gutter`, `p-4`, `p-6`, `px-4 sm:px-6 lg:px-8` | Studio's responsive literal bypasses the gutter token: unnecessary |
| `h1` role | `heading`, `section`, `display`, `hero` | Landing hero: intentional. Studio `section` versus `display`: unnecessary |
| Header height | `h-14` in app shell, `h-16` in landing | Unnecessary until recorded; app versus marketing is a plausible reason |
| Card padding | `p-3` in two, `p-4` in five | Unnecessary |
| Gap values | 27 distinct `gap-*` utilities | Review each by relation; any cut-off count is practice |
| `outline-none` | none found by lint | Pass |

Validation run, 2026-12-18 (one run): an agent following this procedure found all four planted defects. It also filed a 16 px chart-grid gap, from the scale, as unnecessary. Question 3 and the paragraph after question 4 were changed for that reason.

## Examples

- Hypothetical: a settings page shows the nav at 768 px and a document page shows its sidebar at 1024 px: both are a layout rule fed by the page's own container, so contextual, but only if the rule is shared.
- A card with a 24 px padding in a marketing page and 12 px in a dense table view: intentional if the density mode declares it.
- A help link at the top of one page and the bottom of another within a set: 3.2.6 failure if repeated across pages, so a violation.

## Mistakes

- Comparing screenshots by eye and calling it done.
- Treating a computed `grid-template-columns: 240px 1200px` as the author's rule: it may have been `240px 1fr`.
- Counting every component inside one page against the whole system, instead of per page type.
- Accepting "it was a special case" as a reason without a recorded decision.
- Fixing the outlier when the outlier is the intended new rule.

## Apply

Report format, one row per difference: page, quantity, values found, class, evidence label (Observed, Inferred or Verified), proposed fix, owner.

1. Did the sample cover one page type at three widths, each page fetched or captured?
2. Is each of the eight quantities filled, or marked not observed?
3. Does every difference carry exactly one of the four classes?
4. Does every "intentional" row cite where the variation is declared?
5. Does every violation name the rule it breaks?
6. Is each unnecessary inconsistency paired with the existing value to adopt?
7. Does the report list, for each fix, whether a lint rule, a token or a component change would prevent a repeat (`layout-system-consistency`)?
8. Are measured values labelled as one-viewport results?

## Limits

The probe covers rows 1 to 5 only partly: it lists the 40 largest flex and grid containers, the top 12 left edges and 10 longest paragraphs, so small gaps can be missed; run the snippet or a per-width pass for the rest. The 1 px tolerance and the 3 to 8 page sample are practice. Collapse widths are found by comparing runs at several widths; the probe does not bisect.

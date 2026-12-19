# Status

Last updated: 2026-12-18. Version 0.1.0, unreleased. The source is on GitHub. No package has been published.

## Verified on 2026-12-16 (Windows 11, Node 26, Chromium)

| Check | Result |
|---|---|
| `pnpm verify` | Passes: 1,232 contrast pairs, 35 component and pattern folders, 113 ui tests, 97 pattern tests, 7 CLI tests, all builds |
| `pnpm test:visual` | 564 of 564, repeated against the same baselines without a difference. Covers axe rules, console errors, overflow at 360 px and screenshots in all directions |
| CI on GitHub (Linux) | First run passed: `pnpm verify` and the browser suite without image comparison |
| `claude plugin validate` | Plugin and marketplace manifests pass |
| Outside project | A separate Vite app installed the packed packages. A fresh Claude Code session, not told about the library, loaded the `di` skill, chose the Fintech direction, wrote `DESIGN.md` and built an invoices screen. It builds, and was checked by eye in light, dark and at 390 px |

The outside test found three library defects, all fixed: the `@di/ui` build failed on a type that the development check did not reach, wrapped table cells had no padding, and the spacing guidance let an agent use a marketing gap in an app screen.

## Added on 2026-12-18: the `prototype` skill

On the branch `feat/prototype-skill`, not merged. The skill builds up to three takes on a new component or pattern, and the user chooses one before it is built properly. `create-component` and `create-ui-pattern` run it automatically. See the [design](../superpowers/specs/2026-12-18-prototype-skill-design.md).

- `pnpm verify` and `claude plugin validate` pass. With two temporary takes, the Storybook dev server showed them and the static build left them out.
- Not done: a full run of the skill on a real idea, and `pnpm test:visual`.
- The `di` plugin is installed for the owner's user account. Claude Code reads it directly from this folder, so the branch checked out here decides which skills every project gets.

## Added on 2026-12-18: layout and composition research

On the branch `feat/layout-composition`, which starts from `feat/prototype-skill`. Start at [the reader map](../../knowledge/layout-composition/README.md).

- Guidance on composition, Grid, Flexbox, responsive change and consistency, with a decision framework and short rules (`di show layout-rules`).
- 28 layout patterns, each with a runnable example. `pnpm layout:check` opens every example at six widths.
- Nine case studies and three new references, measured with a layout probe. Three older entries (`stripe-home`, `linear-docs`, `linear-home`) were corrected against measurements.
- `di recommend` lists layout guidance in its own section.
- Verified on Windows with Chromium: `pnpm verify` (8 CLI tests), `pnpm test:visual` (564 of 564) and `pnpm layout:check` (28 of 28). The examples were not checked in Firefox or WebKit.
- Six skills and two agents were extended on 2026-12-19, and text that changed nothing was removed. No skill was added. See [SKILL-AUDIT](../layout-composition/SKILL-AUDIT.md#outcome).
- The five [validation scenarios](../layout-composition/VALIDATION-SCENARIOS.md#results) were run, mostly once per side. The research helped with overflow, long content and auditing. It showed no clear gain on navigation, cards or the form. One run per side is weak evidence: two runs with identical skills differed as much as the two sides did.
- Found in our own code and not fixed: page widths `max-w-4xl` to `max-w-7xl` in nine places, a 56 px header in the app shell against 64 px on the landing page, and no lint rule for widths, gaps, stacking or grid templates.

## Known limits

- Automated accessibility checks do not prove WCAG 2.2 AA conformance. No screen reader test has been done.
- Only Chromium was tested. Safari and Firefox were not.
- Screenshot baselines exist for Windows only. CI skips image comparison.
- Of the first 45 references, 9 show production apps, 1 is a concept and the rest are marketing, documentation or publication pages. Three were added on 2026-12-18: a signed-out GitHub repository page and two design-system documentation pages. Most show only what a signed-out visitor can see. For most entries the review compared the summary with the first capture and did not repeat each measurement; see each entry's review notes.
- Layout measurements were made in Chromium only. Open research questions are G20 to G37 in `knowledge/research/gaps.md`.
- The pattern data is invented demo data. The AI patterns are interface only; no model is connected.
- The studio's main bundle is about 1.3 MB.

## Waiting for the owner

1. A package scope to replace the working name `@di`. See [RELEASING](../contributing/RELEASING.md).
2. Merging `feat/prototype-skill`, then `feat/layout-composition`.

Next work is in [TASKS.md](TASKS.md).

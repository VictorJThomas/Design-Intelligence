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

## Known limits

- Automated accessibility checks do not prove WCAG 2.2 AA conformance. No screen reader test has been done.
- Only Chromium was tested. Safari and Firefox were not.
- Screenshot baselines exist for Windows only. CI skips image comparison.
- Of 45 references, 9 show production apps, 1 is a concept and the rest are marketing, documentation or publication pages. Most show only what a signed-out visitor can see. For most entries the review compared the summary with the first capture and did not repeat each measurement; see each entry's review notes.
- The pattern data is invented demo data. The AI patterns are interface only; no model is connected.
- The studio's main bundle is about 1.3 MB.

## Waiting for the owner

1. A package scope to replace the working name `@di`. See [RELEASING](../contributing/RELEASING.md).
2. Merging `feat/prototype-skill`.

Next work is in [TASKS.md](TASKS.md).

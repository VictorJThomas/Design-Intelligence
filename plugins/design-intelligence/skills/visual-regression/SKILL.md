---
name: visual-regression
description: Capture rendered UI across viewports and themes, compare with baselines and judge the differences. Use after visual changes or before a release.
argument-hint: "[story or page]"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

In the library: `pnpm --filter @di/storybook build`, then `pnpm test:visual`. Differences are written to `test-results/`. Open each one. If intended, run `pnpm test:visual:update` and say what changed. If not, fix the code.

In another project: use its visual tests if it has them. Otherwise capture the changed screens with the available browser tool before and after, at 390 and 1440 px, light and dark, and compare by eye. Check first that fonts have loaded, and freeze animation, time and random data, or the comparison is noise.

For a layout change, also check 320, 768 and 1024 px, with a long unbroken string in each flexible region. Measure before looking: where `document.documentElement.scrollWidth` is greater than `clientWidth`, name the element that causes it. Do not add baselines for these widths.

Never update a baseline you have not looked at.

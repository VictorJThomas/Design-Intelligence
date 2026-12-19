---
name: analyze-screenshot
description: Analyse a UI screenshot into specific findings and reusable rules, optionally as a library entry. Use when given a screenshot to study, critique or learn from.
argument-hint: "<image path>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

Open the image and look before writing. Work through composition, hierarchy, grid, alignment, spacing and density, type scale, colour distribution, surfaces, borders and radii, icons, affordances, responsive evidence, accessibility risks, reusable patterns, and what not to copy.

For each, name the cause and not the impression: which weight, gap, contrast or omission creates the effect. Mark estimates with "about". Say what one image cannot show, such as hover, focus, motion, real data and other viewports.

For layout, describe the regions and their roles at page, section and component level. Name the shared edges, the gaps inside and between groups, and the lead element. Label each layout claim Observed, Inferred or Verified: pixels never verify Grid or Flexbox. If the page is public, measure it with `tooling/reference-capture/layout-probe.ts` in the library. Name the nearest `lp-` pattern (`di recommend <layout>`) and how the screen departs from it.

Finish with rules a developer could apply, stated in this library's tokens (`di tokens`).

To store it, write `references/entries/<id>.json` in the folder `di where` prints, using `linear-home.json` as the model, then run `pnpm content:build`.

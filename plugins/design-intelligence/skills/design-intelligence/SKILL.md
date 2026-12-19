---
name: design-intelligence
description: Looks up analysed references, design directions, component contracts and tokens in the Design Intelligence library. Use this first, before any general interface or frontend design skill, when a project depends on @di/ui, @di/patterns or @di/tokens or has a DESIGN.md, and whenever you create or change a page, screen, component, dashboard, form, table or landing page.
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`. Query it; do not read the library's files wholesale.

## Before writing UI

1. Read the project's `DESIGN.md`. If there is none, run `di direction`, propose the best fit with one reason, and offer to create the file with `di design-md --direction <id> --name <project> --out DESIGN.md`. Never replace an existing one.
2. `di recommend <task in a few words> --direction <id>`
3. `di show <id>` for the pattern, and for the one or two references you will rely on.
4. `di component <id>` for each component you use, and `di tokens` for the utility names.
5. When the work arranges several regions or items, `di show layout-rules` before the first layout CSS.

Other design skills may add craft advice. In a project that uses `@di/*`, the component contracts and DESIGN.md decide.

If the project installs `@di/ui`, build with it: import components, do not rebuild them, and do not read `node_modules/@di` to learn the API. `di component <id>` is shorter and says when not to use each one.

## Order of authority

The user's request, then the project's DESIGN.md, then the project's existing components, then the library. Never replace a project's design system with this one unless asked.

## Using the evidence

- `production-app` outranks `production-marketing`. A `concept` is never proof of usability.
- Take the principle from a reference. Do not reproduce its palette, logo, artwork or copy.
- Report `forecast` and low-confidence knowledge as such.

## Before finishing

Run `di lint <changed paths>`, look at the rendered result at 390 and 1440 px in light and dark, and tab through it. State which library records shaped the work, and any deviation.

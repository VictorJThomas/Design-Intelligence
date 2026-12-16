---
name: create-design-direction
description: Add or revise a visual direction: philosophy, type, colour, density, motion and rules. Use when none of the existing directions fits a class of products.
argument-hint: "<name and intent>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`. This skill edits the library itself. Work in the folder that `di where` prints.

1. Run `di direction` and show why each existing one fails for this use. Usually a project exception in DESIGN.md is enough. Continue only if several products need it.
2. Gather at least five references, two of them `production-app`.
3. Write the philosophy as choices with a cost: what it gives up, and for whom it is wrong.
4. Add ramps to `packages/tokens/src/primitives.ts` and an entry to `directions.ts`, and the id to `DIRECTIONS` in `packages/schema/src/index.ts`. Change no component.
5. `pnpm tokens:build && pnpm tokens:check`. Fix contrast by moving steps.
6. Write `design/directions/<id>.json` (`DirectionSpec`) and run `pnpm content:build`.
7. Look at the main components and one full page in light, dark and high contrast, beside the other directions. If you cannot tell it apart with the logo covered, it is not a direction yet.
8. Record an ADR.

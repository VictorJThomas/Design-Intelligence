---
name: create-component
description: Build a UI component using the shared library's contracts, tokens and references. Use when asked to create, add or redesign a component in any project.
argument-hint: "<component and purpose>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

1. Read the project's `DESIGN.md`.
2. Look for an existing answer: the project's own components, then `di component`. Extending or composing beats creating. If one fits, use it and stop here.
3. For a new component, run the prototype skill and wait for the user's choice. Skip this for a change to an existing component, when a take is already chosen, or when the user says to skip it.
4. `di search <what it does> --type reference --direction <id>`, then `di show` the best one or two.
5. `di direction <id>` for adaptation rules and `di tokens` for utilities.
6. Write the contract first: purpose, when not to use it, props, states, keyboard, ARIA. In the library this is `<id>.contract.json`; elsewhere keep it in the component's doc comment.
7. Implement on existing primitives. Cover default, hover, active, focus-visible, selected, unavailable with a reason, loading and error, or note why one does not apply.
8. Test behaviour by role and keyboard. Add a story or example in the project's format.
9. Verify: type check, tests, `di lint <path>`, then look at it rendered at 390 and 1440 px, light and dark, also with an optional field missing. Then put a long unbroken string in each flexible region and compare `scrollWidth` with `clientWidth` at 320, 768 and 1024 px and just above every breakpoint you wrote; a component also in a narrow container. Fix any overflow and measure again.
10. Report what was reused, what deviates from the direction and why, and what is unresolved.

In the library, also export it from `packages/ui/src/index.ts` and run `pnpm content:build && pnpm lint:contracts`.

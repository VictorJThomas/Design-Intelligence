---
name: prototype
description: Prototype up to three different takes on a new component, pattern or screen, so the user can compare them rendered and choose one before it is built properly. Use when a create skill reaches its prototype step, or when asked for options, variants or alternatives of an interface idea.
argument-hint: "<component, pattern or screen idea>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

A **take** is a working, throwaway answer to the idea. Its job is to make the choice easy, so it has no contract, tests or docs.

1. **Ground.** Read the project's `DESIGN.md`. Run `di recommend <idea> --direction <id>` and `di show` the best one or two results.
2. **Diverge.** Write one line per take, before any code: its structure, its main interaction, and what it gives up. Takes differ in layout, information order or interaction. Two that differ only in colour, spacing or wording are one take. Stop at three. If the idea has only one or two real answers, build those and say why.
3. **Build** every take on the project's components and tokens, with the same realistic sample data. Each one works by mouse and keyboard, and shows two states: the main one and the hardest one for this idea, such as overflow, empty or error.
4. **Look.** Run `di lint <folder>`, then open each take at 390 and 1440 px, light and dark. Fix what is broken, so the user judges the idea and not a bug.
5. **Ask.** Give the link, then per take: its name, what it does best, what it gives up. Recommend one with a reason. Then end the turn and wait for the answer. The user may pick one, combine parts of several, or reject all. For a combination, build it as a new take and ask again. For a rejection, ask what was missing and return to step 2.
6. **Hand over.** Continue with create-component or create-ui-pattern, passing on the chosen take. Treat its code as a draft: it still needs the full set of states, the contract and the tests. Keep the other takes, and ask before deleting any.

If you cannot reach the user, as in a subagent or an unattended run, stop after step 4 and return the takes and your recommendation as the result.

## Where takes live

**In the library:** `apps/storybook/prototypes/<id>/`, which git ignores and only the Storybook dev server loads. Use one file per take, `take-a.tsx` to `take-c.tsx`, and `<id>.stories.tsx` titled `Prototypes/<id>` with these stories:

- `Compare` and `CompareHardest`: all takes labelled on one page, in the main and the hardest state. Put small components side by side. Stack patterns and screens at full width, because breakpoints follow the viewport and a narrow column would show the wrong layout.
- `TakeA`, `TakeB`, `TakeC`: each alone at full size. Name the components after their idea, since a component called `TakeA` would clash with its story.

Start `pnpm storybook` in the background, or reuse the one running on port 6006. Link to `http://localhost:6006/?path=/story/prototypes-<id>--compare`. For screenshots, open `http://localhost:6006/iframe.html?id=prototypes-<id>--take-a&viewMode=story&globals=theme:dark`.

**In another project:** use its Storybook if it has one, otherwise a development-only preview page with the same views. Keep takes out of the production build and out of commits.

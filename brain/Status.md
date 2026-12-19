# Status (overwrite each session — current truth only)

**Last updated:** 2026-12-19

Product state and the task list live in `docs/roadmap/STATUS.md` and `docs/roadmap/TASKS.md`. This note holds only where work stopped.

## Where we are
- `main` has the platform and the `prototype` skill.
- Pull request #1 brings `feat/layout-composition` into `main`: layout research, 28 patterns with examples, and layout checks in six skills and two agents.
- `pnpm verify` passed on 2026-12-19, before the last edits to skill text and Markdown. `pnpm test:visual` (564) and `pnpm layout:check` (28) passed on 2026-12-18. All on Windows with Chromium.
- The validation scenarios were run mostly once per side. They show better checking by agents, not clearly better screens. See `docs/layout-composition/VALIDATION-SCENARIOS.md`.

## Next step
1. Check that CI is green on pull request #1, merge it, then switch the local folder to `main` and pull. The installed `di` plugin reads this folder, so the checked-out branch decides which skills every project gets.
2. Try the `prototype` skill on a real component (task 1).
3. Remove layout drift in our own library: page widths `max-w-4xl` to `max-w-7xl`, headers of 56 and 64 px (task 2).

## Blockers / waiting
- The owner chooses a public package scope to replace `@di` (task 3).

## Environment gotchas
None recorded. New ones go in `brain/Gotchas.md`.

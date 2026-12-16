---
name: capture-reference
description: Capture a public web page or product interface as reference evidence in the library, with measured styles. Use when asked to save, capture or add a design reference.
argument-hint: "<url>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`. This skill edits the library itself. Work in the folder that `di where` prints. Follow `docs/contributing/REFERENCES.md`.

1. `di search <product>` to avoid a duplicate.
2. `pnpm refs:capture --id <kebab-id> --url <url>`, with `--schemes`, `--state`, `--hover`, `--click`, `--press` and `--measure` as needed.
3. Open every PNG and confirm it shows the intended state.
4. Continue with the analyze-screenshot skill.

Visit only as an ordinary signed-out visitor. If a page shows a login wall, bot check or error, stop and log it in `references/UNAVAILABLE.md`. Captures stay private in `references/captures/`.

---
name: update-design-knowledge
description: Add, correct or retire knowledge in the design library, with sources and confidence. Use when new evidence confirms, contradicts or outdates an existing entry.
argument-hint: "<claim or source>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`. This skill edits the library itself. Work in the folder that `di where` prints. Format: `knowledge/README.md`.

1. `di search <topic> --type knowledge`. Edit the existing entry if there is one.
2. Set `horizon`, `stance` and `confidence` from the evidence, using `knowledge/research/taxonomy.md`. One blog post is low confidence however good it sounds.
3. When evidence conflicts, keep both with dates and say which you trust and why.
4. Keep the rules testable: a number, or a yes or no.
5. Update `updated`, then run `pnpm content:build`.
6. Check what depends on it: directions, contracts and patterns that cite the old claim.

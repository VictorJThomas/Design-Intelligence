---
name: analyze-interaction-flow
description: Analyse a multi-step interaction such as checkout, onboarding or a filter workflow from captured states. Use when behaviour over time matters more than one screen.
argument-hint: "<url or capture id>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

1. Capture each step as its own named state: `pnpm refs:capture --id <id> --url <url> --state step-2-open --click "<selector>"`. Never submit a form, purchase or sign-up.
2. For each step record: what the user knows, what they decide, the control, the feedback, what changes, and how they go back.
3. Look for lost input, missing progress or cost, dead ends, focus that jumps, silent failure, and confirmation where undo would serve.
4. Write observations in `interaction.observed` and everything you could not reach in `interaction.notObserved`.
5. State the interaction as a contract: trigger, feedback, result, recovery, keyboard path.

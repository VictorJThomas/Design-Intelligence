---
name: extract-design-tokens
description: Extract colours, type, spacing and radii from an existing project or page and map them to semantic tokens. Use when adopting the library in an existing codebase or auditing style drift.
argument-hint: "<path or url>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

1. Collect values. Project: its theme config, CSS variables, then `di lint <src>` for hardcoded ones. Page: `pnpm refs:capture --measure "h1;p;button;table td"` in the library.
2. Group near-duplicates and count uses. Frequency separates the system from the accidents.
3. Map each to a semantic role from `di tokens`: canvas, surface, text levels, borders, action, accent, status, focus.
4. Report: the mapping, values with no role, roles with no value, and contrast failures.
5. Propose the migration in order of use count. Do not change the project's styles unless asked.

For a third party's page, extract the relationships (ratios, steps, roles) and not its brand palette.

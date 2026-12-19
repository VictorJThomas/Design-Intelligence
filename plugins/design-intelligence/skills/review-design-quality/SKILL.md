---
name: review-design-quality
description: Review an interface for design quality, accessibility and fit with its direction, with ranked findings. Use before merging UI work or when something feels off.
argument-hint: "<path or url>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

Use the `ux-reviewer` agent for a large surface. For a small one, do it inline.

1. Load `DESIGN.md` and `di direction <id>`.
2. Run `di lint <path>`.
3. Look at the rendered interface. If you cannot, say the review covers code only.
4. Score each from 1 (ad hoc) to 4 (excellent), with the evidence for the score:
   - Structure: one consistent set of nouns and actions across navigation, menus and shortcuts
   - Hierarchy: the primary fact or action is found within two seconds
   - Composition: grouping, one lead per region, shared edges, the right layout model (`di show layout-rules`), and the arrangement at 320, 768 and 1440 px
   - Type and space: roles, tabular figures, alignment, consistent rhythm
   - States: hover, active, focus, loading, empty, error, undo
   - Resilience: contrast, keyboard, reduced motion, small screens, long content
   - Enforceability: values come from tokens
5. List findings by severity, each with location, effect on the user, and fix.

Fix only if asked.

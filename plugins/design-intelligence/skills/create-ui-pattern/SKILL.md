---
name: create-ui-pattern
description: Compose components into a reusable product pattern or full screen, such as a filterable table, settings page or approval flow. Use when the task spans several components.
argument-hint: "<pattern or screen>"
---

`di` below means `node "${CLAUDE_PLUGIN_ROOT}/scripts/di.mjs"`.

1. Read the project's `DESIGN.md`, then `di recommend <task> --direction <id>` and `di show <pattern>`.
2. Write down the user's job, the data shape and the states: empty, first use, loading, partial, error, no permission, overflow.
3. For a new pattern or screen, run the prototype skill and wait for the user's choice. Skip this for a change to an existing one, when a take is already chosen, or when the user says to skip it.
4. Compose from existing components. If one is missing, build it separately with the create-component skill.
5. Decide what persists and where: filters in the URL, drafts across dismissal, layout across reloads.
6. Prefer reversible actions with undo. Reserve confirmation for irreversible actions and AI writes.
7. For AI features, show scope, sources, permissions and a reviewable change. Require confirmation before any write.
8. Verify as in create-component, including the keyboard path through the whole task.

In the library, add `packages/patterns/src/<id>/` with the same five files as a component, following `PatternContract`.

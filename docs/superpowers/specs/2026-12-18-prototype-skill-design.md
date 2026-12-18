# Prototype skill: design and plan

Approved by the owner, 2026-12-18.

**Intent.** When a new component or pattern is built, show up to three working takes on the idea and let the user choose before contracts, tests and docs are written for the wrong design.

**Non-goals.** No gate for small edits or when something existing fits. Takes are not production code.

## Approaches

| Option | Trade-off |
|---|---|
| **Storybook with real tokens and components (chosen)** | Seen exactly as it would ship, and the winner's code carries over. Needs a small Storybook config change |
| Standalone HTML page | Works anywhere, but the winner is rewritten and may look different |
| Text sketches | Cheapest, but feel and interaction cannot be judged |

Triggering is automatic from both create skills (owner's choice), and by hand with `/di:prototype`.

## Decisions

- Takes live in `apps/storybook/prototypes/<id>/`, ignored by git. Not the repository root: `react` and `@di/*` do not resolve there under pnpm. Not `packages/*/src`: `lint:contracts` requires five files per folder.
- Storybook loads them in development only. The static build feeds the visual tests and must not contain them.
- Rejected takes stay on disk until the user approves deleting them.

## Plan

### 1. Storybook support

- `.gitignore`: ignore `apps/storybook/prototypes/`.
- `apps/storybook/.storybook/main.ts`: add `../prototypes/**/*.stories.tsx` in development only. A missing folder must not break `dev` or `build`.
- `apps/storybook/.storybook/preview.css`: add a Tailwind `@source` for `../prototypes`.
- `apps/storybook/package.json`: add `lucide-react` at the range `packages/patterns` uses, so takes can use the same icons.

Check with a temporary take that uses a utility class found nowhere else in the repository: the dev server lists it in `/index.json` and the class is styled; `storybook-static/index.json` does not list it; with the folder absent, both still work.

### 2. Skill

- Create `plugins/design-intelligence/skills/prototype/SKILL.md`.
- `create-component`: new step between reuse (2) and research (3). `create-ui-pattern`: new step between states (2) and composing (3).
- `CHANGELOG.md`, Unreleased, Added: one line.

### 3. Verify

`pnpm verify`, and `claude plugin validate plugins/design-intelligence`.

# ADR 0001: Stack

Accepted, 2026-12-16.

**Context.** A React and TypeScript library, consumable by unrelated projects, built on a Windows machine with limited memory.

**Decision.** pnpm workspaces, TypeScript 7, React 19, Tailwind CSS 4, Radix primitives, Vite 8, Storybook 11, Vitest 5, Playwright with axe-core.

- **oxlint, not ESLint.** TypeScript 7 is a native compiler, and `typescript-eslint` depends on the older JavaScript compiler API. oxlint covers the React, hooks and jsx-a11y rules without it.
- **`tsc` emit, not a bundler, for packages.** Consumers bundle. Plain ESM plus `.d.ts` is enough.
- **Node runs the tooling's TypeScript directly.** This requires Node 24 or later and erasable syntax only.
- **No database, no backend.** Content is files. The whole index fits in one JSON document.

**Consequences.** The tooling needs a recent Node. Consumers of the packages do not.

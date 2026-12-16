# Public and private boundary

Nothing in this repository is published automatically. Publishing is a manual step that needs the owner's explicit approval.

| Content | Location | Boundary |
|---|---|---|
| Third-party screenshots | `references/captures/` | **Private.** Gitignored. Never bundled by a public studio build |
| Original report text | `knowledge/research/private/` | **Private.** Gitignored |
| Reference analysis | `references/entries/` | Public. Original writing, plus facts such as measured sizes and source URLs |
| Knowledge, directions, tokens, components, plugin | everywhere else | Public, MIT |
| Fonts | npm `@fontsource*` packages | SIL OFL 1.1, not vendored here |

## Rules

1. `provenance.redistributable` is `false` unless the source has an explicit licence permitting reuse. The manifest build rejects `true` next to "All rights reserved" or an unknown licence.
2. The studio shows captures only through `pnpm dev:private`, a local server. A production build has no code path to the captures folder.
3. Product names identify sources. They do not imply endorsement. Directions are our own: do not name one after a company.
4. Do not ship a third party's logo, typeface, illustration or exact palette. Record the principle instead.
5. Before any public release, run the checklist in `docs/contributing/RELEASING.md`.

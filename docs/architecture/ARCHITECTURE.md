# Architecture

Status: accepted, 2026-12-16. Decisions with trade-offs are recorded in [docs/decisions](../decisions).

## Starting point

The workspace was empty apart from `.claude/settings.local.json`. There was no code, git history or convention to preserve. The research report was found in Google Drive as "2027 UI/UX Design Trends"; see `knowledge/research/`.

## Shape

```text
apps/
  studio/        Reference browser, docs, component explorer, direction playground (one Vite app)
  storybook/     Stories for packages/ui and packages/patterns
packages/
  schema/        Zod schemas, types, manifest builder. The shared contract: change it first, and centrally
  tokens/        OKLCH generator -> DTCG JSON -> CSS. Owns every colour, size, font and duration
  ui/            Accessible React components. Each folder: component, contract, stories, tests
  patterns/      Product compositions built only from packages/ui
  cli/           `di`: query the library from any project. No dependencies, no build step
plugins/
  design-intelligence/   Claude Code plugin: skills, agents, launcher. The global integration
knowledge/       Markdown with JSON frontmatter, one claim-set per file
references/
  entries/       One JSON analysis per reference (original writing, public)
  captures/      Screenshots (third-party copyright, gitignored, private)
  manifest/      Generated index
design/
  directions/    One JSON spec per visual direction
tooling/         Capture, layout probe, layout example checks, design lint, visual QA
```

## Data flow

```text
references/entries/*.json ─┐
knowledge/**/*.md ─────────┤
*.contract.json ───────────┼─> schema/build-manifest ─> manifest.json ─┬─> studio (people)
design/directions/*.json ──┘        validates + cross-checks           └─> di CLI ─> skills (agents)

tokens/src/*.ts ─> DTCG JSON ─> tokens.css ─> Tailwind theme ─> ui ─> patterns ─> apps
```

People and agents read the same manifest, so they cannot drift apart.

## Theming axes

| Attribute on `<html>` | Values | Changes |
|---|---|---|
| `data-direction` | quiet, editorial, fintech, expressive | Fonts, neutral and accent hue, radius, density, motion, elevation |
| `data-theme` | light, dark | Semantic colour mapping |
| `data-contrast` | (unset), high | Stronger text and borders |

A direction never forks a component. It only changes tokens. Where a direction needs different *structure*, that belongs in a pattern or page, not in `packages/ui`.

## Deviations from the brief

| Brief | Here | Why |
|---|---|---|
| `apps/docs`, `reference-browser`, `playground` | one `apps/studio` | They share the manifest, shell, theme switcher and search. Three apps would triple build and dev-server cost on a memory-constrained machine with no independent deploy need |
| `packages/icons` | `lucide-react` directly | One icon set with one stroke weight. A wrapper adds indirection without behaviour |
| `packages/templates` | page compositions in `packages/patterns` | A template is a pattern at page scale. Split when there are enough to justify it |
| `packages/design-config` | `packages/tokens` + `design/directions` | The token CSS is the config |
| `references/production/`, `concepts/`, ... | flat `entries/`, typed metadata | A reference is often several categories at once; folders force one. `evidenceType` is validated, folder names are not |
| `.claude/agents`, `.claude/skills` | `plugins/design-intelligence/` | A plugin works in every project. Keeping a second copy in `.claude/` would drift |
| Root `design-intelligence/` folder | repository root is this workspace | Avoids a nested project folder |

## Dependency graph of the work

```text
schema ──┬─> reference capture ─> entries ──┬─> directions ─┐
         └─> knowledge ─────────────────────┘               │
tokens ──> ui ──> patterns ──> studio <─────────────────────┘
                     └──> contracts ─> cli ─> plugin ─> external test project
```

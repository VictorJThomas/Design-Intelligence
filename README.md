# Design Intelligence

A design library for people and for coding agents. It holds analysed interface references, sourced design knowledge, four visual directions, and the React components and patterns that implement them. Every record is structured data, so an agent can ask a small question and get a small answer.

## Start

Needs Node 24 or later and pnpm 10.

```sh
pnpm install
pnpm tokens:build
pnpm content:build
pnpm dev          # studio at http://localhost:5180
pnpm storybook    # components at http://localhost:6006
```

`pnpm dev:private` also shows your local screenshots. They are private and never part of a build.

## What is inside

| Path | Content |
|---|---|
| `references/` | Analysed interfaces with measured values, limits and what not to copy |
| `knowledge/` | Principles, trends, UX patterns, accessibility, typography, AI interaction and case studies, with sources |
| `design/directions/` | Quiet Product, Editorial & Premium, Fintech Precision, Expressive Consumer |
| `packages/tokens` | Design tokens in OKLCH: primitive, semantic, component. Exported as CSS, Tailwind 4 and DTCG JSON |
| `packages/ui` | 21 accessible components on Radix primitives |
| `packages/patterns` | Whole product patterns built from the components |
| `packages/cli` | `di`, the query tool |
| `plugins/design-intelligence` | Claude Code plugin with skills and agents |
| `apps/studio` | Browser for all of the above |

## Use it in a React project

Nothing is published to npm. Build tarballs and install those:

```sh
pnpm build
pnpm -r --filter "./packages/{tokens,ui,patterns}" exec pnpm pack --pack-destination ../../release
```

With Tailwind 4:

```css
@import "tailwindcss";
@import "@di/tokens/fonts.css";
@import "@di/ui/theme.css";
@source "../node_modules/@di/ui/dist";
@source "../node_modules/@di/patterns/dist";
```

Without Tailwind, import `@di/tokens/fonts.css` and `@di/ui/styles.css` for the components. Patterns need the Tailwind setup.

Choose a look on the root element. `themeScript()` from `@di/tokens` goes inline in `<head>` and prevents a flash of the wrong theme.

```html
<html data-direction="fintech" data-theme="dark">
```

## Use it from Claude Code in any project

These two steps change your own Claude Code and home folder settings, so run them yourself. Replace the path with this folder.

```sh
node packages/cli/src/di.ts link
claude plugin marketplace add "<path to this folder>"
claude plugin install di@design-intelligence
```

Then, in any project, ask for interface work as usual, or call a skill such as `/di:review-design-quality`. To try it without installing, run `claude --plugin-dir "<path>/plugins/design-intelligence"`.

## Check your work

`pnpm verify` runs every static check, all tests and all builds. `pnpm test:visual` then checks the built apps in a browser: accessibility, overflow, theme flash and screenshots.

More: [architecture](docs/architecture/ARCHITECTURE.md), [roadmap](docs/roadmap/ROADMAP.md), [contributing](CONTRIBUTING.md), [public and private content](docs/architecture/PUBLIC-PRIVATE.md).

## Licence

Code and original writing are MIT. Product names identify sources and imply no endorsement. Fonts come from `@fontsource` packages under the SIL Open Font Licence.

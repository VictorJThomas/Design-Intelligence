# Layout composition

How to decide the composition and layout of an interface. Look entries up with `di search`, `di show <id>` and `di recommend`; this page is the map.

## Start here

| You are about to | Read |
|---|---|
| Write layout code | `layout-rules` (35 checkable rules; each names the file that justifies it) |
| Choose Grid, Flexbox, a table or plain flow | `layout-decision-framework`, then `layout-grid-vs-flex` |
| Build a known arrangement | The matching `lp-*` pattern and its runnable example |
| Debug an overflow, a missing ellipsis or a misaligned column | `layout-anti-patterns` |
| Decide who sets a margin, width or column count | `layout-ownership` |
| Make a screen work on a phone | `layout-responsive-composition`, `layout-adaptive-transformations` |
| Compare several pages for drift | `layout-consistency-audit` |

## Folders

- `fundamentals/`: hierarchy, alignment, spacing, density, levels of composition.
- `grid/`, `flexbox/`: how each model sizes, aligns and fails, with measured results.
- `responsive/`: transformations, breakpoints, container queries.
- `consistency/`: what must repeat, who enforces it, how to audit it.
- `decisions/`: the decision tree and matrix, ownership, anti-patterns, rules.
- `patterns/`: the catalog. `examples/` holds one runnable HTML file per pattern.
- `case-studies/`: what shipped products and design systems do, with dated captures.

## How far to trust it

- **Observed** was seen in a capture, **Verified** was read from source or computed styles, **Inferred** is our reading. A computed style shows the result at one viewport, not the rule its author wrote.
- Browser measurements come from Chromium only. Open questions are G20 to G37 in `knowledge/research/gaps.md`.
- Numbers marked "practice" have no study behind them. Treat them as defaults to question.

## Check

`pnpm layout:check` opens every example at six widths and fails on page overflow. `pnpm content:build` validates metadata and headings. File names, ids and evidence rules are in `docs/layout-composition/BRIEF.md`.

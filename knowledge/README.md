# knowledge/

Structured, traceable design knowledge for designers and coding agents. Every file is markdown with a JSON frontmatter block validated by `packages/schema/src/index.ts` (`KnowledgeMeta`) and indexed by `pnpm content:build`.

## Folders
- `research/` - `sources/` records of source material, `taxonomy.md` (how claims are classified), `gaps.md` (what we do not know). `research/private/` holds raw source text and is never indexed.
- `principles/` - product principles (horizon recommendation), each with testable rules.
- `trends/` - one file per trend, with horizon (observed, emerging, forecast) and stance.
- `ux-patterns/`, `accessibility/`, `typography/`, `agentic-ux/` - applied guidance by topic.
- `layout-composition/` - how interfaces are composed: guidance by topic (kind `layout`), a pattern catalog (kind `layout-pattern`, with a `layout` metadata object), case studies, and runnable `examples/*.html` checked by `pnpm layout:check`. Ids, files and rules are fixed in `docs/layout-composition/BRIEF.md`.
- `product-case-studies/` - critical summaries of products. Figures may be superseded by first-hand entries in `references/entries/`.

## Frontmatter
```
---json
{ "id": "kebab-case-unique", "title": "...", "kind": "principle", "horizon": "observed",
  "summary": "40-400 chars", "directions": [], "patterns": [], "stance": "adopt",
  "confidence": "medium", "sources": [{ "label": "...", "url": "...", "tier": "primary" }],
  "updated": "YYYY-MM-DD" }
---
```
Kind `layout-pattern` also needs a `layout` object (category, models, responsive, references, library, example); no other kind may have one. Allowed values live in the schema. Read `research/taxonomy.md` before choosing horizon, stance or confidence.

## Body shape
120-350 words: `## Claim`, `## Evidence`, `## Apply`, `## Limits`. Evidence names sources and what they say. Apply is imperative and testable with numbers. Limits says what is unknown and when the claim fails.

Kinds `layout` (500-1,400 words: Claim, Concepts, Evidence, Examples, Mistakes, Apply, Limits) and `layout-pattern` (250-600 words plus code, eleven fixed headings) have longer bodies. `pnpm content:build` checks the headings are present and in order. Shapes, the evidence rules and the file list: `docs/layout-composition/BRIEF.md`.

## Adding a file
1. Pick the folder by `kind`; name the file in kebab-case (numeric prefix only for ordered sets).
2. Choose horizon and confidence using the taxonomy; cap confidence at the weakest load-bearing source.
3. Cite only sources you read. Use tier primary for a product's own docs or original research, secondary for commentary, internal for private material. For W3C criteria cite https://www.w3.org/TR/WCAG22/.
4. Paraphrase; do not paste long passages.
5. If you lack evidence, add a row to `research/gaps.md` instead of weakening the claim.
6. Run `pnpm content:build`; fix problems that name your file.

## Provenance
Files derived from the 2027 UI/UX report cite `research-2027-uiux-report` and inherit its caveats; see its errata before quoting figures.

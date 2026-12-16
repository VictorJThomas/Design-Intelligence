# knowledge/

Structured, traceable design knowledge for designers and coding agents. Every file is markdown with a JSON frontmatter block validated by `packages/schema/src/index.ts` (`KnowledgeMeta`) and indexed by `pnpm content:build`.

## Folders
- `research/` - `sources/` records of source material, `taxonomy.md` (how claims are classified), `gaps.md` (what we do not know). `research/private/` holds raw source text and is never indexed.
- `principles/` - product principles (horizon recommendation), each with testable rules.
- `trends/` - one file per trend, with horizon (observed, emerging, forecast) and stance.
- `ux-patterns/`, `accessibility/`, `typography/`, `agentic-ux/` - applied guidance by topic.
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
Allowed values live in the schema. Read `research/taxonomy.md` before choosing horizon, stance or confidence.

## Body shape
120-350 words: `## Claim`, `## Evidence`, `## Apply`, `## Limits`. Evidence names sources and what they say. Apply is imperative and testable with numbers. Limits says what is unknown and when the claim fails.

## Adding a file
1. Pick the folder by `kind`; name the file in kebab-case (numeric prefix only for ordered sets).
2. Choose horizon and confidence using the taxonomy; cap confidence at the weakest load-bearing source.
3. Cite only sources you read. Use tier primary for a product's own docs or original research, secondary for commentary, internal for private material. For W3C criteria cite https://www.w3.org/TR/WCAG22/.
4. Paraphrase; do not paste long passages.
5. If you lack evidence, add a row to `research/gaps.md` instead of weakening the claim.
6. Run `pnpm content:build`; fix problems that name your file.

## Provenance
Files derived from the 2027 UI/UX report cite `research-2027-uiux-report` and inherit its caveats; see its errata before quoting figures.

---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "theming"
 ],
 "id": "trend-dtcg-token-graph",
 "title": "Three-layer W3C DTCG 2025.10 token graph",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Primitive, semantic and component tokens in the DTCG JSON format. Report row: 2026 Observed, adopt now. Figures about adoption are second-hand.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Digital Applied - Design Systems in 2026",
   "url": "https://www.digitalapplied.com/blog/design-systems-2026-scale-ui-without-chaos-methodology",
   "tier": "secondary"
  },
  {
   "label": "Supernova - Figma Variables vs Design Tokens in 2026",
   "url": "https://www.supernova.io/blog/understanding-the-differences-between-figma-variables-and-design-tokens",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Layered tokens in DTCG JSON are the mainstream way to run multi-theme systems.

## Evidence
- Digital Applied states DTCG shipped v2025.10 on 2025-10-28 with over 24 backing organizations, and 84% of about 300 surveyed professionals report token adoption. Both are second-hand.
- Supernova (Nov 2026) says Figma variables export as DTCG for colors, numbers, strings, booleans and font families, but composite tokens (typography, shadow, border, gradient) lack a native variable type.
- Report matrix row 1 (section 9): horizon 2026 Observed; maturity Established best practice; 2027 relevance Very High; difficulty Medium; recommendation Adopt now. This library classifies it as observed with stance adopt and confidence medium after re-grading the sources.

## Apply
- Components bind to semantic tokens only; semantic bind to primitives.
- Export DTCG JSON in CI to CSS custom properties; keep composites in your token source, not in Figma variables.
- Check that Style Dictionary version supports your DTCG version before upgrading (report: v4 native, v5 adding full parity).

## Limits
- The specification itself was not read (gap G5). Survey numbers cap at medium.
- Tooling versions in the report may be stale.

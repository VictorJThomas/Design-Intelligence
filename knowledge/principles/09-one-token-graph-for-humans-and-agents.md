---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "theming"
 ],
 "id": "principle-one-token-graph-for-humans-and-agents",
 "title": "Build one semantic token graph for both engineers and coding agents",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Express design decisions as layered tokens and structured docs that humans and coding agents read from the same source.",
 "stance": "adopt",
 "confidence": "low",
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
   "label": "Smashing Magazine - Design Systems category index",
   "url": "https://www.smashingmagazine.com/category/design-systems/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Primitive, semantic and component tokens in a machine-readable format keep humans and agents consistent.

## Evidence
- Digital Applied (agency blog) describes three layers and the W3C DTCG v2025.10 format. The report adds that Murphy's roughly 1,000-run evaluation found prose docs mislead agents, but cites only a Smashing category page.

## Apply
- Components reference semantic tokens only; zero primitive hex values in component code (lint).
- Publish tokens as DTCG JSON and a short structured spec (see trend-agent-readable-design-md).
- Give agents explicit constraints: allowed tokens, forbidden patterns, component boundaries.
- Enforce in CI; manual vigilance is not a control.

## Limits
- The agent-evaluation result is unverified (gap G7).
- Layer count is a convention, not a rule.

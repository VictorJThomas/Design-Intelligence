---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "documentation",
  "theming"
 ],
 "id": "trend-agent-readable-design-md",
 "title": "Agent-readable DESIGN.md and structured docs",
 "kind": "trend",
 "horizon": "emerging",
 "summary": "Machine-readable design specs so coding agents follow tokens and constraints. Emerging; community registries, with one unverified evaluation.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Smashing Magazine - Design Systems category index",
   "url": "https://www.smashingmagazine.com/category/design-systems/",
   "tier": "secondary"
  },
  {
   "label": "getdesign.md - Raycast DESIGN.md",
   "url": "https://getdesign.md/raycast/design-md",
   "tier": "secondary"
  },
  {
   "label": "Community DESIGN.md for vercel.com (educlopez/design-bites)",
   "url": "https://github.com/educlopez/design-bites/blob/main/design-mds/vercel.com/DESIGN.md",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Structured, constraint-first docs reduce agent errors compared with prose docs.

## Evidence
- The report says community registries publish DESIGN.md files for Vercel, Linear and Raycast, and cites Murphy's roughly 1,000-run evaluation via a Smashing category page, which we could not verify.
- Report matrix row 10 (section 9): horizon 2026-2027; maturity Gaining momentum; 2027 relevance High; difficulty Low-Medium; recommendation Adopt for dev teams. This library classifies it as emerging with stance adopt-selectively and confidence low after re-grading the sources.

## Apply
- Write constraints as lists: allowed tokens, forbidden patterns, component boundaries.
- Ship DTCG JSON alongside.
- Enforce with lint; do not rely on the doc alone.

## Limits
- Registries are third-party extractions, not vendor-published.
- Evaluation not verified (gap G7).

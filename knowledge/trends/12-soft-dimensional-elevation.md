---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "elevation-system",
  "theming"
 ],
 "id": "trend-soft-dimensional-elevation",
 "title": "Soft dimensional elevation (hairlines, inset highlights)",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Depth through surface luminance steps, 1px low-alpha borders and top-edge inset highlights, especially on dark canvases where shadows vanish.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "getdesign.md - Raycast DESIGN.md",
   "url": "https://getdesign.md/raycast/design-md",
   "tier": "secondary"
  },
  {
   "label": "Metabrand - Webflow Design Trends for 2026",
   "url": "https://www.metabrand.digital/learn/webflow-design-trends-for-2026",
   "tier": "secondary"
  }
 ]
}
---
## Claim
On dark surfaces, a luminance ladder plus hairlines communicates elevation better than drop shadows.

## Evidence
- A community Raycast spec gives a 4-step ladder (#07080a, #0d0d0d, #101111, #121212) with #242728 hairlines and inset highlights. Metabrand (agency) discusses directional light cues generally.
- Report matrix row 12 (section 9): horizon 2026 Observed; maturity Gaining momentum; 2027 relevance High; difficulty Low; recommendation Adopt. This library classifies it as observed with stance adopt-selectively and confidence low after re-grading the sources.

## Apply
- Define 3-4 surface tokens and one hairline token per theme.
- Give inset highlight a token; use it on dark panels only.
- Check that borders meet 3:1 where they are the only boundary of a control (1.4.11).

## Limits
- The report advises adopt; we downgrade to adopt-selectively because both sources are secondary and the technique is dark-theme-specific.
- Hex values are community extractions.

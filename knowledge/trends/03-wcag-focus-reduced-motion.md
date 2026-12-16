---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "theming"
 ],
 "id": "trend-wcag-focus-reduced-motion",
 "title": "WCAG 2.2 with double-ring focus and reduced motion",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Baseline accessibility bundle in the report. The standard is solid; the double-ring focus is a community-documented Vercel detail, not a WCAG requirement.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "W3C - WCAG 2.2",
   "url": "https://www.w3.org/TR/WCAG22/",
   "tier": "primary"
  },
  {
   "label": "Digital Applied - Design Systems in 2026",
   "url": "https://www.digitalapplied.com/blog/design-systems-2026-scale-ui-without-chaos-methodology",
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
Build WCAG 2.2 AA conformance, visible high-contrast focus and prefers-reduced-motion support into primitives from the start.

## Evidence
- WCAG 2.2 is a normative W3C recommendation. 2.4.7 Focus Visible and 2.4.11 Focus Not Obscured (Minimum) are AA; 2.4.13 Focus Appearance is AAA.
- A community DESIGN.md for vercel.com reports a double ring: 2px background-colored gap plus 4px blue ring, visible even on blue buttons.
- Report matrix row 3 (section 9): horizon 2026 Observed; maturity Established best practice; 2027 relevance Very High; difficulty Low-Medium; recommendation Adopt now. This library classifies it as observed with stance adopt and confidence medium after re-grading the sources.

## Apply
- Target WCAG 2.2 AA; treat 2.4.13 as a goal.
- Use two-tone focus (inner gap plus outer ring) so one layer always contrasts with the surface; verify at least 3:1 between ring and adjacent colors.
- Provide a reduced-motion path for all non-essential motion (see accessibility-reduced-motion).

## Limits
- The row mixes a standard with a community pattern; the confidence reflects the mixture.
- The report's claim that the EU Accessibility Act makes WCAG 2.2 the legal baseline is unverified (gap G16).

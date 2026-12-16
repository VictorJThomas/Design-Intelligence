---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "theming"
 ],
 "id": "trend-light-dark-parity-no-flash",
 "title": "First-class light/dark parity with zero first-frame flash",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Treat light and dark as co-equal, OS-respecting themes and prevent a flash of the wrong theme on load. Support is mostly from one blog.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  },
  {
   "label": "designlang.app - Design systems from 31 websites",
   "url": "https://designlang.app/design-systems",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Offer both themes with equal care and apply the right one before first paint.

## Evidence
- The Kitbase says an inline pre-paint script is the decisive technique.
- designlang's 31-site audit reports 20 homepages led with light UI and 11 with dark, so dark-only is not the norm (second-hand count of one tool).
- Report matrix row 7 (section 9): horizon 2026 Observed; maturity Established / Momentum; 2027 relevance High; difficulty Medium; recommendation Adopt. This library classifies it as observed with stance adopt and confidence low after re-grading the sources.

## Apply
- Apply stored or system theme in a blocking inline script in the document head.
- Use tinted off-black and soft off-white rather than #000 and #fff (report guidance, aesthetic).
- Test each theme against 1.4.3 and 1.4.11.

## Limits
- Counts come from one extraction tool on marketing pages.
- Off-black hex ranges are taste, not tested readability (gap G18).

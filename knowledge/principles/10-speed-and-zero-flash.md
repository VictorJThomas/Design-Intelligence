---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "theming"
 ],
 "id": "principle-speed-and-zero-flash",
 "title": "Prioritize speed and zero-flash stability as aesthetic qualities",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Perceived quality includes load behavior: no white flash before dark mode, no jittering numbers, and responsiveness that feels immediate.",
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
   "label": "Shrey Sampat - Linear and the Architecture of Feels Right",
   "url": "https://medium.com/@shreysampat/linear-and-the-architecture-of-feels-right-cbfff9922e6c",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Instant response and visual stability are design outputs, not engineering extras.

## Evidence
- The Kitbase (single blog) calls for an inline pre-paint script so dark-mode users never see a white flash.
- The report credits Linear's local-first optimistic updates for repetitive triage and honest progress for slow jobs, via one Medium essay.

## Apply
- Apply the saved or system theme in a blocking inline script before first paint; test with throttled CPU and dark preference.
- Use tabular numerals on any live-updating figure.
- Optimistic update for fast repetitive actions; explicit progress for jobs you expect to be slow.
- Set budgets: the report gives only 'sub-second' for marketing load; define your own thresholds.

## Limits
- No latency numbers are given for apps.
- Optimistic updates need conflict and rollback handling the report does not cover.

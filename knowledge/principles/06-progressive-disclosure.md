---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "fintech"
 ],
 "patterns": [
  "dashboard-overview",
  "kpi-cards"
 ],
 "id": "principle-progressive-disclosure",
 "title": "Reveal complexity progressively: 5 to 9 defaults, depth one click away",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Default views expose a handful of items; detail lives one interaction away. The 5-9 range comes from an agency review of 35 dashboards, so treat it as a heuristic.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "925 Studios - SaaS Dashboard Design Examples 2026",
   "url": "https://www.925studios.co/blog/saas-dashboard-design-examples-2026",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Default overviews should contain 5 to 9 core elements, led by one north-star metric, with breakdowns in tabs, filters or drawers.

## Evidence
- 925 Studios (agency blog) reviewed 35 shipped SaaS dashboards and reports Plausible with 6 core cards and Stripe with 3-4 primary figures.
- The same source separates internal dashboards (dense, compact) from client-facing ones (annotated, export-ready).

## Apply
- Count elements on the default overview; fail the review above 9.
- Place the single most important metric top-left.
- Every hidden detail must be reachable in one click or keystroke from the overview.
- Client-facing views add a sentence explaining why the metric moved.

## Limits
- One agency blog; no task-time study. The range 5-9 is not validated.
- Power-user internal tools may justify more density (see ux-dashboards).

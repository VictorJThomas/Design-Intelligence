---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "fintech"
 ],
 "patterns": [
  "dashboard-overview",
  "kpi-cards",
  "activity-feed"
 ],
 "id": "ux-dashboards",
 "title": "Dashboards: 5 to 9 core elements, one north star",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Default overviews carry 5-9 elements led by one metric, with detail in tabs, filters and drawers. Based on one agency review of 35 dashboards.",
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
  },
  {
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  }
 ]
}
---
## Claim
A dashboard overview should answer 'how are we doing and what changed' on one screen, then get out of the way.

## Evidence
- 925 Studios reviewed 35 shipped SaaS dashboards: effective overviews show 5-9 core elements anchored by a top-left north-star metric. Plausible shows 6 cards, Stripe 3-4 figures.
- Sparkline KPIs paired with a live activity feed show totals and recent change together (The Kitbase).
- Internal dashboards tolerate compact padding and density; client-facing ones need annotations and export defaults.

## Apply
- Count elements; at most 9 on the default view.
- One north-star metric, top-left; all others secondary in size.
- Put breakdowns behind tabs, global date/segment filters or a slide-over drawer.
- Pair each KPI with a sparkline and show an activity feed of what changed.
- For client-facing views add a one-line explanation of metric movement.

## Limits
- Agency blog; the numbers describe a sample, not a tested optimum (see principle-progressive-disclosure).
- Dense ops views can exceed 9 if the users are experts and tasks require comparison.

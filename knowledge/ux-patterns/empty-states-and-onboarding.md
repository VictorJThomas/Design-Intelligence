---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "empty-state",
  "onboarding"
 ],
 "id": "ux-empty-states-and-onboarding",
 "title": "Empty states and onboarding",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Turn empty states into structured first actions and start new accounts with an opinionated 5-9 metric view. Evidence is thin and mostly product-extension pages.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "SaaS UI - Dashboard UI inspiration",
   "url": "https://www.saasui.design/best-saas-dashboard-ui-inspiration",
   "tier": "secondary"
  },
  {
   "label": "Raycast Store - Attio extension",
   "url": "https://www.raycast.com/xmok/attio",
   "tier": "secondary"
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
An empty screen should teach the data model and offer the first creation action.

## Evidence
- The report cites the Raycast Attio extension, where an empty task list embeds direct creation with schema-aligned validation.
- On dashboards, a default 5-9 metric view avoids blank-slate overwhelm while allowing customization (925 Studios).

## Apply
- Replace 'No items found' with what the thing is, why it is empty, and a primary create action.
- Seed new dashboards with an opinionated default view; allow customization later.
- Do not block the product behind a long tour; start with the first useful action.

## Limits
- Instances are one extension page and agency summaries.
- No activation or retention data in the report.

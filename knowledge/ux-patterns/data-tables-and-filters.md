---json
{
 "updated": "2026-12-16",
 "directions": [
  "fintech",
  "quiet"
 ],
 "patterns": [
  "data-table",
  "filters"
 ],
 "id": "ux-data-tables-and-filters",
 "title": "Data tables and filters",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Inline editing, explicit auto-apply versus manual-apply filters, persistent state across pagination, and transparent calculations. Source is a workshop description.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "SmashingConf - Designing for Complex UIs (workshop page)",
   "url": "https://smashingconf.com/freiburg-2026/workshops/vitaly-friedman-complex-uis/",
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
Dense tables work when state is predictable: filters, sort and position survive navigation and edits.

## Evidence
- The SmashingConf workshop page recommends inline editing, an explicit choice between auto-apply and manual-apply filters, state persistence across pagination (keeping the footer reachable instead of infinite scroll), and visible calculation breakdowns.
- 925 Studios notes internal tools tolerate compact padding and high density.

## Apply
- Say whether a filter applies on change or on a button; do not mix within one table.
- Persist filters, sort and page across navigation and reload.
- Prefer pagination or load-more with a reachable footer over infinite scroll for tabular data.
- Right-align numeric columns with tabular numerals (see typography-tabular-numerals).
- Offer a way to see how a derived number was computed.

## Limits
- A workshop description, not research.
- Large virtualized tables bring accessibility costs not covered here.

---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "sidebar-navigation",
  "app-shell"
 ],
 "id": "ux-navigation-and-ia",
 "title": "Navigation and IA: persistent collapsible rail",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Desktop SaaS often uses a persistent left rail that collapses to an icon rail and remembers its state; mobile converts it to a drawer or bottom bar.",
 "stance": "adopt-selectively",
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
   "label": "NN/g - Top 10 UX Articles of 2025",
   "url": "https://www.nngroup.com/articles/top-articles-2025/",
   "tier": "primary"
  }
 ]
}
---
## Claim
A collapsible, state-persisted left rail suits apps with many destinations and daily use.

## Evidence
- The Kitbase describes a rail shrinking from about 248px to about 64px with tooltips, state surviving reloads. The report converts it to a drawer or bottom bar below 640px.
- NN/g's top-articles list is cited for hiding top-level navigation behind collapsed menus carrying a discoverability cost on exploratory sites.

## Apply
- Persist collapsed or expanded state per user across reloads.
- In collapsed mode, give each icon a tooltip and an accessible name.
- Below 640px use a drawer or bottom bar; at 640-1024px a collapsed icon rail (report blueprint).
- Do not hide primary destinations on exploratory or content sites.

## Limits
- The 248px and 64px widths come from one blog, not a standard.
- Content sites need visible top-level navigation more than a rail.

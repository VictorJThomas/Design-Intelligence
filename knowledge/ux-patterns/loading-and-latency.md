---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "app-shell"
 ],
 "id": "ux-loading-and-latency",
 "title": "Loading and latency",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Optimistic updates for fast repetitive actions, honest progress for slow jobs. The report gives no latency numbers.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Shrey Sampat - Linear and the Architecture of Feels Right",
   "url": "https://medium.com/@shreysampat/linear-and-the-architecture-of-feels-right-cbfff9922e6c",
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
Fast actions should feel instant; slow actions should say so.

## Evidence
- The report credits Linear with local-database optimistic updates for repetitive triage and explicit progress for slow asynchronous jobs (single Medium essay).
- Marketing pages should treat sub-second load as a conversion and AI-SEO asset (DisenoWebflow, cited via the report).

## Apply
- Use optimistic UI only where failure is rare and rollback is clear; show failure and restore the previous state.
- For jobs expected to take longer than your own threshold, show progress with a cancel or background option.
- Announce progress and completion to assistive tech (WCAG 4.1.3).
- Define latency budgets in your team; this report supplies none.

## Limits
- Gap G9. Local-first sync is an architecture choice, not a UI tweak.
- Skeletons versus spinners are not addressed.

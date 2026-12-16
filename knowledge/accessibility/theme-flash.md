---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "theming"
 ],
 "id": "a11y-theme-flash",
 "title": "Theme flash (no flash of wrong theme)",
 "kind": "accessibility",
 "horizon": "recommendation",
 "summary": "No WCAG criterion names theme flash. Prevent it with a blocking pre-paint script. Evidence is a single blog; test it yourself.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  },
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  }
 ]
}
---
## Claim
A flash of white before a dark theme is a comfort and quality defect; fix it by setting the theme before first paint.

## Evidence
- The Kitbase says the decisive technical requirement is an inline pre-paint script. The report repeats it in its checklist.
- No W3C criterion addresses this; WCAG 2.3.1 (three flashes) concerns flashing content, not a one-time load flash.

## Apply
- Resolve theme (stored choice, else system) in a tiny blocking script in the head before body renders.
- Set color-scheme so native controls and canvas match.
- Test: dark OS setting, throttled CPU, hard reload, capture the first frame.
- Keep the script small and CSP-compatible.

## Limits
- Single-source claim (gap G10). Technique details here are generic practice and were not tested in this library.
- Server-rendered themes via cookie are an alternative the report does not discuss.

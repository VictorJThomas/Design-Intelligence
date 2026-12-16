---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "app-shell",
  "sidebar-navigation"
 ],
 "id": "ux-responsive-adaptation",
 "title": "Responsive adaptation",
 "kind": "ux-pattern",
 "horizon": "recommendation",
 "summary": "Fluid, component-scoped adaptation with container queries and clamp(), plus a drawer or bottom bar for mobile navigation. Breakpoints in the report are a synthesis.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Smashing Magazine - Design Systems category index",
   "url": "https://www.smashingmagazine.com/category/design-systems/",
   "tier": "secondary"
  },
  {
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  },
  {
   "label": "NN/g - Liquid Glass Is Cracked, and Usability Suffers in iOS 26",
   "url": "https://www.nngroup.com/articles/liquid-glass/",
   "tier": "primary"
  }
 ]
}
---
## Claim
Cards and panels should adapt to their container, not only to the viewport, because sidebar state changes available width.

## Evidence
- The report cites Amit Sheen (Smashing, Jan 2026, category page) for CSS Grid, clamp() and container queries replacing pixel-perfect static layouts.
- Its blueprint: under 640px bottom bar or drawer; 640-1024px collapsed icon rail; 1024-1280px desktop; over 1280px with container queries on cards; about 1200px max content width. NN/g's iOS 26 review warns against shrunken tap targets colliding with floating bars.

## Apply
- Use container queries for cards that sit beside a collapsible sidebar.
- Use clamp() for type and spacing where fluid scaling is wanted.
- Test at 320px width and with 200% text zoom for reflow (WCAG 1.4.10).
- Keep targets at least 24x24 CSS px (see accessibility-target-size).

## Limits
- Breakpoints are not measured standards; derive yours from content.
- Container query support should be checked for your target browsers.

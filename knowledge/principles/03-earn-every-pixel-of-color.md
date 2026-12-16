---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "fintech"
 ],
 "patterns": [
  "color-system",
  "kpi-cards"
 ],
 "id": "principle-earn-every-pixel-of-color",
 "title": "Earn every pixel of color",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Reserve saturated hue for the primary interaction and for semantic status. Decorative color competes with the signals users depend on.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Community DESIGN.md for vercel.com (educlopez/design-bites)",
   "url": "https://github.com/educlopez/design-bites/blob/main/design-mds/vercel.com/DESIGN.md",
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
Color is a budget: one interactive accent hue, plus red, amber and green that mean status and nothing else.

## Evidence
- A community-extracted DESIGN.md for vercel.com reports status hues confined to dots of 10px or less and one interactive blue. It is not an official Vercel spec.
- 925 Studios reports Stripe using green for settled volume and red only for failures.

## Apply
- Define tokens so status colors cannot be referenced as decoration (lint: status.* only in status components).
- Use one accent hue for primary actions and focus; do not reuse it for charts of unrelated series.
- Never rely on color alone for state (WCAG 1.4.1); pair with icon or text.
- Audit: screenshot in grayscale; every status must still be identifiable.

## Limits
- Both sources are secondary. The 10px dot figure is one extraction of one page.
- Consumer, healthcare and hospitality products may need warmer palettes (the report's own caution).

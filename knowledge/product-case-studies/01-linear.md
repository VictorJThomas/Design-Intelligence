---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "app-shell",
  "sidebar-navigation",
  "command-palette",
  "theming"
 ],
 "id": "case-linear",
 "title": "Case study: Linear",
 "kind": "case-study",
 "horizon": "observed",
 "summary": "Dark-first dense issue tracker praised for calm. The report's figures come from community extractions; live measurement of the home page disagrees on typography.",
 "stance": "n/a",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Linear - A calmer interface for a product in motion",
   "url": "https://linear.app/now/behind-the-latest-design-refresh",
   "tier": "primary"
  },
  {
   "label": "Linear - How we redesigned the Linear UI (part II)",
   "url": "https://linear.app/now/how-we-redesigned-the-linear-ui",
   "tier": "primary"
  },
  {
   "label": "Front End Design Basics - Linear: redesigning a dense dark UI",
   "url": "https://frontenddesignbasics.vercel.app/docs/cases/linear-redesign",
   "tier": "secondary"
  },
  {
   "label": "Open Design - Linear design system extraction",
   "url": "https://open-design.ai/plugins/design-system-linear-app/",
   "tier": "secondary"
  },
  {
   "label": "designlang.app - Linear design system",
   "url": "https://designlang.app/design-system/linear",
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
Linear shows how a dense tool can feel calm through pruned chrome, perceptual color theming and one shared action layer.

## Evidence
- Linear's March 2026 post confirms scaled-down icons, fewer separators and colored team-icon backgrounds removed. The 2024 theme rework is described secondarily as three LCH inputs replacing 98 variables.
- Community extractions give surfaces #08090a, #0f1011, #191a1b, accent #5e6ad2 / #7170ff, Inter Variable with cv01 and ss03, 72px at -1.584px and weight 510, and transitions near 100ms.
- First-hand check: live home page 44px, -0.44px, weight 590 (2026-12-16). Dim text tier #62666d computes to about 3.45:1 on #08090a.
- The report's 15-product table row: Dark-first / Dual mode, accents #5e6ad2 and #e4f222 (promo), Inter Variable with cv01 and ss03 plus a mono; scope claimed: full product and marketing.
- Figures here are the report's own and may be superseded by first-hand entries in references/entries/.

## Apply
- Adopt: fewer, quieter chrome elements; 3-input theme generation; shared action layer.
- Avoid: copying -3.0px at 80px tracking; dark-default in daylight or long-reading products.
- Test any copied color pair against WCAG before use.

## Limits
- Marketing page and community tools, not in-app measurement (gap G4, G15).
- Report evidence scope says full product; the text does not support that.

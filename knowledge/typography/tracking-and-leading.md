---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "editorial"
 ],
 "patterns": [
  "typography-system"
 ],
 "id": "type-tracking-and-leading",
 "title": "Tracking and leading",
 "kind": "typography",
 "horizon": "recommendation",
 "summary": "Tight negative tracking only on large display text, neutral on body, slightly open on tiny caps. The report contradicts itself on how tight.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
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
  }
 ]
}
---
## Claim
Letter-spacing should shrink with size going up and open up for small uppercase labels.

## Evidence
- Report section 10: -0.02em to -0.03em only for display of 32px or more; neutral body tracking; body line height 1.45-1.6 (section 7 says 1.4-1.6; display floor 1.15). Eyebrows at 12px with +0.4px (about +0.033em).
- Open Design extraction (via report) gives Linear -1.584px at 72px (about -0.022em); section 7 also cites down to -3.0px at 80px (-0.0375em), which section 8 says to avoid.
- The live Linear home page measured 44px, -0.44px (-0.01em), weight 590 on 2026-12-16.

## Apply
- Start at -0.01em to -0.02em for display of 32px or more and tune by eye; the report's -0.02 to -0.03em is an upper bound.
- Body at 0 tracking with line height 1.5.
- Open 12px uppercase eyebrows by about +0.03em.
- Never tighten body or UI text.

## Limits
- Reported values come from community extractions of unknown date.
- Optical size and font design change what feels tight; test per typeface.

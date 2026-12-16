---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "app-shell",
  "form"
 ],
 "id": "a11y-target-size",
 "title": "Target size: 2.5.8",
 "kind": "accessibility",
 "horizon": "observed",
 "summary": "Pointer targets must be at least 24x24 CSS px (AA), with exceptions for spacing, inline text, equivalents, user-agent controls and essential cases. The report gives no number.",
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  {
   "label": "WCAG 2.2 - 2.5.8 Target Size (Minimum)",
   "url": "https://www.w3.org/TR/WCAG22/#target-size-minimum",
   "tier": "primary"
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
Interactive targets need a minimum 24x24 CSS px area or sufficient spacing around them.

## Evidence
- 2.5.8 Target Size (Minimum), AA: targets are at least 24 by 24 CSS px, unless: spacing (a 24px circle centered on the target does not overlap another target), equivalent control elsewhere, inline within text, user-agent controlled, or essential.
- The report only says touch targets should stay spacious and unoccluded; its NN/g source warns about shrunken tap targets in iOS 26.

## Apply
- Make every icon button at least 24x24 CSS px; prefer larger for touch.
- If smaller, add spacing so the 24px circle test passes.
- Enlarge hit areas with padding, not visual size, but keep them from overlapping neighbors.
- Check floating bars do not sit over targets.

## Limits
- 2.5.5 Enhanced (AAA) asks for 44x44; the report does not choose a number.
- Mobile platform guidelines may set larger sizes; this file does not cover them.

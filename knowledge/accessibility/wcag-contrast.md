---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "color-system",
  "theming"
 ],
 "id": "a11y-wcag-contrast",
 "title": "WCAG contrast: 1.4.3 and 1.4.11",
 "kind": "accessibility",
 "horizon": "observed",
 "summary": "Text needs 4.5:1, or 3:1 for large text (24px, or 18.66px bold); UI components and graphics need 3:1. Perceptual color spaces do not replace testing.",
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  {
   "label": "WCAG 2.2 - 1.4.3 Contrast (Minimum)",
   "url": "https://www.w3.org/TR/WCAG22/#contrast-minimum",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 - 1.4.11 Non-text Contrast",
   "url": "https://www.w3.org/TR/WCAG22/#non-text-contrast",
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
WCAG 2.2 sets minimum contrast ratios that every theme must meet; compute them, do not eyeball them.

## Evidence
- 1.4.3 Contrast (Minimum), AA: 4.5:1 for text; 3:1 for large text (at least 24 CSS px, or 18.66px if bold). Exceptions: inactive components, pure decoration, logotypes.
- 1.4.11 Non-text Contrast, AA: 3:1 for visual information required to identify UI components and states, and for graphical objects needed to understand content.
- The report notes OKLCH/LCH do not guarantee compliance and that high-contrast modes are derived in LCH. Its dim tier #62666d on #08090a computes to about 3.45:1.

## Apply
- Test every text/background pair per theme: normal text 4.5:1, large 3:1 (24px, 18.66px bold).
- Test input borders, icon-only buttons, focus indicators and chart marks at 3:1.
- Re-test hover, selected and disabled-but-readable states.
- Automate with axe in CI and spot-check manually; automation misses text over images and gradients.

## Limits
- Disabled controls are exempt from 1.4.3, but low contrast still harms readability (see accessibility-disabled-controls).
- WCAG 3 (APCA-style) is not normative; use 2.2 ratios for conformance.

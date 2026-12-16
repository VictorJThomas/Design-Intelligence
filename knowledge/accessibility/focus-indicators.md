---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "app-shell",
  "form"
 ],
 "id": "a11y-focus-indicators",
 "title": "Focus indicators: 2.4.7, 2.4.11, 2.4.13",
 "kind": "accessibility",
 "horizon": "observed",
 "summary": "Focus must be visible (2.4.7, AA) and not entirely hidden by sticky content (2.4.11, AA). 2.4.13 Focus Appearance is AAA, not required for AA.",
 "stance": "adopt",
 "confidence": "high",
 "sources": [
  {
   "label": "WCAG 2.2 - 2.4.7 Focus Visible",
   "url": "https://www.w3.org/TR/WCAG22/#focus-visible",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 - 2.4.11 Focus Not Obscured (Minimum)",
   "url": "https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 - 2.4.13 Focus Appearance",
   "url": "https://www.w3.org/TR/WCAG22/#focus-appearance",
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
Every keyboard-focusable element needs a visible, unobscured indicator; a two-tone ring is a robust way to achieve it.

## Evidence
- 2.4.7 Focus Visible (AA): keyboard focus indicator is visible.
- 2.4.11 Focus Not Obscured (Minimum) (AA): a focused component is not entirely hidden by author-created content such as sticky headers or cookie bars.
- 2.4.13 Focus Appearance (AAA): indicator area at least a 2 CSS px thick perimeter and 3:1 contrast between focused and unfocused states.
- A community DESIGN.md reports Vercel's double ring (2px gap, 4px ring). It is not an official spec.

## Apply
- Show a focus ring on every interactive control with :focus-visible.
- Use a two-tone ring (inner gap in background color, outer ring in accent) so it contrasts on any surface; check 3:1 against adjacent colors.
- Make ring thickness at least 2px to align with 2.4.13 as a goal.
- Test with sticky headers, drawers and floating bars so focused items are not covered (2.4.11); use scroll-padding.

## Limits
- Double-ring numbers are one extraction.
- AAA criteria are goals, not conformance requirements at AA.

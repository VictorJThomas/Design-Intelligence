---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "theming"
 ],
 "id": "a11y-reduced-motion",
 "title": "Reduced motion",
 "kind": "accessibility",
 "horizon": "observed",
 "summary": "Honor prefers-reduced-motion and give users control of non-essential motion. WCAG 2.3.3 (AAA) and 2.2.2 (AA) apply; the report caps UI transitions at 100-150ms.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "WCAG 2.2 - 2.3.3 Animation from Interactions",
   "url": "https://www.w3.org/TR/WCAG22/#animation-from-interactions",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 - 2.2.2 Pause, Stop, Hide",
   "url": "https://www.w3.org/TR/WCAG22/#pause-stop-hide",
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
Non-essential motion must be removable; essential feedback may stay but should be simple.

## Evidence
- 2.3.3 Animation from Interactions (AAA): motion animation triggered by an interaction can be disabled unless essential.
- 2.2.2 Pause, Stop, Hide (AA): moving, blinking or scrolling content that starts automatically, lasts over 5 seconds and sits beside other content must be pausable, stoppable or hideable.
- The report recommends 100-150ms ease-out transitions, cites Linear at around 100ms (cubic-bezier 0.25, 0.46, 0.45, 0.94, community extraction) and Vercel around 150ms hovers, and calls for strict prefers-reduced-motion bypasses.

## Apply
- Wrap non-essential animation in @media (prefers-reduced-motion: no-preference) or disable under reduce.
- Replace large movement with a fade or an instant change under reduce.
- Do not auto-play loops longer than 5 seconds without a pause control (2.2.2).
- Keep micro-transitions at or under 150ms (report guidance).

## Limits
- The 150ms cap is the report's aesthetic guidance, not a WCAG rule.
- 2.3.3 is AAA; many teams treat it as a goal.

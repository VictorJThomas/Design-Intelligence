---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "app-shell",
  "form"
 ],
 "id": "principle-states-are-contracts",
 "title": "Treat every interaction state and shortcut as a binding contract",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "A component is not done until it defines default, hover, active, focus-visible, selected, disabled with explanation, loading and error. Shortcuts and keyboard paths are part of the contract.",
 "stance": "adopt",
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
   "label": "WCAG 2.2 - 2.4.7 Focus Visible",
   "url": "https://www.w3.org/TR/WCAG22/#focus-visible",
   "tier": "primary"
  }
 ]
}
---
## Claim
Interaction states and keyboard behavior are specified and enforced the same way as tokens.

## Evidence
- The report's blueprint lists eight states and its maturity rubric scores state and edge-case completeness. The supporting source is one Medium essay on Linear.
- WCAG 2.4.7 Focus Visible (AA) makes the focus state a conformance item.

## Apply
- Require all eight states per interactive component or a written reason that one does not apply.
- Test keyboard-only: every action reachable, focus order logical, focus ring visible on every surface.
- Add a lint or contract check that fails when a component omits a state.
- A disabled control must explain why (see accessibility-disabled-controls).

## Limits
- The eight-state list is the report's synthesis, not a standard.
- Small static pages do not need loading and error states.

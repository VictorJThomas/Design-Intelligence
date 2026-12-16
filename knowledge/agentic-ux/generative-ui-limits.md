---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "agentic-generative-ui-limits",
 "title": "Limits of generative UI",
 "kind": "agentic-ux",
 "horizon": "forecast",
 "summary": "NN/g expects obstacles to broad real-time generative UI through 2027: hallucination, cost and latency, privacy, and loss of spatial familiarity. Keep core layouts stable.",
 "stance": "avoid",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "NN/g - Generative UI and Outcome-Oriented Design",
   "url": "https://www.nngroup.com/articles/generative-ui/",
   "tier": "primary"
  }
 ]
}
---
## Claim
Do not let AI redraw primary interface structure on each use.

## Evidence
- NN/g's analysis names four obstacles: model errors and bias flowing into UI logic, compute and latency limits, privacy exposure from deep personalization context, and erosion of spatial familiarity and muscle memory when layouts mutate on every visit.
- The report concludes that UX designers become architects of parameters and constraints: what must show, should show and never show.

## Apply
- Fix navigation, primary actions and layout; generate only bounded content inside them.
- Write a must-show, should-show, never-show list for any generated region.
- Test: can a returning user find the same control in the same place after a week?
- Log generation inputs for debugging and audit.

## Limits
- An analysis, not a user study (gap G12). The verdict targets real-time per-prompt UIs, not suggestions or summaries.
- This is a 2027 forecast; capabilities and cost may change.

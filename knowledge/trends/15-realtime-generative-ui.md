---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant"
 ],
 "id": "trend-realtime-generative-ui",
 "title": "Real-time generative UI as default",
 "kind": "trend",
 "horizon": "forecast",
 "summary": "Forecast: AI composes bespoke screens per prompt. NN/g expects obstacles through 2027; avoid broad rollout.",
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
Interfaces that regenerate per request erode spatial memory and add hallucination, latency and privacy risk.

## Evidence
- NN/g's analysis lists four obstacles: hallucination and bias flowing into UI logic, compute and latency, privacy from deep personalization, and loss of spatial familiarity and muscle memory.
- Report matrix row 15 (section 9): horizon 2027+ Forecast; maturity Experimental / Emerging; 2027 relevance Low-Medium (2027); difficulty Very High; recommendation Avoid broad rollout. This library classifies it as forecast with stance avoid and confidence medium after re-grading the sources.

## Apply
- Keep primary layouts stable; confine generated content to bounded regions.
- Define what must always show, should show, and never show.
- Test whether returning users can find controls after two sessions.

## Limits
- An expert analysis, not a user study (gap G12).
- Bounded generative components (summaries, suggestions) are outside this verdict.

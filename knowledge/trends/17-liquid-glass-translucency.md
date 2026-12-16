---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "theming"
 ],
 "id": "trend-liquid-glass-translucency",
 "title": "Full-UI Liquid Glass translucency and restless motion",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Heavy translucency and self-animating controls hurt legibility. NN/g documented problems in iOS 26; avoid except high-opacity scrims.",
 "stance": "avoid",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "NN/g - Liquid Glass Is Cracked, and Usability Suffers in iOS 26",
   "url": "https://www.nngroup.com/articles/liquid-glass/",
   "tier": "primary"
  }
 ]
}
---
## Claim
Do not put translucent chrome over content or over dense text or inputs.

## Evidence
- NN/g (Oct 2025) documents floating bars colliding with page controls in Safari, subject lines over scrolling text in Mail, wallpapers camouflaging messages and inputs, and self-animating tab bars. The report adds opt-out flag use and High Contrast workarounds, citing mirrors of the same article.
- Report matrix row 17 (section 9): horizon 2025-2026; maturity Short-lived fad / Anti-pattern; 2027 relevance Avoid; difficulty High (QA/Perf); recommendation Avoid. This library classifies it as observed with stance avoid and confidence medium after re-grading the sources.

## Apply
- Restrict backdrop-filter to navigation headers or overlays at 0.8 or higher opacity.
- No translucency behind text or inputs.
- Keep motion triggered by user input only.

## Limits
- One expert review of one OS release, repeated across mirrors.
- Does not prove all translucency fails.

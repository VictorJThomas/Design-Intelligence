---json
{
 "updated": "2026-12-16",
 "directions": [
  "expressive"
 ],
 "patterns": [
  "elevation-system"
 ],
 "id": "trend-css-corner-shape",
 "title": "CSS corner-shape (squircles, bevels, scoops)",
 "kind": "trend",
 "horizon": "emerging",
 "summary": "A new CSS property for non-circular corners. Emerging; adopt as progressive enhancement only. Support status was not verified.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Smashing Magazine - UI category index",
   "url": "https://www.smashingmagazine.com/category/ui/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Corner-shape lets you build squircles and bevels without SVG masks, where the browser supports it.

## Evidence
- The report credits a March 2026 Smashing Magazine piece by Brecht De Ruyte, cited to the UI category index page only.
- Report matrix row 14 (section 9): horizon 2026-2027; maturity Experimental / Emerging; 2027 relevance Medium; difficulty Low; recommendation Adopt progressively. This library classifies it as emerging with stance adopt-selectively and confidence low after re-grading the sources.

## Apply
- Wrap in @supports and keep border-radius as the baseline.
- Never let a corner shape reduce hit area or hide content.
- Check support tables before shipping.

## Limits
- No browser-support data in the report (gap G8).
- Visual preference, not a usability gain.

---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "form"
 ],
 "id": "trend-custom-cursors-disabled-buttons",
 "title": "Custom dynamic cursors and opaque disabled buttons",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Two unrelated anti-patterns bundled in one matrix row: motion-heavy custom cursors and disabled controls with no explanation. Sourced differently.",
 "stance": "avoid",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "NN/g - Why Disabled Buttons Hurt UX (video)",
   "url": "https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/",
   "tier": "primary"
  },
  {
   "label": "TNC Flow - Webflow template trends 2026",
   "url": "https://tncflow.com/webflow-template-trends-2026-10-essential-designs-that-rank-and-convert/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Custom cursors fail on touch and obscure affordances; disabled buttons that do not say why block users.

## Evidence
- NN/g's video addresses disabled buttons. The cursor claim comes from an agency template blog (TNC Flow). The two are separate evidence.
- Report matrix row 19 (section 9): horizon 2025-2026; maturity Short-lived fad / Anti-pattern; 2027 relevance Avoid; difficulty Low; recommendation Avoid. This library classifies it as observed with stance avoid and confidence low after re-grading the sources.

## Apply
- Replace silent disabled submit with inline validation and a visible reason.
- Never replace the pointer's affordance with decorative cursors in product UI.
- See accessibility-disabled-controls for the WCAG angle.

## Limits
- Two claims, different strengths: disabled buttons are medium, cursors low; the row is graded at the lower.

---json
{
 "updated": "2026-12-16",
 "directions": [
  "fintech",
  "quiet"
 ],
 "patterns": [
  "form",
  "multi-step-form"
 ],
 "id": "ux-forms-and-validation",
 "title": "Forms and validation",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "Single-column forms, conditional reveal, inline validation, no silent disabled submit, and draft persistence. Checkout field count targets come from Baymard.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Baymard - Cart Abandonment Rate: 50 Statistics (2026)",
   "url": "https://baymard.com/blog/cart-abandonment-rate",
   "tier": "primary"
  },
  {
   "label": "NN/g - Why Disabled Buttons Hurt UX (video)",
   "url": "https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/",
   "tier": "primary"
  },
  {
   "label": "SmashingConf - Designing for Complex UIs (workshop page)",
   "url": "https://smashingconf.com/freiburg-2026/workshops/vitaly-friedman-complex-uis/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
A form succeeds when users always know what is wrong and what to do next, and lose nothing when interrupted.

## Evidence
- Baymard targets 12-14 elements in checkout; leading US sites average 23.48 elements and 14.88 fields.
- NN/g's video argues against disabled submit buttons that leave users guessing.
- The SmashingConf workshop page recommends single-column layout and conditional reveal for branching workflows. Draft persistence is credited to Raycast.

## Apply
- Keep forms single-column; reveal conditional fields only when triggered.
- Validate inline on blur with a message that names the fix; do not disable submit silently.
- Persist drafts across dismissal and reload.
- On submit error, move focus to the first invalid field and announce a summary (WCAG 3.3.1, 3.3.3).

## Limits
- Baymard numbers are for checkout; do not apply 12-14 to every form.
- Disabled-submit guidance rests on a short video summary.

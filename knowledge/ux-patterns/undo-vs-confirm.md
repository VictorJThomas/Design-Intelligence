---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "notifications",
  "review-approval"
 ],
 "id": "ux-undo-vs-confirm",
 "title": "Undo versus confirm",
 "kind": "ux-pattern",
 "horizon": "recommendation",
 "summary": "Run reversible actions immediately with Undo; reserve confirmation dialogs for irreversible deletion and AI writes. No measured thresholds in the report.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "SmashingConf - Designing for Complex UIs (workshop page)",
   "url": "https://smashingconf.com/freiburg-2026/workshops/vitaly-friedman-complex-uis/",
   "tier": "secondary"
  },
  {
   "label": "UX Collective - UX trends for 2027: beyond interface design",
   "url": "https://uxdesign.cc/ux-trends-2027-beyond-interface-design-23e55b1daf07",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Confirmation modals tax every action; Undo taxes only mistakes.

## Evidence
- The report states the rule in its UX direction and principle 7, citing a workshop page and a UX Collective article. No error-rate or satisfaction data are reported.

## Apply
- Decide per action: reversible means do and offer Undo; irreversible or AI-written means confirm.
- A confirmation must state the effect (what, how many, can it be recovered).
- Undo toasts are announced as status messages (WCAG 4.1.3); provide a persistent route (history) for actions the user cannot undo in time.
- Verify the backend can truly restore state before offering Undo.

## Limits
- Gap G9: no durations, no studies.
- Batch and destructive operations on shared data may need confirmation even if technically reversible.

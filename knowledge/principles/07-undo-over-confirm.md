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
 "id": "principle-undo-over-confirm",
 "title": "Prefer instant reversible action with Undo over confirmation modals",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Execute reversible actions at once and offer Undo. Keep explicit confirmation for irreversible deletion and for AI writes.",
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
Confirmation dialogs interrupt every user to protect against the rare mistake; Undo protects against the mistake without the interruption.

## Evidence
- The report states this twice (UX direction and principle 7) citing a workshop page and a UX Collective piece. Neither supplies measured error or satisfaction data in the report.

## Apply
- Classify each action as reversible or irreversible; reversible runs immediately with Undo.
- Irreversible and AI-initiated writes require confirmation showing exactly what will change.
- Announce the Undo toast to assistive tech as a status message (WCAG 4.1.3) and keep it reachable by keyboard.
- Pick and document an Undo window; the report gives none.

## Limits
- No numbers, no study. Undo only works if the backend can truly reverse the action.
- Auto-dismissing toasts can be missed; consider persistent history.

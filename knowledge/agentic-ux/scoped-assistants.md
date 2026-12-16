---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "agentic-scoped-assistants",
 "title": "Scoped assistants",
 "kind": "agentic-ux",
 "horizon": "observed",
 "summary": "Embedded assistants that summarize, triage and draft inside existing tools, with visible scope and structured controls, instead of standalone chat windows.",
 "stance": "adopt-selectively",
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
  },
  {
   "label": "NN/g - State of UX 2026",
   "url": "https://www.nngroup.com/articles/state-of-ux-2026/",
   "tier": "primary"
  }
 ]
}
---
## Claim
AI works best as a layer inside the workflow with a declared scope, not as a blank chat box.

## Evidence
- The report says standalone chat is receding as AI moves into native workflows at Attio, Hex, Cursor and Linear (ambient summaries, triage, pre-filled fields). It names no source specific to those products for that claim.
- Vitaly Friedman's workshop page (via report) lists domain presets, inline suggestions, visible scoping filters and confidence or temperature controls.

## Apply
- Show scope (data sources, objects, read or write) next to the input.
- Offer presets for repeat tasks before free text.
- Pre-populate structured fields; let users edit before saving.
- Respect workspace permissions; refuse out-of-scope requests visibly.

## Limits
- Observed instances are asserted, not documented here (gap G14 relates).
- Trust and productivity effects are not measured in the report.

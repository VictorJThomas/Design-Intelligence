---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "agentic-provenance",
 "title": "Provenance for AI output",
 "kind": "agentic-ux",
 "horizon": "recommendation",
 "summary": "Show which records were queried, which metric definitions applied and what was missing. The rule is a recommendation resting on a forecast opinion piece.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "UX Collective - UX trends for 2027: beyond interface design",
   "url": "https://uxdesign.cc/ux-trends-2027-beyond-interface-design-23e55b1daf07",
   "tier": "secondary"
  },
  {
   "label": "925 Studios - SaaS Dashboard Design Examples 2026",
   "url": "https://www.925studios.co/blog/saas-dashboard-design-examples-2026",
   "tier": "secondary"
  }
 ]
}
---
## Claim
An answer without its sources cannot be audited, so it cannot be trusted with decisions.

## Evidence
- UX Collective (the report's source for the agentic enterprise forecast) says interfaces must expose queried records, metric definitions applied and whether values are missing, plus enforce permission scopes and reversible logs.
- The report's checklist requires AI outputs to cite source records and metric definitions.

## Apply
- Attach a source list to every answer (record ids, links, time range).
- State the metric definition used for any number.
- State what was missing or excluded and why.
- If no source exists, label the output as unsourced.

## Limits
- The argument is a forecast from a single piece (gap G13); no shipped system is verified.
- Showing provenance does not make an answer correct, only checkable.

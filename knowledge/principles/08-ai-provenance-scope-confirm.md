---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "fintech"
 ],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "principle-ai-provenance-scope-confirm",
 "title": "Make AI prove provenance, scope permissions, and ask before writing",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "AI in the product must cite the records it used, act only within granted scope, and show a confirmation preview before changing data.",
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
   "label": "Raycast Store - Attio extension",
   "url": "https://www.raycast.com/xmok/attio",
   "tier": "secondary"
  }
 ]
}
---
## Claim
An AI feature is trustworthy when a user can see what it read, what it may do, and what it is about to change.

## Evidence
- UX Collective (forecast piece) argues agentic enterprise UIs must show queried records, metric definitions and missing values, enforce permissions and keep reversible logs.
- The Raycast Attio extension page is cited as an instance of write confirmation before creating a CRM deal.

## Apply
- Every AI answer lists its source records or says it has none.
- Show scope in the UI (workspace, object types, read versus write).
- Gate every write behind a preview of the diff; no preview, no write.
- Keep an action log users can reverse from.

## Limits
- The core argument is a forecast from one opinion piece; the shipped instance is one extension page.
- Confirmation fatigue is unaddressed; see agentic-ux-write-confirmation.

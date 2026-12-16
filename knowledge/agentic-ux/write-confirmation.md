---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "agentic-write-confirmation",
 "title": "Write confirmation",
 "kind": "agentic-ux",
 "horizon": "recommendation",
 "summary": "Before an AI agent changes data, show a preview and require explicit approval. Raycast's Attio extension is the report's example.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Raycast Store - Attio extension",
   "url": "https://www.raycast.com/xmok/attio",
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
No AI-initiated state change should happen without a preview the user approved.

## Evidence
- The report says agents such as the Raycast Attio extension (create deal, search, with case-insensitive pipeline matching) require explicit confirmation before writing, and that Attio's AI commands do the same. Source is the extension's store page.
- The report keeps confirmation for AI writes while preferring Undo for ordinary reversible actions.

## Apply
- Show target object, fields and values to be written before acting.
- Require a deliberate affirmative action; no default-on confirm.
- After the write, show a log entry with a reversal path.
- Batch writes get an item count and a sample.

## Limits
- Confirmation fatigue is not discussed; tune by risk.
- One extension page is thin evidence for a general rule.

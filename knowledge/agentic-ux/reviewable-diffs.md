---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "ai-assistant",
  "review-approval"
 ],
 "id": "agentic-reviewable-diffs",
 "title": "Reviewable diffs for AI edits",
 "kind": "agentic-ux",
 "horizon": "observed",
 "summary": "Anchor AI output around inspectable diffs so users accept or reject specific changes. The Cursor example in the report has no Cursor source.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "925 Studios - SaaS Dashboard Design Examples 2026",
   "url": "https://www.925studios.co/blog/saas-dashboard-design-examples-2026",
   "tier": "secondary"
  },
  {
   "label": "Linear - A calmer interface for a product in motion",
   "url": "https://linear.app/now/behind-the-latest-design-refresh",
   "tier": "primary"
  }
 ]
}
---
## Claim
When AI changes content, show exactly what changed and let users accept parts.

## Evidence
- The report says Cursor anchors AI output around inspectable diffs rather than silent replacement and that the idea transfers to writing, analytics and CRM tools. It cites a SaaS dashboard blog and a Linear post, neither about Cursor.

## Apply
- Render before and after side by side or inline with additions and removals marked.
- Allow per-hunk accept and reject.
- Keep Undo after acceptance.
- Do not apply unreviewed edits on shared or irreversible data.

## Limits
- Gap G14: no Cursor documentation was read.
- Diffs suit text and structured data; they are awkward for visual or generated media.

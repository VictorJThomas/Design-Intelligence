---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "command-palette",
  "app-shell"
 ],
 "id": "principle-noun-and-action-grammar",
 "title": "Design the noun-and-action grammar before components",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Define the product's nouns and verbs first, so buttons, menus, shortcuts, palette and AI tools call one action layer with identical rules.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Shrey Sampat - Linear and the Architecture of Feels Right",
   "url": "https://medium.com/@shreysampat/linear-and-the-architecture-of-feels-right-cbfff9922e6c",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Every user-visible action should exist once as a named verb on a noun, and every surface should invoke that single definition.

## Evidence
- The report describes Linear routing buttons, context menus, shortcuts, Cmd+K and AI agent tools through one semantic action layer, with uniform permissions, undo and loading states. The source is one Medium essay (Shrey Sampat), not Linear.

## Apply
- Before drawing screens, list nouns (issue, project) and verbs (assign, archive) in a table; each verb gets one id.
- Parity test: for each verb, check it is reachable from at least two surfaces and that permission, undo and loading behave identically.
- AI tools must call the same verb ids as the UI, never a parallel code path.
- Scoring rubric from the report: 1 to 4 on whether menus, Cmd+K and AI share one noun/action model.

## Limits
- Evidence is one secondary essay; Linear has not published this architecture in the cited material.
- Small products may not need a palette; the principle still applies to buttons versus menus.

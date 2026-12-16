---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "command-palette",
  "search"
 ],
 "id": "ux-command-palette",
 "title": "Command palette (Cmd/Ctrl+K)",
 "kind": "ux-pattern",
 "horizon": "observed",
 "summary": "A keyboard-invoked palette that runs the same actions as menus and buttons. Treat the 'baseline expectation' claim as unverified.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  },
  {
   "label": "Shrey Sampat - Linear and the Architecture of Feels Right",
   "url": "https://medium.com/@shreysampat/linear-and-the-architecture-of-feels-right-cbfff9922e6c",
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
A palette works when it is a front door to the product's action layer, not a separate feature set.

## Evidence
- The Kitbase says a context-aware palette moved from power-user bonus to B2B baseline.
- The Linear essay describes buttons, context menus, shortcuts, palette and AI tools sharing one action layer.
- Raycast preserves half-filled drafts when overlays are dismissed (via the Raycast Attio extension page).

## Apply
- Palette actions call the same handlers as buttons; permissions, undo and loading match.
- Show only actions valid in the current context; show the shortcut next to each.
- Keep focus trapped inside, return focus to the invoker on close.
- Preserve partly filled forms when the overlay closes by accident.

## Limits
- Source for 'baseline' is one blog (gap G11).
- Consumer or low-frequency products may not repay the cost.
- Do not make it the only way to reach an action.

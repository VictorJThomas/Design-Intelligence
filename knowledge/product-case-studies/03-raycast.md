---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "command-palette",
  "elevation-system",
  "theming"
 ],
 "id": "case-raycast",
 "title": "Case study: Raycast",
 "kind": "case-study",
 "horizon": "observed",
 "summary": "Tactile dark elevation and keyboard-first ergonomics, described mainly by community token extractions and a store page.",
 "stance": "n/a",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "getdesign.md - Raycast DESIGN.md",
   "url": "https://getdesign.md/raycast/design-md",
   "tier": "secondary"
  },
  {
   "label": "Open Design - Raycast design system extraction",
   "url": "https://open-design.ai/plugins/design-system-raycast/",
   "tier": "secondary"
  },
  {
   "label": "DesignMD - Raycast design system",
   "url": "https://designmd.me/discover/raycast",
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
Raycast uses a luminance ladder and inset highlights rather than shadows, and keeps drafts when overlays close.

## Evidence
- Community specs list surfaces #07080a to #121212 in four steps, hairlines #242728, inset highlights at rgba 0.05-0.19, Inter with ss03, GeistMono, accent #FF6363.
- The Attio extension page is cited for draft preservation and write confirmation.
- The report's 15-product table row: Dark (#07080a), accent #FF6363, Inter (ss03) with GeistMono; scope claimed: full product and marketing.
- Figures here are the report's own and may be superseded by first-hand entries in references/entries/.

## Apply
- Adopt: inset dark elevation and persistent overlay drafts.
- Avoid: forcing shortcut-centric interfaces on casual web audiences.

## Limits
- All specs are third-party; no official Raycast design documentation is cited.
- Desktop launcher context may not carry to web apps.

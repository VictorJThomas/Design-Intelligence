---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet",
  "editorial"
 ],
 "patterns": [
  "typography-system"
 ],
 "id": "type-scale-and-roles",
 "title": "Type scale and roles",
 "kind": "typography",
 "horizon": "recommendation",
 "summary": "A UI scale of 12, 13, 14, 16, 20/24 and 36-64px with named roles. Mirrors Geist and Raycast per the report; one attribution is mis-cited.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Vercel Geist - Typography",
   "url": "https://vercel.com/geist/typography",
   "tier": "primary"
  },
  {
   "label": "getdesign.md - Raycast DESIGN.md",
   "url": "https://getdesign.md/raycast/design-md",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Use a small named scale where 14px is default UI and 12px is the floor.

## Evidence
- The report blueprint: 12px caption/eyebrow, 13px dense meta, 14px default UI and controls, 16px readable modal or article body, 20/24px section headers, 36-64px display.
- It says this mirrors Vercel Geist (Label 12-20, Copy 13-24) and Raycast, but cites a Raycast getdesign.md page, not the Geist typography page.

## Apply
- Define roles (caption, meta, ui, body, heading, display) as tokens, not raw sizes.
- Default controls 14px; reading text 16px.
- Do not go below 12px for any text users need.
- Check text zoom to 200% and text spacing overrides (WCAG 1.4.4, 1.4.12) do not break layout.

## Limits
- The scale is a synthesis; verify Geist values at the Geist typography page before claiming parity.
- Dense data UIs may legitimately use 13px.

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
 "id": "type-font-pairing",
 "title": "Font pairing",
 "kind": "typography",
 "horizon": "observed",
 "summary": "One neo-grotesque or geometric sans plus a matched mono; add a serif for marketing or editorial headings. Counts come from one audit tool.",
 "stance": "adopt-selectively",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "designlang.app - Design systems from 31 websites",
   "url": "https://designlang.app/design-systems",
   "tier": "secondary"
  },
  {
   "label": "Vercel - Geist Font",
   "url": "https://vercel.com/font",
   "tier": "primary"
  },
  {
   "label": "Open Design - Raycast design system extraction",
   "url": "https://open-design.ai/plugins/design-system-raycast/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
A sans and a mono cover most product UI; a serif adds warmth on brand surfaces.

## Evidence
- designlang's 31-site audit: 21 sites use a monospace for technical labels, code or aligned metrics. Anthropic, Notion, Resend and Railway pair sans with serif.
- Vercel offers Geist Sans, Mono, Serif and Pixel. Raycast pairs Inter (ss03) with GeistMono (community extraction).

## Apply
- Pick one sans for UI and one mono for code, timestamps and logs.
- Use a serif only for marketing headlines or editorial titles; keep logs, payloads and docs in sans or mono.
- Check licenses: Anthropic Sans, sohne-var, Marlin, figmaSans and Airbnb Cereal VF are named in the report and must not be assumed free to use.

## Limits
- Counts describe marketing pages in one tool's sample.
- Brand fit overrides generic pairing advice.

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
 "id": "type-tabular-numerals",
 "title": "Tabular numerals",
 "kind": "typography",
 "horizon": "observed",
 "summary": "Use tabular figures wherever numbers update or align, so columns and counters do not jitter. Vercel Geist documents tabular numerals on dynamic figures.",
 "stance": "adopt",
 "confidence": "medium",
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
   "label": "The Kitbase - SaaS Dashboard UI Design Trends 2026",
   "url": "https://thekitbase.app/blog/saas-dashboard-design-trends-2026",
   "tier": "secondary"
  }
 ]
}
---
## Claim
Fixed-width digits keep updating and column-aligned numbers stable.

## Evidence
- The report notes Vercel relies on tabular-nums for dynamic figures and the Kitbase credits tabular-nums with preventing jittering KPI counters. Linear applies it per the extraction in the report.

## Apply
- Set font-variant-numeric: tabular-nums on KPIs, tables, timers, prices and counters.
- Right-align numeric table columns.
- Confirm the chosen font actually ships a tabular feature; test with 0-9 repeating.
- Do not apply to running prose.
- Test by updating a counter from 111 to 888 and confirm neighbouring text does not move.

## Limits
- Source specifics for each product are secondary extractions; the principle itself is general typography.
- Some fonts have tabular figures with different widths from proportional ones; check line lengths.

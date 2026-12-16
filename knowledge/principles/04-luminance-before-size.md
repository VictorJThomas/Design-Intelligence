---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "typography-system",
  "color-system"
 ],
 "id": "principle-luminance-before-size",
 "title": "Use luminance steps for hierarchy before multiplying font sizes",
 "kind": "principle",
 "horizon": "recommendation",
 "summary": "Create hierarchy by stepping text and surface lightness at a single size first. Add sizes only when luminance cannot carry the distinction.",
 "stance": "adopt",
 "confidence": "low",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Front End Design Basics - Linear: redesigning a dense dark UI",
   "url": "https://frontenddesignbasics.vercel.app/docs/cases/linear-redesign",
   "tier": "secondary"
  },
  {
   "label": "Open Design - Linear design system extraction",
   "url": "https://open-design.ai/plugins/design-system-linear-app/",
   "tier": "secondary"
  }
 ]
}
---
## Claim
At one text size, three foreground luminance tiers (primary, secondary, muted) separate hierarchy without adding sizes.

## Evidence
- The report cites a Linear case write-up giving three tiers: #f7f8f8, #d0d6e0, #62666d. Community extraction.
- Computed here: on #08090a they give about 18.7:1, 13.6:1 and 3.45:1. The third tier fails the 4.5:1 body-text threshold.

## Apply
- Define exactly three text tokens per theme (primary, secondary, muted) and test each against its real backgrounds.
- Primary and secondary must meet 4.5:1 for normal text. Muted may be used only for non-essential text at large size (24px, or 18.66px bold) where 3:1 applies, or for decorative text exempt under 1.4.3.
- Cap distinct font sizes per screen at what the scale allows (see typography-scale-and-roles); do not add a size to fix a luminance problem.

## Limits
- Hex values are third-party extractions, possibly stale (see source record errata).
- Large text at 3:1 is the WCAG allowance; it is not a license to mute metadata users need.

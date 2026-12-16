---json
{
 "updated": "2026-12-16",
 "directions": [
  "quiet"
 ],
 "patterns": [
  "color-system",
  "theming"
 ],
 "id": "trend-oklch-perceptual-color",
 "title": "OKLCH/LCH perceptual theme generation",
 "kind": "trend",
 "horizon": "observed",
 "summary": "Generate neutral and brand ramps in a perceptually uniform space and derive themes from few inputs. Linear did this with LCH, not OKLCH.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Linear - How we redesigned the Linear UI (part II)",
   "url": "https://linear.app/now/how-we-redesigned-the-linear-ui",
   "tier": "primary"
  },
  {
   "label": "Front End Design Basics - Linear: redesigning a dense dark UI",
   "url": "https://frontenddesignbasics.vercel.app/docs/cases/linear-redesign",
   "tier": "secondary"
  },
  {
   "label": "Atmos - How to Build a Color System for UI Design",
   "url": "https://atmos.style/blog/how-to-build-a-color-system-for-ui-design",
   "tier": "secondary"
  },
  {
   "label": "Vercel Geist - Colors",
   "url": "https://vercel.com/geist/colors",
   "tier": "primary"
  }
 ]
}
---
## Claim
Perceptual spaces give even lightness steps across hues, which HSL does not.

## Evidence
- Linear's own post covers its 2024 theme rework; a secondary write-up says it collapsed 98 theme variables into three LCH inputs: base color, accent color, contrast level.
- Vercel Geist docs describe 10 P3-capable scales separating opaque grays from translucent gray-alpha.
- Report matrix row 5 (section 9): horizon 2026 Observed; maturity Gaining momentum; 2027 relevance Very High; difficulty Medium; recommendation Adopt. This library classifies it as observed with stance adopt and confidence medium after re-grading the sources.

## Apply
- Define neutral and brand ramps in OKLCH with eased midtone steps.
- Generate light, dark and high-contrast themes from a few inputs, then test contrast on every pair.
- Provide sRGB fallbacks for wide-gamut colors.

## Limits
- Perceptual uniformity does not guarantee WCAG compliance; the report itself says contrast checks stay mandatory.
- The '98 to 3' figure is from a secondary write-up.

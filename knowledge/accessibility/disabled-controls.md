---json
{
 "updated": "2026-12-16",
 "directions": [],
 "patterns": [
  "form"
 ],
 "id": "a11y-disabled-controls",
 "title": "Disabled controls",
 "kind": "accessibility",
 "horizon": "recommendation",
 "summary": "Silent disabled submit buttons leave users guessing. Prefer an enabled control with validation, or a disabled one with visible, programmatic explanation.",
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "NN/g - Why Disabled Buttons Hurt UX (video)",
   "url": "https://www.nngroup.com/videos/why-disabled-buttons-hurt-ux-and-how-to-fix-them/",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 - 1.4.3 Contrast (Minimum)",
   "url": "https://www.w3.org/TR/WCAG22/#contrast-minimum",
   "tier": "primary"
  },
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  }
 ]
}
---
## Claim
A control the user cannot use must tell them why and how to proceed.

## Evidence
- NN/g's video argues disabled buttons hurt UX. The report bans 'opaque' disabled submit buttons and wants a 'disabled/explained' state.
- WCAG 1.4.3 exempts inactive components from contrast, and native disabled controls are not focusable, so keyboard and screen reader users may not discover the reason.

## Apply
- Prefer an enabled submit that validates and explains on press.
- If you disable, show the reason in text next to the control and link it via aria-describedby; consider aria-disabled so it stays focusable.
- Keep disabled text readable; low contrast is allowed by WCAG but hurts.
- Add the 'disabled/explained' state to the component contract.

## Limits
- Video summary only; no first-hand test data.
- Some contexts (permissions) legitimately disable; the rule is to explain, not to ban.

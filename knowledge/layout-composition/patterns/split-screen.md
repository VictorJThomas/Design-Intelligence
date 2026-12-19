---json
{
 "id": "lp-split-screen",
 "title": "Split screen: two equal halves, the short half stays in view",
 "kind": "layout-pattern",
 "horizon": "recommendation",
 "summary": "Two equal halves pair a task with context: a form beside a story, a hero beside a product. The task half comes first in the DOM, the other half is sticky and full height when wide and stacks after the task below 1024 px.",
 "directions": [],
 "patterns": ["onboarding", "hero", "form"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "Runnable example, checked in Chromium 160 at 320 to 1920 px, 2026-12-18 (this work)", "url": "internal:knowledge/layout-composition/examples/lp-split-screen.html", "tier": "internal"},
  {"label": "layout-advanced-composition (split screen row: pair choice and content; stack with content before media)", "url": "internal:knowledge/layout-composition/fundamentals/advanced-composition.md", "tier": "internal"},
  {"label": "Reference entries wise-home, rootly-home, vercel-home, calcom-booking", "url": "internal:references/entries/wise-home.json", "tier": "internal"},
  {"label": "WCAG 2.2 Understanding 2.4.11 Focus Not Obscured (Minimum), updated 2026-06-15", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html", "tier": "primary"}
 ],
 "updated": "2026-12-18",
 "layout": {
  "category": "page",
  "models": ["grid", "positioning"],
  "responsive": ["stack", "relocate"],
  "references": ["wise-home", "rootly-home", "vercel-home", "calcom-booking"],
  "library": ["landing-page", "field", "button"],
  "example": "knowledge/layout-composition/examples/lp-split-screen.html"
 }
}
---
## What
A page divided in two equal columns at full height. One half does the job (a form), the other supports it (a quote, an image, a preview). Hero splits at section level are `lp-hero-split`.

## Why it works
The user does the task on one side while the other side keeps a constant context. Equal columns give neither side a rank, so the task half is made the real lead by being first in the DOM and holding the controls.

## Use when
- Account creation, sign-in, onboarding: a task plus brand or reassurance.
- A pair that is compared or paired by design.

## Avoid when
- Halves of very unequal length with no sticky half: one half is empty for most of the scroll.
- The supporting half carries necessary information (it disappears or sinks on phones).
- A dense form with errors that need room: a single column is easier.

## Structure
```
>= 1024                    < 1024
+-------------+----------+  +-----------+
| form        | story    |  | form      |
| (scrolls)   | (sticky, |  +-----------+
|             |  100dvh) |  | story     |
+-------------+----------+  +-----------+
```
```css
.split{display:grid;grid-template-columns:minmax(0,1fr)}
.pane-form>div{max-inline-size:26rem;margin-inline:auto}
@media (min-width:1024px){
  .split{grid-template-columns:repeat(2,minmax(0,1fr));min-block-size:100dvh}
  .pane-stage{position:sticky;inset-block-start:0;block-size:100dvh;align-self:start}
}
```

## Responsive
Stack, by viewport at 1024 px. The task half stays first, as it is in the DOM, so no `order` is needed. The supporting half becomes an ordinary block after the form; it loses stickiness and full height. If it is decorative only, it may be hidden on phones; if it carries a promise or proof, keep it after the action.

## Accessibility
- One `h1`, in the task half; the supporting half is an `aside` with a label.
- Errors: a `role="alert"` summary at the top of the form; long values wrap (`overflow-wrap: anywhere`).
- Text on the stage needs 4.5:1; the example uses a solid dark panel and measures the ratio.
- The sticky half must not cover focusable controls; here it holds none.

## Mistakes
- Reordering with `order` so the media reads first.
- `100vh` instead of `100dvh`.
- A form column that fills its half at 1920 px: cap it (26 rem) and centre it.
- Making both halves sticky.

## Alternatives
`lp-hero-split` at section level. `lp-form-grouped` for the form itself. A centred single card for short forms.

## Directions
Tokens only: stage colour and padding, the form measure, radius. Quiet: neutral stage, hairlines. Fintech: stage with a plain trust statement, no decoration. Editorial: stage as one large image or quote. Expressive: one saturated stage; keep status colours off it.

## Evidence
- Observed, `wise-home` desktop capture (opened): headline and call to action on the left, a working transfer calculator card on the right; at 390 px the entry records the order as headline first, then the calculator. That is a hero split, not equal halves.
- Recorded in `rootly-home` and `vercel-home` entries (not reopened): split heroes that collapse to one column on phones; Vercel stacks by 834 px (`case-layout-marketing-pages`, Verified).
- No reviewed reference is an equal-width sign-in split with a sticky half. This pattern rests on practice and `layout-advanced-composition`, no study found.
- Example check, Chromium 160: halves equal within 1 px; after a 300 px scroll the stage stays at top 0 and is 900 px high; with `position: sticky` removed it moved to -256 and failed. With a 2fr/1fr template the equal-width check failed.

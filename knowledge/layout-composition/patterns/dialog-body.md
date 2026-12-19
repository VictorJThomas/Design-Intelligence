---json
{
 "title": "Dialog body: fixed header and footer, scrolling body, capped height",
 "summary": "The internal layout of a modal dialog: header and footer keep their height, the body is the only scroll region, the box never exceeds the viewport, and on a narrow screen it fills the screen. Covers long titles, short heights and 200% text.",
 "patterns": [
  "form"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "MDN: dialog element, Baseline widely available since March 2022, modified 10 Nov 2026, read 2026-12-18",
   "url": "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog",
   "tier": "primary"
  },
  {
   "label": "MDN: overscroll-behavior, limited availability, modified 13 Oct 2026, read 2026-12-18",
   "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 2.5.8 Target Size (Minimum), page updated 16 Nov 2026",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries radix-dialog-docs, stripe-checkout-demo, geist-materials (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/radix-dialog-docs.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "overlay",
  "models": [
   "flex",
   "positioning"
  ],
  "responsive": [
   "stack",
   "relocate"
  ],
  "references": [
   "radix-dialog-docs",
   "stripe-checkout-demo",
   "geist-materials"
  ],
  "library": [
   "dialog",
   "drawer",
   "button",
   "field"
  ],
  "example": "knowledge/layout-composition/examples/lp-dialog-body.html"
 },
 "id": "lp-dialog-body",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
A modal `dialog` as a flex column: `header` (title, close), `.body` (the scroller), `footer` (actions). The dialog has a maximum block size; only the body scrolls.

## Why it works
The title and the decision buttons stay visible while the content scrolls, so a user can always cancel or confirm. `min-block-size: 0` on the body lets a flex item shrink below its content, which turns `overflow: auto` into a scroll region (`layout-flex-sizing`). `showModal()` makes the page inert and focuses the first focusable element in the dialog (MDN).

## Use when
- A short, focused task or decision that must interrupt: rename, confirm, small form.
- Content length is unknown but bounded.

## Avoid when
- Long forms or reading: use a page (the `editorial` direction says avoid dialogs and link to a page).
- Reference detail beside a list: `lp-side-panel`.
- Non-blocking feedback: `toast`.

## Structure
```
┌ Title (wraps)                       [✕] ┐  header: flex none, max 30%
├─────────────────────────────────────────┤
│ body: scrolls, tabindex=0, region       │  flex:1; min-block-size:0
├─────────────────────────────────────────┤
└                  [Cancel] [Primary]      ┘  footer: flex none, max 40%
```
```css
dialog.dlg{padding:0;inline-size:min(34rem,calc(100% - 2rem));max-block-size:min(40rem,calc(100dvh - 2rem));margin:auto;overflow:hidden}
dialog.dlg[open]{display:flex;flex-direction:column}
.dlg > header,.dlg > footer{flex:0 0 auto;overflow:auto}
.dlg > header{max-block-size:30%} .dlg > footer{max-block-size:40%}
.dlg .body{flex:1 1 auto;min-block-size:0;overflow:auto;overscroll-behavior:contain}
body:has(dialog[open]){overflow:hidden}
@media (max-width:40rem){dialog.dlg{inline-size:100%;block-size:100dvh;max-block-size:none;border-radius:0}}
```
`display:flex` goes on `[open]` only; setting it on the closed dialog would show it.

## Responsive
Relocate by viewport: below 40rem the dialog fills the screen, because the dialog is screen-bound, not component-bound (`layout-container-queries`). Above it, width is the viewport minus 2rem, capped at 34rem. `dvh` follows browser toolbars (`layout-responsive-composition`). On short landscape heights the header and footer would take the screen; the `max-block-size` caps keep at least 30% for the body.

## Accessibility
- `aria-labelledby` points to the title; focus goes to the first field or an `autofocus` element; Esc closes (MDN).
- The scroll region needs a tab stop and a name when it has no focusable child: `tabindex="0"`, `role="region"`, label.
- `overscroll-behavior: contain` stops scroll chaining into the page; MDN lists it as limited availability, so also lock the page (`overflow:hidden` on body).
- Close button at least 24px; error summary inside the body, first.
- Title wraps; never truncate.

## Mistakes
- `overflow: auto` on the dialog itself: header and footer scroll away.
- Missing `min-block-size: 0`: the body grows and the footer leaves the screen. Measured in the example with the scroll rules removed: the body no longer scrolled (scrollHeight equal to clientHeight, 1105/1105) and the footer position check failed.
- `100vh` on mobile.
- Uncapped header or footer: at 200% text on a 320px screen the wrapped title took 572px of a 900px dialog and the footer 307px, leaving the body 64px and pushing the footer past the bottom; the caps fixed it.
- Two scroll regions (dialog and body).

## Alternatives
`lp-side-panel` (non-blocking), `drawer` or bottom sheet on phones, a full page for long forms (`lp-form-grouped`).

## Directions
Tokens only. `quiet`: 12px overlay radius, shadow only under overlays. `editorial`: avoid; link to a page. `fintech`: confirm irreversible transfers with recipient, amount, fee and arrival date in the body. `expressive`: 26px radius, bottom sheet on phones.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-dialog-body.html`; checks cover viewport fit, scroll region, header and footer position, last line clearing the footer, focus, keyboard reachability and 200% text (Chromium, 2026-12-18). Observed in the `radix-dialog-docs` capture (opened, dialog open): a centred modal about 500px wide with a close button at the top corner, label beside input rows, and Save changes at the end; no scrolling variant was captured there. Observed in the `stripe-checkout-demo` entry: the entry modal becomes a bottom sheet at 390px (entry text). The `geist-materials` entry lists a modal surface preset. How these are built is not known.

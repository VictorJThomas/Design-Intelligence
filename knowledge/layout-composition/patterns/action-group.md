---json
{
 "title": "Action group: primary, secondary and destructive buttons that wrap and stack",
 "summary": "One to three buttons that belong to the same decision. Source order equals visual order, the primary is clearly first or last by context, destructive actions are separated, the group stacks to full-width buttons in a narrow container, and a lone action keeps its width.",
 "patterns": [
  "form"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "WCAG 2.2 Understanding 2.5.8 Target Size (Minimum), page updated 16 Nov 2026",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 1.4.10 Reflow",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
   "tier": "primary"
  },
  {
   "label": "Reference entries mercury-demo, github-issues-list (internal, captured 2026-12-16 to 18)",
   "url": "internal:references/entries/mercury-demo.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "component",
  "models": [
   "flex",
   "container-query"
  ],
  "responsive": [
   "wrap",
   "stack"
  ],
  "references": [
   "mercury-demo",
   "github-issues-list"
  ],
  "library": [
   "button",
   "dialog",
   "icon-button",
   "dropdown-menu"
  ],
  "example": "knowledge/layout-composition/examples/lp-action-group.html"
 },
 "id": "lp-action-group",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
The buttons that finish a task: Save and Cancel, or Delete, Cancel and Archive. They sit in one flex row with `gap`, and turn into a column in a narrow container.

## Why it works
One alignment edge (start for forms, end for dialog footers) makes the group findable; one filled button makes the main action obvious. A gap of at least 8px stops mis-taps. A destructive action pushed to the opposite end is a slip barrier.

## Use when
- A form, card, panel or dialog needs a decision area of one to three actions.

## Avoid when
- Four or more actions: use `lp-toolbar` or put the rest in a `dropdown-menu`.
- An action belongs to one field: `lp-form-control-row`.
- Reversible actions: run them and offer Undo (`ux-undo-vs-confirm`).

## Structure
```
Form (start-aligned):  [Save changes ...] [Save draft] [Cancel]
Dialog (end-aligned):  [Delete permanently]            [Cancel] [Archive]
Narrow container:      [Save changes ...........]  one full-width button per line
Single action:         [Continue]  (never stretched on wide containers)
```
```css
.actions{display:flex;flex-wrap:wrap;gap:.5rem}
.actions.end{justify-content:flex-end}
.actions .danger{margin-inline-end:auto}            /* pushed to the other end */
.btn{min-block-size:2.5rem;overflow-wrap:anywhere}
@container case (inline-size < 28rem){
  .actions{flex-direction:column;align-items:stretch}
  .actions .danger{margin-inline-end:0;margin-block-end:.5rem}
}
```
The container is the panel's wrapper, not the group itself.

## Responsive
Stack below a container width of 28rem (448px): one button per line, equal width. Container query, because a form in a dialog and in a page share the viewport. Between the stack and the row, `flex-wrap` handles a long label. Order: DOM order is the visual order in both states. Primary-first gives a primary at the top when stacked; a dialog footer in conventional order stacks with the primary at the bottom. That trade-off is kept rather than reordering with CSS, which would split tab order from visual order.

## Accessibility
- Targets at least 24px (2.5.8); keep 8px between buttons.
- Destructive state is not colour only: the label says what is lost.
- Long labels wrap; they are not truncated.

## Mistakes
- Stretching a single button across a wide card.
- `row-reverse` or `order` to place the primary last: tab order then disagrees.
- Two filled buttons.
- Equal visual weight for a destructive and a safe action.
- Narrow group left in a row: the example check "one full-width button per line" fails when the query is removed.

## Alternatives
`lp-toolbar` for many tools, `lp-dialog-body` for the footer's container, sticky action bars (`lp-sticky-region`) for long forms, `dropdown-menu` for the overflow.

## Directions
Tokens only. `quiet`: one primary, others ghost at small size. `editorial`: a text link with an arrow replaces most buttons. `fintech`: name the action and the amount, confirm irreversible transfers. `expressive`: size large on the main action, 52px, pill shape.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-action-group.html`; checks cover equal heights, stack widths, single-action width, primary position and source order, destructive separation, end alignment, 24px targets, gap at least 8px and 200% text (Chromium, 2026-12-18). Reference support is partial: Observed in the `mercury-demo` entry, a row of pill actions where only Send is filled; in `github-issues-list`, New issue is the only filled green control. Neither shows stacking or a destructive action. No reference supports the stacking trigger: that is practice.

---json
{
 "title": "Form control row: input plus action or unit on one line",
 "summary": "A label above one row that joins an input with a button, a unit select or a second action. Equal control heights, input grows and shrinks, fixed-size actions, wrap when the input would get too narrow, message under the whole row.",
 "patterns": [
  "form",
  "search"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {
   "label": "NN/g, Website Forms Usability: Top 10 Recommendations (2016-05-01)",
   "url": "https://www.nngroup.com/articles/web-form-design/",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 3.3.2 Labels or Instructions",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html",
   "tier": "primary"
  },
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
   "label": "Reference entries ramp-home and wise-home (internal, captured 2026-12-16)",
   "url": "internal:references/entries/ramp-home.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "form",
  "models": [
   "flex"
  ],
  "responsive": [
   "wrap",
   "stack"
  ],
  "references": [
   "ramp-home",
   "wise-home"
  ],
  "library": [
   "field",
   "input",
   "select",
   "button"
  ],
  "example": "knowledge/layout-composition/examples/lp-form-control-row.html"
 },
 "id": "lp-form-control-row",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
One label, then a row that holds an input and what belongs to it: a Subscribe button, a currency select, a Clear and a Search button. Message or hint sits under the whole row.

## Why it works
The action is read as part of the field, so the eye does not travel. Flex sizes along one axis: the input takes the free space, the buttons keep their content size (`layout-flex-sizing`). Equal height comes from `align-items: stretch` and one control height.

## Use when
- The control and its action are one decision (subscribe, apply code, search).
- A unit or currency belongs to a number (amount plus currency).

## Avoid when
- The action affects more than this field: use a form action area (`lp-action-group`).
- Several inputs share one row: use the two-column field grid of `lp-form-grouped`.
- A joined, borderless capsule is wanted only as decoration; it hides the button's edge for no gain.

## Structure
```
Label (may wrap to two lines)
[ input ............................. ] [Action]     one line
[ input ...................... ]                    wrapped, when the
[Action]                                             input would be < 14rem
Message or hint
```
```css
.row{display:flex;flex-wrap:wrap;gap:.5rem;align-items:stretch}
.row > .grow{flex:1 1 14rem;min-inline-size:0}     /* input wrapper */
.row > .fixed{flex:none}                           /* buttons */
.row > .unit{flex:0 1 9rem;min-inline-size:0}      /* select */
.row :is(input,select,button){block-size:2.5rem}   /* one height */
```

## Responsive
Wrap, not a breakpoint: the row has no query. The input's `14rem` basis decides: when input, gap and buttons do not fit, the buttons drop to the next line and start at the inline-start edge. In the 320px and 390px screenshots the search row wrapped and its buttons sat on their own line; at 320px the email row did too. If the button should instead stay beside a narrow input, give the input a smaller basis; then test with the longest value.

## Accessibility
- Every control has a visible or `aria-label` name. An amount plus a unit select shares one `legend`, and each has its own `aria-label`.
- Error text goes below the row and is linked with `aria-describedby` (3.3.1).
- Targets at least 24px (2.5.8); the example uses 40px.
- Long values scroll inside the input; they never widen the row.

## Mistakes
- `flex: 1` on the button: it grows and the input shrinks.
- Fixed `width` on the input: overflow at 320px.
- Different heights: the example check fails when buttons lose the shared height (their targets fell below 24px).
- A select whose long option text is cut at 144px: put the short code first ("USD, ...").
- Putting the message between the label and the row.

## Alternatives
`lp-toolbar` when many controls act on a list. `lp-form-grouped` for the whole form. Joined fields with a shared border only with a contrast check of the shared edge.

## Directions
Tokens only. `quiet`: 32px controls, ghost secondary. `editorial`: avoid; use a text link with an arrow for a lone action. `fintech`: 36px controls, amount input right-aligned and tabular, name the action and amount in the button label. `expressive`: pill shape at 42px; a large primary at 52px.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-form-control-row.html`; checks cover shared height and centres, label and message adjacency, containment, button labels and 24px targets. Chromium, 2026-12-18. Observed in the `ramp-home` entry: an email field joined to a button, which stack full width at 390px (entry text, capture not reopened). Observed in the `wise-home` entry: two large right-aligned amount rows with currency pills. The entries do not say how either is built; do not infer Flexbox. NN/g (2016): keep labels close to fields.

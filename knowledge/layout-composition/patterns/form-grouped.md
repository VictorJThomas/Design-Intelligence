---json
{
 "title": "Grouped form: single column, fieldset sections, two columns only for short related fields",
 "summary": "A complex form as fieldset sections in one column, with a container query that allows two columns for short related fields, subgrid rows so controls align, an error summary plus inline errors, a conditional field and one action area.",
 "patterns": [
  "form",
  "checkout",
  "multi-step-form"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "directions": [],
 "sources": [
  {
   "label": "NN/g, Website Forms Usability: Top 10 Recommendations (2016-05-01)",
   "url": "https://www.nngroup.com/articles/web-form-design/",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 3.3.1 Error Identification",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html",
   "tier": "primary"
  },
  {
   "label": "WCAG 2.2 Understanding 3.3.2 Labels or Instructions",
   "url": "https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html",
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
   "label": "Reference entry stripe-checkout-demo (internal, captured 2026-12-16)",
   "url": "internal:references/entries/stripe-checkout-demo.json",
   "tier": "internal"
  }
 ],
 "layout": {
  "category": "form",
  "models": [
   "grid",
   "container-query"
  ],
  "responsive": [
   "reflow",
   "stack"
  ],
  "references": [
   "stripe-checkout-demo"
  ],
  "library": [
   "field",
   "input",
   "select",
   "checkbox",
   "button",
   "multi-step-form"
  ],
  "example": "knowledge/layout-composition/examples/lp-form-grouped.html"
 },
 "id": "lp-form-grouped",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "horizon": "recommendation"
}
---
## What
A form split into labelled sections (`fieldset` and `legend`) inside one column. Each field is label, optional hint, control, message. A container query allows two columns, and only for short related fields. One action area closes the form.

## Why it works
One column keeps a single downward reading path. NN/g (2016) advises one field per row, with the exception of short related fields such as city, state and ZIP. Sections give the groups a visible edge (`layout-alignment-proximity`). Subgrid rows put the controls of one visual row on one line even when one label wraps or one field shows an error.

## Use when
- More than about six fields, or fields that belong to different topics.
- The form appears at several widths, such as full page and dialog.

## Avoid when
- Two to four fields: a plain stack is enough. See `lp-form-control-row` for single-line input plus action.
- A long task that needs steps and review: use the `multi-step-form` pattern.
- Fields that depend on each other across columns (a range's from and to): keep them in one row on purpose.

## Structure
```
[ error summary: links to each field ]
Legend: Account
  [Email address (full row)            ]
  [First name        ] [Last name ...  ]   <- 2 columns only at container >= 40rem
  [ ] Buying for a company
  [Company name (conditional)          ]
Legend: Billing address ...
[Primary action] [Secondary]
```
```css
.form{container:form / inline-size}
.fields{display:grid;grid-template-columns:minmax(0,1fr);gap:1rem}
.field{display:grid;grid-template-rows:subgrid;grid-row:span 3;row-gap:0}
.field > label{align-self:end}              /* label text stays next to its control */
.msg:empty{margin:0}
@container form (inline-size >= 40rem){
  .fields{grid-template-columns:repeat(2,minmax(0,1fr))}
  .field.wide{grid-column:1 / -1}           /* email, street, company stay full width */
}
.actions{display:flex;flex-wrap:wrap;gap:.75rem}
```
Each `.field` always has three rows (label and hint, control, message); an empty message row has no height.

## Responsive
- Stack: one column below a container width of 40rem (640px, the library's first side-by-side value). Container query, because the same form sits in a page and in a dialog.
- Reflow: two columns above it. Only `.field` items without `.wide` pair up.
- Actions wrap; at narrow widths see `lp-action-group`.
- When the form can grow past one screen, for example with line items, keep the main action reachable with a sticky bar (`lp-sticky-region`) that never covers the focused field (WCAG 2.4.11).
- Long labels wrap inside the field; they never widen the column (`min-inline-size:0`, `overflow-wrap:anywhere`).

## Accessibility
- Errors need text (3.3.1). Put an error summary first with links to the fields, and the message under each field linked by `aria-describedby`.
- Group related controls with `fieldset`/`legend`. 3.3.2 does not require adjacency, but the pattern keeps labels directly above controls.
- A conditional field comes straight after the control that reveals it, in the DOM and on screen: toggle `hidden`, keep the checkbox's `aria-controls`; do not leave hidden fields focusable.
- Targets are at least 24px (2.5.8); reflow at 320px (1.4.10).

## Mistakes
- Two columns by default: the reading path zig-zags.
- Revealed fields placed at the end of the group: in a validation run, 3 and 5 other fields sat between the country and the fields it revealed.
- Every control stretched to its column: cap the width of short answers such as a postcode, so that the width hints at the answer.
- Placing a label closer to the field above than to its own (NN/g warns about equal spacing).
- Showing errors only as red borders.
- Pairing a long-label field with a short one without subgrid: controls drift apart. Measured in the example: without subgrid, `first+last` and `num+exp` control tops differed by 14px.
- Disabling the submit button silently instead of explaining the problem (`ux-forms-and-validation`).

## Alternatives
`lp-dialog-body` for a short form in a modal. `multi-step-form` pattern for steps. `lp-form-control-row` for one input with one action. Subgrid mechanics: `layout-grid-advanced`.

## Directions
Tokens only. `quiet`: 32px controls, compact gaps, sections separated by space or a rule. `editorial`: the direction lists long forms as not for it; if one is needed, loose spacing and sans labels. `fintech`: 36px controls, validate on blur, numeric fields right-aligned and tabular. `expressive`: pill controls at 42px or taller, generous gaps; keep one column even on wide screens.

## Evidence
Practice plus NN/g (2016) for one column, label proximity, grouping and error content. Runnable: `knowledge/layout-composition/examples/lp-form-grouped.html`, measured in Chromium 2026-12-18; the checks cover aligned control tops, label adjacency, linked errors, targets and 200% text. Reference support is weak: Observed in the `stripe-checkout-demo` entry, the order summary and a full-width final action; its entry says no field was filled and no validation error was captured. No reference shows grouped sections or errors.

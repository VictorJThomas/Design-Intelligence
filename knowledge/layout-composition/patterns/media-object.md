---json
{
 "title": "Media object: fixed media beside flexible text, with an optional trailing action",
 "summary": "A flex row where the avatar or thumbnail keeps its size, the text column shrinks and breaks long names, and a trailing action stays on the row. Missing image gets initials, a missing action leaves no gap, and a container query stacks the large variant.",
 "patterns": [
  "activity-feed"
 ],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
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
   "label": "Reference entry github-issues-list (internal, captured 2026-12-16)",
   "url": "internal:references/entries/github-issues-list.json",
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
   "stack",
   "reflow"
  ],
  "references": [
   "github-issues-list"
  ],
  "library": [
   "badge",
   "button",
   "activity-feed"
  ],
  "example": "knowledge/layout-composition/examples/lp-media-object.html"
 },
 "id": "lp-media-object",
 "kind": "layout-pattern",
 "updated": "2026-12-18",
 "directions": [],
 "horizon": "recommendation"
}
---
## What
A row with a media slot (avatar, icon, thumbnail), a text column (name, detail) and an optional action. Used in people lists, activity feeds, search results and teasers.

## Why it works
Flex sizes the row along one axis: `flex: none` on media and action fixes them, `flex: 1; min-inline-size: 0` lets the text take what is left and break (`layout-flex-sizing`). `align-items: flex-start` ties the media to the first line of text, not to the middle of a tall block.

## Use when
- One media element and short text per item.
- Items are listed in one column and widths vary (sidebars, panels, lists).

## Avoid when
- Cards in a grid with equal footers: `lp-card-anatomy`.
- Several attributes per row: `table`.
- Media is the content (gallery): `lp-image-gallery`.

## Structure
```
(MF) Maria Fernández                        [Follow]
     Finance lead
(WL) Wolfeschlegelsteinhausenberg...        [Follow]   name wraps, never truncates
     ledger_reconciliation_exceptio...
(img) Kofi Mensah                                       no detail, no action: no gap
```
```css
.mo{display:flex;align-items:flex-start;gap:.75rem}
.mo > .media{flex:none;inline-size:2.5rem;block-size:2.5rem;border-radius:50%}
.mo > .text{flex:1;min-inline-size:0}
.mo .name,.mo .sub{overflow-wrap:anywhere}
.mo > .act{flex:none;min-block-size:2.25rem}
.mo.lg > .media{inline-size:7rem;block-size:auto;aspect-ratio:4/3}
@container mo (inline-size < 22rem){ .mo.lg{flex-direction:column} .mo.lg > .media{inline-size:100%} }
```
The container is a wrapper of the list; the narrow case is a column of 18rem.

## Responsive
- Container query at 22rem (352px): the large variant stacks media above text; the small variant lets the action wrap under the text, indented to the text edge (`flex-wrap: wrap`).
- The reason is a text column below 8rem (128px), where names break every few characters. The example check reports the column width beside the media.
- At the page level nothing changes; sidebars and wide lists share the same component.

## Accessibility
- Decorative avatars are `aria-hidden` or `alt=""`; the name is text.
- The action's name should include the person ("Follow Maria") when several share a list; the example uses short names for brevity.
- Targets at least 24px (2.5.8).
- Reflow at 320px (1.4.10): long names wrap.

## Mistakes
- Media without `flex: none`: it can shrink beside long text. The example has a check for the 40px size; removing `flex: none` alone did not make it fail, because the avatar's own content kept it wide enough.
- `min-inline-size: 0` missing on the text: an unbroken string pushes the action out of the row. With `flex: none` and `overflow-wrap: anywhere` both removed, the example's text column overflowed (page width 509px at 320px).
- Ellipsis on names: the end of a long name is the distinguishing part.
- Image without width and height: layout shift.
- Reserving a grid column for an absent action.

## Alternatives
`lp-card-anatomy`, `activity-feed` for time-ordered events, `lp-feature-split` for large media beside text.

## Directions
Tokens only. `quiet`: 32px avatars, grey detail line. `editorial`: bylines in sans, no avatar chrome. `fintech`: logos square at 8px radius, a figure right-aligned as the action slot. `expressive`: larger round media, generous gap.

## Evidence
Runnable: `knowledge/layout-composition/examples/lp-media-object.html`; checks cover media ratio and size, text overflow, media-to-text alignment, minimum text width, action containment, missing-item gap, stacking and 200% text (Chromium, 2026-12-18). Reference support is thin: Observed in the `github-issues-list` capture at 390px (opened): a leading status icon beside titles that wrap to four lines, with label pills flowing inline after the last word. That is a list row, not an avatar object, and it does not show how the row is built. No reference shows an avatar with a trailing action; this part is practice, no study found.

---json
{
 "id": "layout-advanced-composition",
 "title": "Advanced composition: asymmetry, overlap, layers, split screen, bento, full bleed, sticky, long pages",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Eight techniques that break the plain column: what each does, when it earns its cost, and what it breaks (reading order, focus, reflow, targets). Bento has no task-time evidence and suits marketing; sticky and overlap fail WCAG 2.4.11 without scroll padding or care.",
 "directions": [],
 "patterns": ["bento-grid", "hero", "landing-section", "article"],
 "stance": "adopt-selectively",
 "confidence": "medium",
 "sources": [
  {"label": "WCAG 2.2 - 2.4.11 Focus Not Obscured (Minimum), Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.3.2 Meaningful Sequence, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.10 Reflow, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"},
  {"label": "NN/g - Sticky Headers: Findings and Recommendations (2021-04-04)", "url": "https://www.nngroup.com/articles/sticky-headers/", "tier": "primary"},
  {"label": "NN/g - Progressive Disclosure (2006-12-03)", "url": "https://www.nngroup.com/articles/progressive-disclosure/", "tier": "primary"},
  {"label": "NN/g - Scrolling and Attention (2018-04-15)", "url": "https://www.nngroup.com/articles/scrolling-and-attention/", "tier": "primary"},
  {"label": "NN/g - Text Scanning Patterns: Eyetracking Evidence (2019-08-25)", "url": "https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/", "tier": "primary"},
  {"label": "Android Developers - Canonical layouts", "url": "https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Use an advanced technique only when it carries meaning the plain column cannot: emphasis, depth, parallel reading or persistent access. Each one trades something (reading order, focus visibility, reflow, targets), and the trade must be named before it ships.

## Concepts
Table columns: what and why; use when; avoid when; implementation; responsive; accessibility.

| Technique | What / why | Use when | Avoid when | Implementation | Responsive | Accessibility |
|---|---|---|---|---|---|---|
| Asymmetric grid | Uneven columns (for example 2fr 1fr) rank regions; adds tension | one region leads (article plus margin notes) | all items equal | grid with explicit `fr` tracks, `minmax(0,1fr)` | collapse to one column; keep ranking by order | DOM order = reading order |
| Overlap | Elements cross edges to join image and text | a deliberate hero or card accent | text over busy image; dense UI | grid placing two items in one cell beats negative margins | remove overlap on narrow screens | contrast on every backdrop; no loss of targets |
| Layers (z-depth) | Surface steps show what is above | menus, panels, dialogs | decorative stacking | token z-scale; one stacking context per layer | sheets on mobile | focus trap for modal; escape closes |
| Split screen | Two equal halves compare or pair | pair choice and content (sign-in, hero) | content of unequal length | two-column grid; one half sticky if long | stack, content before media or by task | each half its own heading; order matters |
| Bento | Mixed-size tiles in one grid | a summary of unlike features | operational data; comparison | grid areas or spans; named areas | reduce to 1 to 2 columns, keep order | real headings per tile; tile order = reading order |
| Full bleed | Media or band runs edge to edge | immersion, section change | text lines too long | full-width band, inner container with max width | inner padding keeps text from edge | text on image needs 4.5:1 (3:1 if large, WCAG 1.4.3) |
| Sticky | Keeps a control or index in view | nav, table header, TOC used all session | tall, rare items | `position: sticky` plus `scroll-padding` | disable on short viewports | must not fully cover focus (2.4.11) |
| Progressive disclosure | Defers rare detail | rare or advanced options | task needs all at once | native disclosure or tabs | same on every size | state exposed; keyboard operable |

## Evidence
- Asymmetry: Observed, `anthropic-article`: 625 px text with 200 px side rails; the text column dominates by width. `linear-changelog` leaves about 400 px empty beside a 624 px entry column at 1440 px; asymmetry as a choice.
- Bento: Observed, `stripe-home`: a wide pair on top, three equal tiles below, each with an expand icon and a product fragment. Inferred from the look that the tiles share a grid. See `trend-bento-grids-default`: saturating in marketing, no controlled study shows a task benefit (low confidence). The Quiet direction in `DESIGN.md` lists a row of identical metric cards as a Do not; Android's feed guidance sizes equal items alike and enlarges one to draw attention.
- Full bleed with a column: Observed, `anthropic-home` shows a full-width illustration under a text-led opening; `ai-in-design-report` uses flat colour blocks with a narrow text column.
- Sticky: Observed, `github-pull-diff` collapses its 330 px header to a slim bar on scroll; `anthropic-article` swaps its TOC for a sticky one-line selector. NN/g: keep the header short, opaque, with only frequently needed items; skip it if it does not help. WCAG 2.4.11 names a sticky header or footer fully covering focus as a failure (F110) and CSS scroll padding as a fix.
- Progressive disclosure: NN/g says two levels is the practical norm; staged disclosure (wizards) differs. `principle-progressive-disclosure` is low confidence.
- Long pages: NN/g 2018 about 57% of viewing time above the fold and 43% below, so the first screen and each later screenful need their own lead. NN/g 2019 layer-cake pattern: headings carry scanning.

## Examples
Hierarchy across scroll positions: at every scroll offset the visible screen should hold one lead element and one way back or on.

```
top        : title + one action        (lead)
mid        : heading + group           (each section opens with its own lead)
deep       : sticky index + heading    (position and way back)
end        : single next step
```
Sticky offset code: `html { scroll-padding-block-start: var(--sticky-height); }`.

## Mistakes
- Bento for operational data, or tiles of unequal rank with equal styling.
- Overlap that hides text at one viewport; negative margins that break at zoom.
- Sticky header plus sticky filter bar: more than one third of a short viewport is chrome (practice).
- Split screen whose halves stack in the wrong order.
- Parallax or layering that moves content on scroll (motion sensitivity; see `a11y-reduced-motion`).
- Visual reorder (`order`, grid placement) that diverges from DOM order where meaning depends on it (1.3.2).

## Apply
1. Can you state what the technique carries that a single column cannot? Yes/no.
2. Does the page fully reflow at 320 CSS px (1.4.10), or is the exempt part labelled?
3. With the sticky element active, does keyboard focus on any control remain at least partly visible (2.4.11)?
4. Does DOM order equal the reading order after any grid placement or `order`?
5. Is text over media at least 4.5:1 (3:1 for large text) at every viewport?
6. Is each bento tile the same rank by design, or is one visibly the lead?
7. At three scroll positions (top, middle, bottom) is there one lead element and a way back?
8. Are disclosure levels at most two?

## Limits
No controlled study compares bento, split screen or overlap to plain layouts on task time. Scroll-attention percentages are 2010 and 2018 desktop-era data. Product claims are Observed or Inferred only; no live DOM was inspected for this file.

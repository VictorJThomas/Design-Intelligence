---json
{
 "id": "layout-visual-composition",
 "title": "Visual composition: weight, balance, grouping, contrast, repetition",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "How an interface becomes readable as a whole: visual weight, balance, Gestalt grouping, contrast and repetition decide what users see first and what they treat as related. Includes squint and weight-map tests; golden-ratio and similar lore has no evidence here.",
 "directions": [],
 "patterns": ["app-shell", "dashboard-overview", "landing-section"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "NN/g - 5 Principles of Visual Design in UX (2020-03-01, reviewed 2026-09-01)", "url": "https://www.nngroup.com/articles/principles-visual-design/", "tier": "primary"},
  {"label": "NN/g - Proximity Principle in Visual Design (2020-08-02)", "url": "https://www.nngroup.com/articles/gestalt-proximity/", "tier": "primary"},
  {"label": "NN/g - Similarity Principle in Visual Design (2020-09-06)", "url": "https://www.nngroup.com/articles/gestalt-similarity/", "tier": "primary"},
  {"label": "NN/g - Visual Hierarchy in UX: Definition (2021-01-17)", "url": "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.3.2 Meaningful Sequence, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
A composition works when a user can tell, without reading, what belongs together, what leads and what is secondary. That is a usability property: it decides how fast people find the next action and whether they take unrelated controls for related ones.

## Concepts
- **Visual weight.** Size, contrast, saturation, density of detail and isolation pull the eye. NN/g says larger elements draw attention first and that element size affects weight as much as element count. Weight is relative: one loud item makes quiet ones disappear.
- **Balance.** Weight spread around a central axis, not necessarily mirrored. Symmetric is calm and formal; asymmetric is more dynamic (NN/g). An unbalanced page is not wrong, but its heavy side must hold the content that deserves it (see `layout-visual-hierarchy`).
- **Grouping (Gestalt).** Proximity can override shared colour or shape (NN/g). Similarity makes distant things read as related and implies shared behaviour: a non-clickable item styled like a link misleads. Enclosure (a container) is a third cue. Spacing is the cheapest cue; a rule or box comes after (this library's order, `DESIGN.md`: spacing, then divider, then box).
- **Contrast.** Differences signal different function. De-emphasising by lowering text contrast hurts legibility (NN/g); de-emphasise with size, weight or position first, and stay at 4.5:1 for text (`a11y-wcag-contrast`).
- **Repetition.** Same role, same treatment. It lets users learn a unit once and scan many (`layout-visual-consistency`).
- **Proportion.** Relative size of regions encodes importance: the main region should visibly be larger than supporting ones.

```
heavy left, light right        weight map (squint)
+-----------+-------+          #####   ..
| #########  | ..    |         #####   ..
| #########  | ..    |         ..      ..
+-----------+-------+          one dark mass + one light = balanced by area, not by mirror
```

## Evidence
- NN/g's visual design article lists scale, hierarchy, balance, contrast and Gestalt as the working set, and says good designs typically use no more than three sizes. Primary, but guidance, not a controlled experiment.
- NN/g proximity article: stacked columns on small screens can push related items apart; grouping must be re-checked after reflow. It reports no formal experiment.
- Golden ratio, rule of thirds and fixed whitespace percentages: I opened no primary study that supports them as interface rules. Treat them as taste, not evidence.

## Examples
- Observed, `anthropic-article`: the reading column is about 625 px wide and the hero image is the same width, so image and prose share edges and the page reads as one object. TOC and metadata hang in outer columns at the same top rule.
- Observed, `linear-home`: hierarchy from text luminance and surface steps; chromatic colour only on project icons and a star, so colour stays a signal.
- Observed, `grafana-play`: eight equal stat panels in one row read as one group because they repeat size and gap; the same repetition makes the one that matters indistinguishable (Inferred: from the equal sizes and colours).

## Mistakes
- Equal weight everywhere: every card, button and heading shouts, so nothing leads.
- Grouping by box only, while gaps between groups equal gaps inside them.
- Colour carrying the only difference (fails colour-blind users, NN/g).
- Using similarity for decoration: a styled non-link, an icon reused for different meanings.
- Visual order that changes meaning while DOM order stays different (WCAG 1.3.2 Meaningful Sequence; F1 failure).

## Apply
1. Squint or blur the screen at 5 to 8 px blur: can you name the dominant element and the primary groups? Yes/no.
2. Count distinct text sizes on one screen. Three or fewer? (NN/g guidance; the quiet direction uses luminance steps at one size, `principle-luminance-before-size`.)
3. Does every group have a larger gap around it than inside it, by at least 1.5x (practice, no study found)? See `layout-spacing-rhythm`.
4. Is there exactly one filled, highest-contrast button per region?
5. Does each style (colour, shape, icon) map to exactly one role?
6. Does the heavier side of the layout hold the content that matters most?
7. After stacking at 320 px, are related items still adjacent?
8. Does DOM order give the same meaning as visual order?

## Limits
Gestalt guidance is derived from perception theory and design experience, not from task-time studies on interfaces. Thresholds marked practice are starting values. Weight depends on content: a strongly coloured photo can override the template's hierarchy (NN/g).

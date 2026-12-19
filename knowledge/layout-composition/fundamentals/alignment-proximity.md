---json
{
 "id": "layout-alignment-proximity",
 "title": "Alignment and proximity: edges and groups",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Shared edges make order visible and scanning cheap; proximity makes groups. Test with a count of distinct left edges and the inside/between gap ratio. Covers text baselines, numeric alignment, optical alignment and what happens when groups reflow.",
 "directions": [],
 "patterns": ["form", "data-table", "dashboard-overview"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "NN/g - Proximity Principle in Visual Design (2020-08-02)", "url": "https://www.nngroup.com/articles/gestalt-proximity/", "tier": "primary"},
  {"label": "NN/g - Similarity Principle in Visual Design (2020-09-06)", "url": "https://www.nngroup.com/articles/gestalt-similarity/", "tier": "primary"},
  {"label": "NN/g - Horizontal Attention Leans Left (2017-10-22)", "url": "https://www.nngroup.com/articles/horizontal-attention-leans-left/", "tier": "primary"},
  {"label": "NN/g - Text Scanning Patterns: Eyetracking Evidence (2019-08-25)", "url": "https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.3.2 Meaningful Sequence, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html", "tier": "primary"},
  {"label": "WCAG 2.2 - 1.4.10 Reflow, Understanding", "url": "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Alignment shows what is ordered; proximity shows what is related. Both let users scan without reading. Fewer distinct edges and clear gaps between groups make an interface faster to parse and cheaper to maintain.

## Concepts
- **Edges.** Each distinct left (or start) edge is a line the eye must find. NN/g reports that attention leans left (about 80% of fixations on the left half in 2017) and that text scanning focuses on line starts (F-pattern, 2017). A strong shared start edge is where scanning happens, so put labels, titles and row starts on it.
- **Axes.** Align on one axis per relationship: start edge for text and labels, baseline for mixed-size inline items, trailing edge or decimal for numbers (tabular figures so digits line up; the quiet direction already uses `tabular-nums`).
- **Optical alignment.** Icons and round shapes may need small offsets to look aligned; align boxes first, adjust by eye last.
- **Proximity.** Close items read as related and can override colour or shape cues (NN/g). Unrelated controls placed close together get assumed to share a function; an important button next to a trivial one can be overlooked.
- **Reflow can break groups.** NN/g: stacking columns on small screens can push related items apart. Decide which items stay adjacent at 320 px (WCAG 1.4.10 asks for usable content at 320 CSS px wide).
- **Reading order.** Alignment changes where things look; DOM order is what assistive tech reads. A visual rearrangement that changes meaning fails 1.3.2 (F1); keep DOM order matching visual order where order matters.

```
Good: 2 edges               Weak: 5 edges
|Name      [input     ]     |Name   [input]
|Email     [input     ]       |Email  [input]
|Role      [select    ]     |Role     [select]
```

## Evidence
- Observed, `github-pull-diff`: two line-number gutters of about 50 px each at the left, then code; code rows exactly 20 px high so rows form straight bands.
- Observed, `github-issues-list`: each row has state icon, 16 px title, 12 px metadata line and counter at the right; a 1 px line separates rows. Left edge of titles is shared by all rows.
- Observed, `anthropic-article`: TOC and metadata rail hang at the same top rule (y=265) beside the reading column, so three columns read as one grid.
- Observed, `calcom-booking`: day cells about 59 px square with 4 px gaps on a roughly 63 px pitch: a regular grid that makes the calendar scannable by row and column.
- Studies above are eye-tracking of mostly left-to-right sites; I found none that prove alignment improves task completion on its own.

## Examples
- Form labels above fields share one start edge; helper text uses the same edge as the field.
- Table: text left, numbers right, header aligned with its column.
- Toolbar: all controls share one height and baseline; actions group by function with a larger gap between groups.

## Mistakes
- Centre-aligned multi-line text and mixed alignments in one column.
- Cards of equal siblings with different internal padding, so content edges wobble.
- Near-misses: 14 vs 16 px offsets. A near-miss looks like a mistake; either align or make the difference obvious.
- Justified text (uneven word gaps; WCAG 1.4.8 AAA says users should be able to avoid it).
- Using colour to group items that sit far apart while a nearer unrelated item steals the group.

## Apply
1. Count distinct left edges inside a content region. Is it 3 or fewer (practice)?
2. Is any element within 1 to 3 px of another edge but not on it? Remove the near-miss.
3. Are numbers right-aligned with tabular figures?
4. Is the gap between groups at least 1.5 times the gap inside a group (practice)?
5. At 320 px, are each label and its field still adjacent?
6. Do controls in one row share height and baseline?
7. Does DOM order match the visual order where order carries meaning?

## Limits
"3 or fewer edges" and "1.5 times" are practice, not research. Right-to-left languages mirror the leading edge. Left-bias data come from left-to-right pages.

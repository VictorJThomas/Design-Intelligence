---json
{
 "id": "layout-visual-hierarchy",
 "title": "Visual hierarchy: focal points, reading patterns and information order",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "Hierarchy tells users where to look first and what comes next. Built from scale, contrast and grouping, tested by squinting and by counting competing focal points. Scanning patterns (F, layer-cake, spotted) depend on content structure; Z-pattern has no primary evidence found.",
 "directions": [],
 "patterns": ["hero", "article", "dashboard-overview"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  {"label": "NN/g - Visual Hierarchy in UX: Definition (2021-01-17)", "url": "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/", "tier": "primary"},
  {"label": "NN/g - F-Shaped Pattern of Reading on the Web (2017-11-12, reviewed 2026-08-19)", "url": "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/", "tier": "primary"},
  {"label": "NN/g - Text Scanning Patterns: Eyetracking Evidence (2019-08-25)", "url": "https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/", "tier": "primary"},
  {"label": "NN/g - Horizontal Attention Leans Left (2017-10-22)", "url": "https://www.nngroup.com/articles/horizontal-attention-leans-left/", "tier": "primary"},
  {"label": "NN/g - Scrolling and Attention (2018-04-15)", "url": "https://www.nngroup.com/articles/scrolling-and-attention/", "tier": "primary"},
  {"label": "NN/g - 5 Principles of Visual Design in UX (2020-03-01)", "url": "https://www.nngroup.com/articles/principles-visual-design/", "tier": "primary"}
 ],
 "updated": "2026-12-18"
}
---
## Claim
Hierarchy is an order of attention: one thing first, a few next, the rest on demand. Users come with a task and scan; if the order does not match the task, they search or leave. Design the order from user intent, then express it with size, contrast, grouping and position.

## Concepts
- **Focal point.** The element a squinting viewer names first. Aim for one per region. Several equal focal points compete; the user must read to choose.
- **Three levers (NN/g).** Colour and contrast, scale, and grouping (spacing, proximity, containers). Tight spacing links a heading to its content; generous space separates groups. Colour alone must not carry rank.
- **Information hierarchy.** What matters most to the task, then supporting facts, then metadata and rare actions. Decide this before styling. Position expresses it too: the primary region is larger and earlier in the DOM (`layout-composition-levels`).
- **Reading patterns depend on content, not on a law of the screen.** NN/g (2019) describes four: F (no subheads or bullets; first words of lines get most fixations), spotted (links, bold, numbers, lists draw jumps), layer-cake (clear subheadings; readers scan headings, then read the section they need) and commitment (high motivation; nearly everything is read). The F-pattern is the default for unformatted text and describes content areas, not navigation bars (NN/g 2017). So structure text to invite the layer-cake pattern: headings that carry meaning, front-loaded first words.
- **Left bias.** In a 2017 study (more than 120 participants, over 130,000 fixations on a 1920 x 1080 monitor), about 80% of fixations on general sites fell on the left half; 94% on search results pages. The 2010 figure was 69% on general pages. Place primary content and left edges of scan lines on the leading side in left-to-right languages.
- **Above the fold.** 2018: about 57% of viewing time above the fold, about 43% below, the second screenful about 17%. People scroll, but attention falls after the first screen. Put the orienting content first; do not cram.
- **Z-pattern, "golden triangle", "three-second rule".** No primary study found in the pages opened. Do not cite them as findings.

## Evidence
- NN/g visual hierarchy: the squint test shows whether the intended hierarchy is visible and notes that content (a strongly coloured image) can override the template.
- Observed, `anthropic-article`: the h2 is 26 px bold sans over 16.7 px serif body, and h2 has about 50 px above and 25 px below, so each heading attaches to the following text; the family change does the ranking, not a large size jump.
- Observed, `linear-changelog`: about 85 px above each 24 px subhead versus about 20 px between paragraphs, so subheads open sections (layer-cake structure).
- Observed, `github-issues-list`: 16 px weight-500 title, 12 px metadata line, right-side counter; the title is the only high-contrast text in each row.

## Examples
- Dashboard: one north-star metric larger than its peers (`ux-dashboards`, low confidence). Eight equal panels in `grafana-play` rank nothing (Observed).
- Article: title, image, standfirst, body. Subheads at 2:1 above-to-below spacing.

## Mistakes
- Two primary buttons in one view; two competing hero blocks.
- Weight spent on chrome (bright nav, loud toolbars) rather than content.
- Everything bold, or everything muted to 3:1 or less (see `principle-luminance-before-size`).
- Hiding rank in colour only.
- Assuming F or Z and ignoring task: a data table is read by column, not by F.

## Apply
1. Squint test: is the first thing you name the thing the task needs? Yes/no.
2. Count focal points per region. Exactly one? (practice: more than two competing is a fail).
3. Is there at most one primary action per region, and is it the highest-contrast control?
4. Do headings have more space above than below (at least 1.5x, practice)?
5. Is hierarchy still legible in greyscale?
6. Does the first screen (viewport at 390 and 1440 px) contain the answer to "where am I and what can I do"?
7. Do links and key terms in long text sit in headings, bold first words or lists (spotted and layer-cake triggers)?

## Limits
Eye-tracking studies are of text-heavy sites and tell where people look, not whether they succeed. They are 2006 to 2019 data on desktop-first designs; mobile behaviour differs. Thresholds marked practice are heuristics.

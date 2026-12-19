---json
{
  "id": "case-layout-linear",
  "title": "Linear: one 1280 px spine across home, docs, changelog and pricing",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Four signed-out Linear screens measured at 390, 834, 1440 and 1920 px. Marketing screens share a 1280 px centred text spine with wider 1320 and 1344 px boxes around it; docs swap the spine for a 280 px sidebar and a 1024 px content box. Changelog uses a 12-column grid with a 6-column text span that stays 6 columns at tablet width.",
  "directions": ["quiet"],
  "patterns": ["hero", "documentation", "pricing", "landing-section", "sidebar-navigation"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "Linear home (captured 2026-12-18)", "url": "https://linear.app/", "tier": "primary"},
    {"label": "Linear docs (captured 2026-12-18)", "url": "https://linear.app/docs", "tier": "primary"},
    {"label": "Linear changelog (captured 2026-12-18)", "url": "https://linear.app/changelog", "tier": "primary"},
    {"label": "Linear pricing (captured 2026-12-18)", "url": "https://linear.app/pricing", "tier": "primary"},
    {"label": "Reference entry: linear-home", "url": "internal:references/entries/linear-home.json", "tier": "internal"},
    {"label": "Reference entry: linear-docs", "url": "internal:references/entries/linear-docs.json", "tier": "internal"},
    {"label": "Reference entry: linear-changelog", "url": "internal:references/entries/linear-changelog.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
Linear's marketing screens hang their text on one 1280 px centred spine and let media and card rows run slightly wider (1320 and 1344 px), so the text edge is stable while the surfaces breathe. The docs screen drops the spine for an app-like sidebar plus a 1024 px content box. The changelog sets a 6-of-12-column text span that does not widen at tablet width, which leaves a wide empty strip. Numbers come from `layout.json` of each reference id (computed rects at one viewport each); Verified means a computed or delivered value, not an authored rule.

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| Home | https://linear.app/ | 2026-12-18 | 390, 834, 1440, 1920 (+ full page at 1440) | `linear-home` |
| Docs | https://linear.app/docs | 2026-12-18 | 390, 834, 1440, 1920 | `linear-docs` |
| Changelog | https://linear.app/changelog | 2026-12-18 | 390, 834, 1440, 1920 | `linear-changelog` |
| Pricing | https://linear.app/pricing | 2026-12-18 | 390, 834, 1440, 1920 | `linear-home`, state `pricing` |

## Evidence
**Page level.**
- Verified, home, changelog, pricing: the page header block is 1280 px wide at x 80 (1440) and x 320 (1920). Changelog and pricing both use the same class for it (`Jbvjba_root`), 213 and 187 px tall.
- Verified, home: the hero product frame is 1320 px (x 60 at 1440, x 300 at 1920); card sections are 1344 px (x 48 and x 288). Three nested widths are centred on one axis. Observed: the headline and logo start at about x 78 while the frame border starts at x 60, a 18 px step.
- Verified, docs: the nav is a fixed 280 px sidebar at x 0; the content box is 1024 px (x 348 at 1440, x 588 at 1920), with text inset 24 px to 976 px. Content is centred in the space right of the sidebar.
- Verified, pricing: plans sit in a 1344 px box at x 48 and four 336 px columns; the heading is at x 80. Observed: plan text starts at x 80 too, so the box is wider than the text spine and inner padding re-aligns the text.
- Observed: the docs screen starts with 112 px of space above the title; changelog and pricing start the title about 100 px under the nav.

**Section level.**
- Verified, changelog: each entry is a 12-column grid with 32 px gaps (columns 77.3 px at 1440). Date label sits in columns 1 to 3 (328 px), body starts at x 408. The body paragraph is 624 px at 1440 and 1920, which is exactly six columns plus five gaps. Columns 10 to 12 stay empty. Characters per line (canvas estimate from layout.json): about 70 at 1440.
- Verified, changelog at 834: columns 34.2 px, the body is 365 px, about 41 characters per line, with about 400 px of the 762 px container empty on the right.
- Verified, home: joined card rows are 894 plus 447 px (2:1) or 670.5 plus 670.5 px (1:1) with a 1 px gap, so cards read as one ruled surface.
- Verified, docs: four equal 242 px cards at 1440 with 16 px gaps.

**Component level.**
- Observed: pricing plans share one internal order (name, price, billing note, feature list, buttons); the Business plan alone has two buttons and the primary is filled.
- Observed: docs cards put a small icon at the top and keep roughly 60 percent of the card empty above the title, the entry's note; in this capture the empty area contains no image.
- Verified, pricing: a comparison table box 1344 px wide has a sticky header row (56 px at 1440, 48 px at 390).

**System level.**
- Verified, delivered CSS (docs): `@media` conditions `(max-width:640px)` 184, `(max-width:1024px)` 72, `(max-width:768px)` 58, `(max-width:1280px)` 22, `(min-width:1281px)` 3, `(min-width:1536px)` 2; `@container` 21; `display:grid` 133. The same set of breakpoints appears on changelog and home, so the pages share a stylesheet.
- Inferred: the shared header classes and breakpoints suggest one component library.

## Responsive
- Home: Observed grid columns 6 / 4 / 2 for the footer at 1440 / 834 / 390; cards 2:1 or 1:1 at 1440, two equal at 834, one at 390 edge to edge. The hero product frame stays at desktop size and is cropped at 390 (grid 887 px in a 390 px viewport).
- Docs: sidebar stays at 280 px at 834 (34 percent of the viewport) and cards drop from four to two (245 px each); at 390 the sidebar becomes a menu and cards become one column (342 px).
- Changelog: 12 columns at 834 and 1440; 4 columns at 390 with the date above the title. The date column is sticky at 834 and above.
- Pricing: four columns of 336 px at 1440, two of 389 px at 834 with a 64 px gap, one at 390.
- Not captured: widths between 834 and 1440. The numbers `1024` and `1280` in the delivered CSS suggest changes there; none was observed.

## Consistency
- Consistent, Verified: x 80 spine and 1280 px width on three marketing screens at both desktop widths; same nav height (72 to 73 px) on home, changelog and pricing.
- Intentional variation: docs use app chrome (sidebar plus 64 px top bar) because the task is lookup and navigation.
- Weak spots: 60, 78/80 and 48 px edges coexist on home (frame, text, card rows); text alignment relies on inner padding. The docs content width (1024) is a third number not used elsewhere.
- Weak spot: the changelog text span does not respond at tablet width.

## Apply
1. Choose one text spine width (1280 here) and let media boxes be a little wider, centred on the same axis.
2. When a box is wider than the text spine, pad it so the text edge still lands on the spine.
3. Give the page header a shared component so geometry matches across pages.
4. Use a column grid for editorial rows and state the span of the text column; widen the span when the viewport shrinks, so the text does not sit in a narrow strip next to empty space.
5. For documentation, keep a fixed sidebar and a capped content box centred in the remaining space.
6. Step card counts down by whole numbers (4, 2, 1) and gap with them; do not scale cards down at a fixed count.
7. Crop wide product imagery on phones rather than shrinking it.

## Limits
- Signed-out marketing and docs only; the product app was not captured.
- Full-page captures at 1440 showed lazy-loaded sections as dark empty frames (`layout-full-1440.png`), so below-the-fold imagery was not seen. Only the top screens are described as seen.
- Computed rects show the result at one viewport, not what the author wrote. Column spans are derived from widths: 624 = 6 columns plus 5 gaps matches, but the CSS was not read.
- Weakest claims: the shared stylesheet inference; the width of the empty changelog strip at 834 px (derived from the 762 px container).

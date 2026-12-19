---json
{
 "id": "layout-breakpoints",
 "title": "Breakpoints: find them in the content, name them from the vocabulary",
 "kind": "layout",
 "horizon": "recommendation",
 "summary": "A breakpoint is the width at which a composition stops working. Find it by widening a real layout until it breaks, then express it with the library's shared 640/768/1024/1280/1536 values or, for a component, a container query. Compares Primer, Carbon and Android classes.",
 "directions": [],
 "patterns": ["app-shell"],
 "stance": "adopt",
 "confidence": "medium",
 "sources": [
  { "label": "MDN, Responsive design (last modified 2026-11-30)", "url": "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design", "tier": "primary" },
  { "label": "Primer, Layout foundations", "url": "https://primer.style/foundations/layout", "tier": "primary" },
  { "label": "Carbon Design System, 2x Grid overview", "url": "https://carbondesignsystem.com/elements/2x-grid/overview/", "tier": "primary" },
  { "label": "Android Developers, Use window size classes", "url": "https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes", "tier": "primary" },
  { "label": "NN/g, Mobile-First Design: Think Beyond Mobile (2016-07-24)", "url": "https://www.nngroup.com/articles/mobile-first-not-mobile-only/", "tier": "primary" }
 ],
 "updated": "2026-12-18"
}
---
## Claim
A breakpoint is a fact about one composition, not about a device. Pick it where the layout stops working, and then align it to the nearest shared value so that the whole product changes at a small set of widths.

## Concepts
**Content-driven.** MDN says to change the design "at the point where the content starts to look bad" and to define breakpoints in relative units, not per device. Android states that its size classes are not for device-type logic and that the class can change while the app runs (split screen, folding, resizable windows). No published set of numbers is universal. Compared:

| System | Values | Basis |
|---|---|---|
| Primer | ranges narrow under 768, regular from 768, wide from 1400; breakpoints 320, 544, 768, 1012, 1280, 1400 px | Ranges set column count; breakpoints fine-tune and are not tied to `min-width` |
| Carbon | 320, 672, 1056, 1312, 1584 px | Grid columns 4, 8, 16, 16, 16 |
| Android window classes | 600, 840, 1200, 1600 dp (height: 480, 900) | Window size, width and height separately |
| This library | 640, 768, 1024, 1280, 1536 px | Shared vocabulary for viewport-level changes |

The sets disagree, so the library's numbers are a convention for consistency, not a measurement of devices.

**Procedure to find a breakpoint.**
1. Load the real content: the longest title, the largest number, a missing image, a long unbroken string.
2. Start at 320px. Make the narrowest arrangement work first.
3. Widen in small steps (drag the window or step by 10px). Stop at the first width where something is wrong: a line below the intended measure, a gap that is mostly empty, a control row that wraps awkwardly, two columns that could now fit side by side, or a card narrower than its minimum.
4. Write down the width and the reason. Do not choose a width because a device has it.
5. Ask whether a fluid fix removes the break: `minmax()`, `flex-wrap`, `clamp()`, `auto-fit`. If yes, no breakpoint.
6. If the break belongs to one component, not to the page, use a container query (`layout-container-queries`) and stop.
7. If it belongs to the page, move to the smallest library value at or above the width the wider arrangement needs. If none is near, keep the exact width, name it, and record the content reason beside it.
8. Repeat past 1536px to find the width cap (`layout-responsive-composition`, wide screens).
9. Re-test at 200% text size and 320px; reflow must still hold.

**How the library vocabulary maps.** 640: single column to a first side-by-side (two-column cards, inline form rows). 768: tablet portrait; shells decide between drawer and rail. 1024: persistent sidebar fits next to content. 1280: three-column or multi-panel arrangements. 1536: widen the cap or add columns. This mapping is practice, not a source; adjust to what the content measured.

**Mobile-first versus desktop-first** (cascade effects): `layout-responsive-composition`.

**Height.** Short landscape heights (Android's compact height under 480dp) are a second axis: drop sticky headers and full-height regions, not columns.

**Few breakpoints.** Each breakpoint multiplies the states to test. A product that changes everything at every value is harder to keep consistent than one that changes the shell at two values and lets components respond by container.

## Evidence
MDN, Primer, Carbon and Android pages above, read 2026-12-18. NN/g shows that porting one arrangement across sizes causes harm (hidden navigation on desktop). No study found that compares breakpoint sets by usability: practice, no study found.

## Examples
`lp-app-shell` shows the shell changing at the library values; `lp-card-collection` shows a component changing by container instead.

## Mistakes
- Choosing 375, 414 or 1366 because a device has that width.
- Using `max-width` queries in a mobile-first stylesheet, which cannot be reasoned about by reading order.
- Adding a breakpoint for a problem `flex-wrap` or `minmax()` solves.
- A new width for every component.
- Testing only at the listed values and never between them.

## Apply
1. Every viewport query uses a value from 640, 768, 1024, 1280, 1536, or has a recorded content reason. Yes or no.
2. The layout was swept from 320px up with worst-case content. Yes or no.
3. No component-level arrangement is controlled by a viewport query. Yes or no.
4. A fluid sizing fix was tried before the breakpoint was added. Yes or no.
5. Queries are written in one direction only (min-width). Yes or no.
6. The layout was checked between breakpoints (for example 700px and 1100px). Yes or no.
7. The layout was checked at a height under 480px. Yes or no.

## Limits
Library values are a convention. The procedure rests on MDN's description and on practice, not on a comparative study. Material 3's own pages were not readable here; Android's page states the mapping.

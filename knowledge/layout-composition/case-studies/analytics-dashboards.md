---json
{
  "id": "case-layout-analytics-dashboards",
  "title": "Analytics dashboards compared: Grafana Play, Plausible demo, Mercury demo",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Three live dashboards at 390, 834, 1440 and 1920 px: Grafana fills the viewport with a panel grid, Plausible caps one column at 1088 px, Mercury caps a 968 px column beside a 220 px sidebar. Each answers a different task. Grafana stacks every panel at 834 px, and Mercury clips its two-column grid at 834 px.",
  "directions": ["quiet", "fintech"],
  "patterns": ["dashboard-overview", "kpi-cards", "analytics", "app-shell", "sidebar-navigation"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "Grafana Play, Banking Executive Overview (captured 2026-12-18)", "url": "https://play.grafana.org/d/appenv-banking-exec-overview/banking-executive-overview", "tier": "primary"},
    {"label": "Plausible live demo (captured 2026-12-18)", "url": "https://plausible.io/plausible.io", "tier": "primary"},
    {"label": "Mercury demo dashboard (captured 2026-12-18)", "url": "https://demo.mercury.com/", "tier": "primary"},
    {"label": "Reference entry: grafana-play", "url": "internal:references/entries/grafana-play.json", "tier": "internal"},
    {"label": "Reference entry: plausible-live-demo", "url": "internal:references/entries/plausible-live-demo.json", "tier": "internal"},
    {"label": "Reference entry: mercury-demo", "url": "internal:references/entries/mercury-demo.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
Three dashboards choose three width policies from three tasks. Grafana: watch many panels at once, so use all the width and keep panel heights fixed. Plausible: read one site's traffic, so cap one column and put the chart first. Mercury: do banking tasks, so cap a centred column beside a sidebar. All three fail somewhere at 834 px or lower: Grafana drops the single-row comparison early, Mercury's grid is wider than the viewport. Numbers are from `layout.json` of each reference id, computed at one viewport each (Verified) or read from a capture (Observed).

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| Grafana Play, Banking Executive Overview | https://play.grafana.org/d/appenv-banking-exec-overview/banking-executive-overview | 2026-12-18 | 390, 834, 1024, 1440, 1920 | `grafana-play` |
| Plausible live demo | https://plausible.io/plausible.io | 2026-12-18 | 390, 834, 1440, 1920 | `plausible-live-demo` |
| Mercury demo, Home | https://demo.mercury.com/ (redirects to /dashboard) | 2026-12-18 | 390, 834, 1440, 1920 | `mercury-demo` |

The first run of Grafana and Mercury showed a loading state; both were recaptured with a 14 s wait.

## Evidence
**Page level.**
- Verified, Grafana: a nav container 320 px wide at x 0 on 1440 and 1920 (item rows 280 px), a fixed 48 px top bar, and a rounded content canvas from x 325, 1110 px wide at 1440 and 1590 px at 1920. No cap.
- Verified, Plausible: one column 1088 px wide at x 176 (1440) and x 416 (1920). Content is a single scroll with no sidebar and no sticky region. 834 px: 736 px at x 49. 390 px: 358 px at x 16.
- Verified, Mercury: a sticky 220 px sidebar from y 56 at 1440 and 1920, a 56 px demo banner, and a 968 px content column: x 339 at 1440, x 579 at 1920. Observed: the column is centred in the area right of the sidebar, leaving about 360 px blank on each side at 1920.
- Observed, Mercury at 1440: a fixed 463 by 576 px onboarding panel sits over the right card (Accounts) and the lower card. It hides about the right half of the Accounts card's amounts.

**Section level.**
- Observed, Grafana at 1440: a full-width text panel, a row of eight stat panels (about 118 px each), then three equal chart panels, all inside 710 px of vertical space. The whole dashboard is visible in one 900 px screen. At 1920 the same rows are about 178 px (stats) and 490 px (charts) wide with the same heights (about 180 and 295 px). Observed: stat titles are cut ("Money M...") at 1440 and full at 1920.
- Verified, Plausible: six KPIs in one row of a 1088 px card at 1440 and 1920; 2 by 3 at 834 and 390. The chart card is 396 px tall at every width, so the chart is wider, not taller, at 1920. List cards: two columns of 534 px at 1440 and a lower row of three 330 px columns.
- Verified, Mercury: two cards side by side (472 px each, 24 px gap) at 1440; the balance card carries a chart, the Accounts card a list.

**Component level.**
- Observed: Grafana stat tiles are filled with hue by value; Plausible's KPI strip is one card divided by vertical hairlines, the selected metric has a grey fill; Mercury figures use a smaller decimal part.
- Observed: all three put the time range or filter in a top row above the first block.

**System level.**
- Inferred, Grafana: the panel grid breaks on the panel area's width, not the viewport. At 834 px the viewport is above the delivered `(width>=769px)` query but all panels are stacked; the panel area is about 726 px (Verified) there and about 915 px at 1024 px (Observed), where panels are back in a row. The nav is a hamburger at 1024 and a docked rail at 1440; the delivered `(width>=1200px)` fits but was not tested between.
- Verified, Plausible: class names include `md:grid-cols-2` and `xl:grid-cols-3`, and the delivered widths are `min-width` 40rem, 48rem, 64rem, 80rem, 96rem and 1280 px: a utility-class system.
- Grafana's delivered stylesheet shows no container queries or grids (CSS is injected at runtime), so CSS counts from it say nothing.

## Responsive
- Grafana: at 834 px the nav is a hamburger and every stat and chart panel is one per row; a 40 px tool strip stays at the right. At 390 px the toolbar wraps onto two rows and the text panel's second line is clipped. Stat numerals grow with the panel. Observed cost: the eight-up comparison is gone and the page is 2817 px tall at 390.
- Plausible: the column shrinks, the KPI strip wraps to 2 by 3, the list cards stack at 390 (two columns at 834). The only element that does not change is the chart height (396 px).
- Mercury: at 834 px the sidebar is gone (hamburger) but the grid keeps its desktop tracks: two 452.5 px columns and a 24 px gap equal 929 px in a 787 px container in an 834 px viewport. Observed: the Accounts card is cut at the right edge and no horizontal scroll exists (page scroll width is 834). At 390 px it is one column: a Send money button plus More, then balance and Accounts, with a collapsed bar fixed at the bottom.
- Not observed: Grafana between 1024 and 1440; Plausible and Mercury between 834 and 1440.

## Consistency
- Within each dashboard: card radius, gaps (Grafana about 8 px, Plausible 20 px, Mercury 24 px) and the position of the time or filter row are constant across widths.
- Across: all three keep their primary block first (Grafana stats, Plausible chart, Mercury balance).
- Violations: Mercury's tablet grid; Grafana's clipped description at 390 px; Mercury's fixed overlay covering content at three widths.

## Apply
1. Pick the width policy from the task. Many panels compared at once: fill the width and fix heights. One metric story: cap a column and put the primary chart first.
2. If you cap, centre inside the free area and cap near 1000 px for a card dashboard.
3. Fix chart height, not aspect ratio, when width changes a lot; wider charts keep their legibility.
4. Break the panel grid on the panel container, not the viewport, when a sidebar sits beside it.
5. Do not keep a two-column grid whose tracks exceed the container. Use `minmax(0, 1fr)` tracks or stack.
6. Never place a fixed floating panel over content on the same screen.
7. Keep a KPI strip as one card with dividers; wrap it into 2 by 3 on narrow widths.
8. Truncated panel titles hide meaning; give titles a second line.

## Limits
- Demo data in all three; real data with long names or many series was not seen.
- Computed rects: result at one viewport. The Grafana grid library behaviour is a guess from three widths.
- Plausible and Mercury were not captured at 1024.
- Mercury's loading state delayed capture; if its overlay is a demo-only feature, ignore the overlay finding for real products.
- Weakest claims: the container-based breakpoint for Grafana; the blank-margin estimate for Mercury at 1920 (derived from 220, 968 and 1920 px).

---json
{
  "id": "case-layout-github",
  "title": "GitHub: one shell, four width policies (repo home, issues, pull request diff, releases)",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Four signed-out GitHub screens measured at 390, 834, 1440 and 1920 px. The header band is identical on all four; the content width policy is not: 1280 px centred on the viewport, 1280 px centred beside a 256 px sidebar, unbounded for diffs, and a 296 px sidebar for releases. At 834 px the fixed side regions starve the main column on three screens.",
  "directions": ["quiet"],
  "patterns": ["app-shell", "sidebar-navigation", "data-table", "review-approval", "detail-panel"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "GitHub repository home, react/react (captured 2026-12-18)", "url": "https://github.com/facebook/react", "tier": "primary"},
    {"label": "GitHub issues list, react/react (captured 2026-12-18)", "url": "https://github.com/facebook/react/issues", "tier": "primary"},
    {"label": "GitHub pull request files view (captured 2026-12-18)", "url": "https://github.com/facebook/react/pull/38666/files", "tier": "primary"},
    {"label": "GitHub releases, react/react (captured 2026-12-18)", "url": "https://github.com/facebook/react/releases", "tier": "primary"},
    {"label": "Reference entry: github-repo-home", "url": "internal:references/entries/github-repo-home.json", "tier": "internal"},
    {"label": "Reference entry: github-issues-list", "url": "internal:references/entries/github-issues-list.json", "tier": "internal"},
    {"label": "Reference entry: github-pull-diff", "url": "internal:references/entries/github-pull-diff.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
GitHub keeps one header band across screens and lets each screen choose its own content width from its task: a bounded column for reading and lists, no bound for code. The same system shows three weaknesses. The tab row and the content do not share a left edge. The side regions keep fixed widths at 834 px and starve the main column. The right-hand column of each issue row is reserved even when empty. Every number below is from `references/captures/<id>/layout.json` (computed rects at one viewport each), so what is called Verified is the delivered result, not the authored rule.

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| Repository home | https://github.com/facebook/react (redirected to react/react) | 2026-12-18 | 390, 834, 1440, 1920 | `github-repo-home` |
| Issues list | https://github.com/facebook/react/issues | 2026-12-18 | 390, 834, 1440, 1920 | `github-issues-list` |
| Pull request, files changed | https://github.com/facebook/react/pull/38666/files | 2026-12-18 | 390, 834, 1440, 1920 | `github-pull-diff` |
| Releases | https://github.com/facebook/react/releases | 2026-12-18 | 390, 834, 1440, 1920 (1920 not opened, numbers only) | `github-repo-home`, state `releases` |

## Evidence
**Page level.**
- Verified: the global bar is 52 px tall at 390 and 834 and 68 px at 1440 and 1920. The repo header (breadcrumb plus tab row) is 100 px tall at all four widths and spans the full viewport.
- Verified, repo home: the page header and body sit in a 1280 px box, left edge 80 px at 1440 and 320 px at 1920. Inside it the list is 904 px (x 112) and the About column 328 px (x 1032) at 1440; both keep those widths at 1920.
- Verified, issues: a sticky 256 px sidebar at x 0 on all three wider widths. The list stack is 1136 px at 1440 (x 280) and 1280 px at 1920 (x 448). 1280 is the same cap as repo home, but it is centred in the space right of the sidebar, so content starts 96 px further right than on repo home at 1920.
- Verified, pull request: a grid of file tree plus diff with no cap. At 1440 it is 1376 px wide at x 32 (tree 296, diff 1048); at 1920 it is 1856 px (tree 296, diff 1528).
- Verified, releases: a sticky 296 px sidebar (256 px on issues), content 1144 px at 1440.
- Observed: the diff at 1920 px shows code lines ending near x 950 inside a 1528 px card. About 40 percent of the card is empty green. Width serves side-by-side diffs and long lines, but a unified diff of short lines wastes it.
- Observed: the repo tab row and breadcrumb start at about x 22 at every width, including 1920, where repo-home content starts at x 352. The header band spans the viewport and its inner row is not tied to the content box.

**Section level.**
- Verified: the issues list is a grid per row with columns `0 / 32 / title / 220 / 0` px. The title track is 866 px at 1440 and 1010 px at 1920, and 260 px at 834. The 220 px track stays even when the row has no content in it.
- Observed: at 834 px titles wrap to four to six lines and the author line splits in two. At 1440 the same titles use one or two lines.
- Observed, repo home: the commit bar and file rows are one bordered card. Commit text truncates with an ellipsis. At 834 px the card is 538 px wide and truncation cuts messages after about 25 characters.
- Verified, pull request: four elements are `position: sticky` (discussion header, toolbar, file tree, each file header). The stacked height while scrolled was not measured.

**Component level.**
- Observed: list rows are one rhythm. The repo home file rows are about 41 px apart; issue rows are 65 to 90 px and grow with the title.
- Observed: the green Code button on repo home and New issue on issues are the only filled green controls on their screens.

**System level.**
- Verified, from delivered CSS: 2.6 MB of CSS on repo home with `@container` 23, `subgrid` 11, `display:grid` 118 and `display:flex` 807. Most used width conditions: `(width>=768px)` 112, `(width>=48rem)` 80, `(width>=1012px)` 62, `(width>=544px)` 59, `(width>=1280px)` 29. Container queries and subgrid are present but which element uses them was not traced.

## Responsive
- Observed: at 390 px every side region goes: issues sidebar and most tabs move behind a More menu, repo home About moves above the file list, the diff file tree disappears and a Jump to menu replaces it, releases sidebar becomes an icon beside the title.
- Observed: at 834 px all of those side regions are back. The viewport is 834 px and the sidebar takes 256 px (31 percent) on issues, 296 px (35 percent) on releases, 256 px of the diff grid on pull requests, 264 px (32 percent) of repo home.
- Inferred: the 390 to 834 flip is the `(width>=768px)` or `(width>=48rem)` query. Nothing between 768 and 834 was captured, so this is not tested.
- Not observed: any width between 834 and 1440. The 1012 px query (62 uses) may change the About column from 264 px to 328 px; this is a guess from the two widths measured.
- Observed failure: at 834 px the main column is too narrow for the content that was designed for it. Issue titles wrap heavily, diff code wraps inside a 498 px column (the 1440 diff is 1048 px) and commit messages truncate.

## Consistency
- Consistent, Verified: header band height (100 px) and tab row at all widths and screens; sticky left sidebar position (x 0, y 168).
- Varies by task: content width policy (centred 1280, centred beside sidebar, unbounded). Reasonable for the first two; the third gives long measure.
- Violations: left edge of content differs on each screen at 1440 (112, 280, 32 and 320 px); sidebar width differs between issues (256) and releases (296) for the same kind of region; the tab row does not follow the content box.
- Rule of thumb for a reviewer: one cap value (1280) is reused; one centring rule is not.

## Apply
1. Allocate content width by task: bound it for reading and lists, leave it open only when the content is intrinsically wide (code, tables).
2. Even then, set a maximum for the readable part (a unified-diff line, a prose column), or let a second panel use the free space.
3. Collapse side regions before the main column would wrap its primary text. GitHub did not at 834 px.
4. Do not reserve a fixed track for optional content. Let the track be `auto` or hide it when empty.
5. Align the navigation band and the content box to the same left edge, or state in the design that they differ.
6. Reuse one side-region width for the same role (navigation sidebar), not 256 and 296.
7. Test the tablet width, not only a phone and a desktop.

## Limits
- One public repository, signed out. A signed-in layout was not captured.
- Computed rects prove result at one viewport, not authored rule; the 220 px track might be `minmax` or a fixed value.
- Widths between 834 and 1440, and above 1920, were not captured.
- Sticky behaviour was read from computed position only; no scroll was captured.
- Releases at 1920 px was measured but not opened as an image.
- Weakest claim: the 1012 px effect on the About column.

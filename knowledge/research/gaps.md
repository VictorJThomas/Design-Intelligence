---json
{
 "updated": "2026-12-18",
 "directions": [],
 "patterns": [],
 "id": "research-gaps",
 "title": "Research gaps and what would close them",
 "kind": "research-source",
 "horizon": "gap",
 "summary": "Every gap declared by the 2027 report or found while reading it, with the evidence that would close each. Check here before treating a missing fact as unknowable or as settled.",
 "stance": "n/a",
 "confidence": "high",
 "sources": [
  {
   "label": "2027 UI/UX Design Trends report (AI-generated, supplied by owner)",
   "url": "internal:knowledge/research/private/2027-uiux-report.md",
   "tier": "internal"
  },
  {
   "label": "Source record for the 2027 UI/UX report",
   "url": "internal:knowledge/research/sources/2027-uiux-report.md",
   "tier": "internal"
  }
 ]
}
---
# Research gaps

Declared means the report says so itself. Found means we found it while tracing the footnotes. Confidence on this file means the gap is real in this corpus as of 2026-12-16 (G20 and later: 2026-12-18).

| id | origin | gap | evidence that closes it |
| --- | --- | --- | --- |
| G1 | declared | Screen-level UI specs and tokens for Ramp, Mercury and Superhuman. | Production-app captures with measured computed styles, stored in references/entries/ with evidenceType production-app. |
| G2 | declared | Direct captures from Mobbin, Behance, Godly, Land-book, Httpster. | Licensed or first-hand captures of each, or an explicit decision that galleries are out of scope (they are concept or showcase evidence at best). |
| G3 | declared | Controlled usability benchmark: bento grids versus tables or single-column flows. | A published task-time or error-rate study with at least two layouts and the same tasks. |
| G4 | found | No first-hand app-interior measurements for any case-study product. The report's figures come from marketing pages and community extractions. | Authenticated or demo-workspace captures with computed styles, per product, dated. |
| G5 | found | No primary source for the DTCG v2025.10 release date, scope or the 24-organization claim. | The Design Tokens Community Group's own published specification and release notes. |
| G6 | found | Underlying survey for 84% token adoption (about 300 professionals) and the 25% / 28% company outcomes. | The original survey or company write-ups, with sample method. |
| G7 | found | The specific Smashing articles behind Murphy (about 1,000 agent runs), De Ruyte (corner-shape) and Sheen (fluid adaptation). | Article URLs, and for Murphy the run design and pass rates. |
| G8 | found | Browser support and spec status of CSS corner-shape. | A compatibility table from a browser vendor or the CSS Working Group, dated. |
| G9 | found | No numbers for undo window, optimistic-update rollback, or latency targets. | Primary research or product docs giving durations, and our own usability tests. |
| G10 | found | Theme-flash claim rests on one blog (The Kitbase). No test of the pre-paint script across frameworks. | A reproducible test in this repo: throttled load, dark preference, frame capture. |
| G11 | found | Cmd+K as a baseline B2B expectation is asserted by one agency blog. | Usage data or a study of palette discovery and use by non-power users. |
| G12 | found | Real-time generative UI has only an NN/g analysis; no user study of muscle memory loss. | A longitudinal or comparative study of adaptive versus stable layouts. |
| G13 | found | Intent-based agentic ERP/CRM with provenance is sourced to one opinion piece. | Shipped examples with visible provenance UI, or vendor documentation. |
| G14 | found | Cursor's diff-review pattern has no Cursor source in the report. | Product docs or first-hand captures of the diff and accept/reject flow. |
| G15 | found | Linear live values (44px, -0.44px, 590) contradict the report (72px, -1.584px, 510). | Dated, versioned captures across page types; record which surface each value belongs to. |
| G16 | found | EU Accessibility Act: which WCAG version is the legal baseline is unverified. | The EN 301 549 text and the Act's implementing guidance. |
| G17 | found | No accessibility testing of the studied products (contrast, focus, target size). | Axe plus manual audits of the captures, recorded in each reference entry. |
| G18 | found | No study on dark versus light theme readability or conversion; the report's off-black ranges are aesthetic claims. | Controlled readability data or a first-party statement from a studied product. |
| G19 | found | Mobile checkout claim (higher abandonment) lacks figures in the report. | Baymard's mobile findings read directly, with numbers. |
| G20 | found | No primary evidence for the Z-pattern, golden ratio, rule of thirds or any whitespace percentage as layout rules. | An eye-tracking or task study that names the layout and the measure. |
| G21 | found | No controlled study of split screens, overlap or density against plain layouts (extends G3). | A task-time or error-rate comparison on the same content. |
| G22 | found | Layout thresholds are practice only: spacing ratio between groups, number of left edges, width tiers, radii, rule count. | Perception or task data for each threshold, or our own usability tests. |
| G23 | found | Every layout measurement was made in Chromium 160 only. Grid, Flexbox, container query and viewport unit claims are unmeasured in Firefox and WebKit, and on a phone with a moving toolbar. | `pnpm layout:check -- --browser firefox` and `webkit` runs plus a real-device pass. |
| G24 | found | Release versions and Baseline date of grid lanes (masonry) in Safari and Firefox. | Dated vendor release notes or compatibility data. |
| G25 | found | No study that subgrid alignment inside cards improves scanning. | A comparison with aligned and unaligned card parts. |
| G26 | found | No primary source for the flex-basis plus grow 999 sidebar, for multi-column layout with `break-inside`, or for screen-reader behaviour with `order`. | Specification text read directly, and a screen-reader test. |
| G27 | found | Cost of nested container queries is unpublished; no container query guidance was found in Carbon or Primer. | Vendor benchmarks, or a measured test in this repo. |
| G28 | found | No study compares stacked-card tables with scrolling tables on phones, or visible-only navigation on phones. | A task study of each on small screens. |
| G29 | found | The cost of layout drift and the effect of lint or composition APIs on it are unmeasured; whether products enable the stricter lint presets was not observed. | Before and after drift counts in a real codebase. |
| G30 | found | Layout pages that could not be read: Apple HIG layout, Material 3 layout (404), Polaris breakpoints, Atlassian primitives, Spectrum style macro. | The pages read directly, with dates. |
| G31 | found | No reference shows grouped form sections, validation errors, a stacked or destructive action group, an avatar row with a trailing action, or a stretched-link card. Those `lp-` patterns are practice. | Captures of real forms and settings screens, with the states opened. |
| G32 | found | No screen-reader test of the side panel, dialog body and toolbar examples; toolbar arrow keys were not tested. | An NVDA and VoiceOver pass, plus a keyboard script. |
| G33 | found | Product case studies lack captures between 834 and 1440px (except Grafana at 1024), signed-in GitHub and Linear screens, and scrolled sticky states. | Captures at 1024 and 1280, with a scrolled state and an account the owner has. |
| G34 | found | The sticky stack on short phones and the nav bar and side panel inside a nested narrow frame are untested. | Example checks at 640px height and inside a 24rem frame. |
| G35 | found | No layout pattern covers chip or tag lists, and multi-column text rests on one measurement. | A runnable example for each, with a real reference. |
| G36 | found | No rendered Polaris or Atlassian screen, and no source for the Polaris web components. Those claims rest on archived source, npm builds and documentation text. | Captures of an embedded Shopify app and a Jira screen, from an account the owner has. |
| G37 | found | Some catalog patterns have no matching reference: margin notes, an equal-width sign-in split with a sticky half, a three-pane inbox with an inspector, a pinned pager inside a scrolling region, uniform frames for user photos. They rest on our own examples. | Captures of each; a comparison of sticky-first-column scrolling with stacked cards. |

## How to close one
1. Gather the evidence named in the last column; prefer first-hand captures in references/entries/.
2. Write or update the knowledge file the gap affected and raise its confidence only as far as the weakest load-bearing source allows (see `research-taxonomy`).
3. Delete the row here and note the closing file id in the commit message.

## Priority
G4, G10 and G15 affect the most files. G3 and G12 change recommendations (bento, generative UI) if the evidence turns out against them.

For layout guidance, G23 is the cheapest to close and affects the most files.

---json
{
 "updated": "2026-12-16",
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

Declared means the report says so itself. Found means we found it while tracing the footnotes. Confidence on this file means the gap is real in this corpus as of 2026-12-16.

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

## How to close one
1. Gather the evidence named in the last column; prefer first-hand captures in references/entries/.
2. Write or update the knowledge file the gap affected and raise its confidence only as far as the weakest load-bearing source allows (see `research-taxonomy`).
3. Delete the row here and note the closing file id in the commit message.

## Priority
G4, G10 and G15 affect the most files. G3 and G12 change recommendations (bento, generative UI) if the evidence turns out against them.

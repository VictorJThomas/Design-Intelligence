---json
{
  "id": "case-layout-marketing-pages",
  "title": "Marketing home pages compared: Stripe, Vercel, Linear",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Three product home pages at 390, 834, 1440 and 1920 px. Stripe boxes text in a 1232 px spine between rules, Vercel spreads a three-column hero across a 1400 px box and stacks it by 834 px, Linear hangs a left headline above a 1320 px product frame. Their section gaps are 64 to 80 px, 256 px and mixed. Each hero model is tied to what the page shows first.",
  "directions": ["quiet", "editorial"],
  "patterns": ["hero", "landing-section", "bento-grid", "footer"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "Stripe home (captured 2026-12-18)", "url": "https://stripe.com/", "tier": "primary"},
    {"label": "Vercel home (captured 2026-12-18)", "url": "https://vercel.com/", "tier": "primary"},
    {"label": "Linear home (captured 2026-12-18)", "url": "https://linear.app/", "tier": "primary"},
    {"label": "Reference entry: stripe-home", "url": "internal:references/entries/stripe-home.json", "tier": "internal"},
    {"label": "Reference entry: vercel-home", "url": "internal:references/entries/vercel-home.json", "tier": "internal"},
    {"label": "Reference entry: linear-home", "url": "internal:references/entries/linear-home.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
A marketing home page decides three things: how wide the text spine is, what the hero shows beside the headline, and how much space separates sections. Stripe chooses a narrow, boxed spine and one huge headline over decoration. Vercel chooses a wide three-column hero and very large section gaps. Linear chooses a short left headline over a wide product rendering. Numbers come from `layout.json` (computed rects at one viewport each, Verified) or from captures (Observed).

## Screens
| Page | URL | Date | Viewports | Reference id |
|---|---|---|---|---|
| Stripe home | https://stripe.com/ | 2026-12-18 | 390, 834, 1440, 1920 (+ full page at 1440) | `stripe-home` |
| Vercel home | https://vercel.com/ | 2026-12-18 | 390, 834, 1440, 1920 (+ full page at 1440) | `vercel-home` |
| Linear home | https://linear.app/ | 2026-12-18 | 390, 834, 1440, 1920 (+ full page at 1440) | `linear-home` |

## Evidence
**Page level.**
- Verified, Stripe: nav 1262 px at x 89 (1440) and x 329 (1920); content box 1266 px at x 87 and x 327; inner sections 1232 px at x 104 and x 344. Observed: two faint vertical rules mark the 1266 px box, and the hero headline is indented to about x 208, 104 px inside the section edge.
- Verified, Vercel: sticky 64 px header; content box 1392 px at x 24 (1440) and 1400 px at x 260 (1920). Inferred: a 1400 px cap with a 24 px gutter, since 1440 minus 48 is 1392.
- Verified, Linear: text spine 1280 px (x 80 and x 320), product frame 1320 px (x 60 and x 300), card sections 1344 px (x 48 and x 288). Observed: a white announcement strip sits above a dark page inset 8 px.

**Section level.**
- Observed, hero models at 1440: Stripe is one left text block (headline about 920 px wide, four lines) with a gradient ribbon crossing it; Vercel is three columns (headline at x 24 about 350 px wide, a centred mark, three short lines at x 1060); Linear is a two-line left headline about 510 px wide, two buttons, a status pill at the right, then a product frame from y 553.
- Observed, Stripe: the ribbon passes behind headline words ("your revenue", "business banking", "and"), where text and colour compete at 1440 and 834 px.
- Verified, section gaps: Stripe uses flex gaps of 64 and 80 px between blocks at 1440 (48 and 56 at 834; 40 and 48 at 390). Vercel uses 256 px between its big blocks at 834, 1440 and 1920 and 80 px at 390. Linear's gaps were not measured on the full page: below-the-fold sections did not render in the full-page capture.
- Verified, Vercel: a 12-column grid with 24 px gaps holds the logo row (94 px columns at 1440, 6 columns of 111 px at 834, 4 columns of 67.5 px at 390).
- Observed: Stripe's tile section below the hero reads as a bento of a wide pair over three equal tiles, according to the full-page capture; individual tile widths were not measured.

**Component level.**
- Observed: all three put one filled button first and one outlined second. At 390 Stripe and Vercel stack them full width; Linear keeps them inline.
- Observed: Stripe's headline mixes dark and grey-blue text in one sentence block to set hierarchy by colour, not size.

**System level.**
- Verified, delivered CSS: Stripe 606 KB, `@media` `(min-width: 640px)` 222, `(min-width: 940px)` 130, `(min-width: 1264px)` 4; `@container` 15. Vercel 1.2 MB with `@container` 249, `clamp(` 114, `(max-width:960px)` 56, `(max-width:600px)` 47. Linear: `(max-width:640px)` 229, `(max-width:1024px)` 98, `(max-width:768px)` 69 and `@container` 6.
- Inferred: Vercel composes mostly with container queries, since 249 rules exist and viewport queries are fewer than on the others; which elements use them was not traced.

## Responsive
- Stripe: 834 px keeps the left-aligned headline with a smaller size (four lines, still crossing the ribbon); 390 px cuts the headline to two lines, stacks buttons, crops the ribbon and turns the logo row into a scroller. Delivered breakpoints: 640 and 940 px.
- Vercel: at 834 the hero becomes a centred stack (mark above, headline, one mono line, buttons); at 1440 it is three columns. Both are Observed. The change lies between 834 and 1440 and was not pinned. At 390 buttons stack full width.
- Linear: the nav collapses to a menu at 834 and below; the product frame is scaled down at 834 (its inner text is about 8 px, unreadable: Observed) and cropped on the right at 390 with the desktop layout kept (Verified: the frame grid is 887 px wide in a 390 px viewport).
- Verified, Linear: cards go 2:1, 1:1, two equal at 834, then one at 390.
- Not observed: 1024 px and 1280 px on any page.

## Consistency
- Within each page: Stripe's left edges are 104 px (51 elements) and 208 px for hero; Vercel's content edge is 24 px at 1440 and 260 px at 1920 (5 and 5 elements); Linear's text starts at x 78 to 80 while boxes start at 60 and 48. All three therefore have at least two edges, which is normal for a hero versus sections.
- Weak spots: Stripe's ribbon over text; Linear's illegible scaled frame at 834; Vercel's blank lower part in the full-page capture (not a design fault, a capture limit).

## Apply
1. Choose the spine first (1232, 1280 or 1400 px). Put text on it, and let media exceed it by at most 40 to 60 px on each side.
2. Pick the hero model from content: a long statement needs a wide text block (Stripe), a short brand line can sit in a three-column stage (Vercel), a product claim needs a product frame (Linear).
3. Do not let decoration cross text. If it must, test contrast where it crosses.
4. Set a gap scale per page (64 and 80, or 256) and keep it; compress it on mobile by about half or more (Stripe 80 to 48, Vercel 256 to 80).
5. Collapse a three-column hero to a stack, with the mark first, below a tablet width.
6. Do not scale a product screenshot to fit; crop it (390 px) or keep it large.
7. Stack buttons full width at phone width.
8. Check each page at 834 px; two of three show a weakness there.

## Limits
- Top screens only. The full-page captures at 1440 px showed Vercel below about 1250 px and Linear's dark sections as empty frames: lazy content did not render, so those parts were not seen.
- Pages are sales pages; the embedded product imagery is promotional.
- Computed rects: result at one viewport. Caps (1232, 1400) are inferred from two widths.
- Not captured: 1024 px, 1280 px, signed-in states.
- Weakest claims: the Vercel container-query inference; Stripe tile widths.

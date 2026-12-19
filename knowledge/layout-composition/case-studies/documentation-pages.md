---json
{
  "id": "case-layout-documentation-pages",
  "title": "Documentation pages compared: Stripe, Supabase, Geist and Resend (shell, reading measure, side column)",
  "kind": "case-study",
  "horizon": "observed",
  "summary": "Four developer-documentation products measured on two pages each at 390, 834, 1440 and 1920 px. Three build the shell with Flexbox and use Grid only inside content; Geist builds it with a two-track Grid. Stripe lets the reading column grow without bound, Resend fixes it at 576 px, Geist at a 960 px content track, and Supabase at about 731 px. All four drop the left navigation by 834 px.",
  "directions": [],
  "patterns": ["documentation", "code-display", "article"],
  "stance": "n/a",
  "confidence": "medium",
  "sources": [
    {"label": "Stripe Docs, Payments (captured 2026-12-18)", "url": "https://docs.stripe.com/payments", "tier": "primary"},
    {"label": "Stripe API reference, Customers (captured 2026-12-18)", "url": "https://docs.stripe.com/api/customers", "tier": "primary"},
    {"label": "Supabase Docs home (captured 2026-12-18)", "url": "https://supabase.com/docs", "tier": "primary"},
    {"label": "Supabase Docs, Database overview (page shows Updated Nov 18, 2026; captured 2026-12-18)", "url": "https://supabase.com/docs/guides/database/overview", "tier": "primary"},
    {"label": "Vercel Geist, Typography (captured 2026-12-18)", "url": "https://vercel.com/geist/typography", "tier": "primary"},
    {"label": "Vercel Geist, Button (captured 2026-12-18)", "url": "https://vercel.com/geist/button", "tier": "primary"},
    {"label": "Resend Docs, Introduction (captured 2026-12-18)", "url": "https://resend.com/docs/introduction", "tier": "primary"},
    {"label": "Resend API reference, Send Email (captured 2026-12-18)", "url": "https://resend.com/docs/api-reference/emails/send-email", "tier": "primary"},
    {"label": "Reference entries: stripe-docs-payments, supabase-docs, geist-typography, resend-docs", "url": "internal:references/entries/stripe-docs-payments.json", "tier": "internal"}
  ],
  "updated": "2026-12-18"
}
---
## Claim
A documentation page is a reading column with a navigation on one side and, sometimes, a code or contents column on the other. The four products differ on three decisions that matter: how wide the reading column may become, which element owns the leftover space, and what the right-hand column does when space runs out. Measured: Stripe lets text run to about 100 characters per line at 1920 px and keeps growing; the other three stop growing, though Geist stops at about 105 characters, which is no shorter. Three of four use Flex for the shell, which contradicts "Grid for pages"; Geist is the exception.

## Screens
Each product has two pages, all at 390, 834, 1440 and 1920 px, signed out. Reference ids hold the captures; the state names are in `layout.json`.

| Product | Page | URL | Date | Reference id and state |
|---|---|---|---|---|
| Stripe | Payments overview | https://docs.stripe.com/payments | 2026-12-18 | `stripe-docs-payments`, `docs-home` |
| Stripe | API reference, Customers | https://docs.stripe.com/api/customers | 2026-12-18 | `stripe-docs-payments`, `api-reference` |
| Supabase | Docs home | https://supabase.com/docs | 2026-12-18 | `supabase-docs`, `docs-home` |
| Supabase | Database overview | https://supabase.com/docs/guides/database/overview | 2026-12-18 | `supabase-docs`, `guide-article` |
| Geist | Typography | https://vercel.com/geist/typography | 2026-12-18 | `geist-typography`, `typography` |
| Geist | Button | https://vercel.com/geist/button | 2026-12-18 | `geist-typography`, `button` |
| Resend | Introduction | https://resend.com/docs/introduction | 2026-12-18 | `resend-docs`, `docs-home` |
| Resend | Send Email (API) | https://resend.com/docs/api-reference/emails/send-email | 2026-12-18 | `resend-docs`, `api-reference` |

Opened PNGs: Stripe API at all four widths and Payments at 1440; Supabase Database overview at 390, 1440, 1920 and Docs home at 1440 and 834; Geist Typography at all four widths and Button at 1440; Resend Send Email at 390, 1440, 1920 and Introduction at 1440 and 834. Everything else is cited from `layout.json` numbers only and is marked "(numbers only)". No page showed a bot check, login wall or cookie wall.

## Evidence
Labels: **Verified (computed)** is a computed style read from the live DOM at one viewport (the result, not the authored rule, brief rule 6). **Verified (CSS)** is a count in the delivered stylesheet. Characters per line are the probe's estimate from width and font size.

### Page level: the shell
| | Stripe | Supabase | Geist | Resend |
|---|---|---|---|---|
| Shell model at 1440 | flex row inside flex column (Verified, computed) | flex row inside flex column (Verified, computed) | `main` is grid `260px 960px` (Verified, computed) | flex row; fixed 264 px sidebar (Verified, computed) |
| Left navigation | 280 px wide at 1440 and 1920; gone at 834 and 390 (Observed) | 280 px sticky at 1440 and 1920; gone at 834 (Docs home image) and 390 (Observed) | 260 px sticky; gone at 834 and 390 (Observed) | 264 px fixed; gone at 834 and 390, replaced by a header row and menu (Observed) |
| Page width policy | fills the viewport (content 1048 px at 1440, 1428 px at 1920, API page) | fills the viewport (main 880 at 1440, 1360 at 1920) | centred 1220 px block (x=103 at 1440, x=343 at 1920; Observed) | fills the viewport inside an inset card, 8 px margin (Observed) |
| Top bar height | 56 px at 1440 on the API page; two rows on Payments (nav row from y=56 to 112) | 56 px | 65 px | 56 px at 1440, 112 px at 834 and 390 (Verified, computed) |

- **Contradiction.** Stripe, Supabase and Resend lay the page out with Flexbox: a left panel of fixed width next to one region that takes the rest. Geist alone uses a two-track Grid. The usual advice ("Grid for pages") describes one of four. **Inferred:** a sidebar plus one flexible region is a one-axis job, so Flex is enough; Geist needs Grid because its header, sidebar and content share a bordered frame. This rests on computed styles in the captures; none of the four was read in source.
- **Same element, two models (Geist).** At 390 px the `main.sidebar` element is a flex column 392 px wide; at 1440 it is a grid with two tracks (computed, both). The class name `sidebar` is the same, so the model changes with the viewport.

### Section level: the reading column and its measure
| Product | Reading column | Estimated chars per line | Observed |
|---|---|---|---|
| Stripe, Payments | 497 px at 1440 (intro paragraph, 16 px text), 322 px at 390 | 63 at 1440, 41 at 390 | the content block is 1049 px, text stays narrower than the block |
| Stripe, API | left column 693 px at 1920 (14 px text), 778 px at 834, 334 px at 390 | 100, 113, 48 | single-column at 834 gives the longest lines |
| Supabase | 720 px at 1440, 731 px at 834 and 1920 (15 px text) | 88, 90, 90 | grows to about 731 px and stops; at 1920 the 12-column wrapper is 992 px wide but the paragraphs stay at 731 |
| Geist | 862 px at 1440 (16 px text) | 105 | longest line of the four at desktop widths; the track is fixed so it is the same at 1920 |
| Resend, Intro | 576 px at 834, 1440 and 1920 | not computed by the probe (numbers only) | the same 576 px column at every width above 834 |

- **Stripe fluid gap (Observed, Verified computed).** The row gap between the text column and the code column of one API section is 9.75 px at 390, 20.85 px at 834, 36 px at 1440 and 48 px at 1920, with a fixed 28 px then 42 px column gap. Non-round values mean the vertical gap scales continuously (**Inferred:** `clamp()` or a viewport unit; the stylesheet has 3 `clamp(` occurrences). Stripe's dominant width media are `(max-width: 1000px)` ×15 and `(min-width: 1000px)` ×7 (Verified, CSS), so the navigation and the two-column API section likely change near 1000 px (Inferred).
- **Supabase 12-column grid (Verified, computed).** The article wrapper is `grid-cols-12` with a 16 px gap, 12 tracks of 45.3 px at 1440, 68 px at 1920, 13.8 px at 390 (class names and computed tracks). Content picks spans; the 13.8 px tracks at 390 mean the grid keeps 12 tracks and does not collapse (**Inferred:** content then spans all 12).

### Component level: the side column
- **Stripe API, two-column grid.** `ApiSectionGrid` is `display: grid` with two equal tracks, 503 + 503 px at 1440 and 693 + 693 px at 1920 (computed). Below about 1000 px it has one track and the "aside" (endpoint list or JSON example) stays `position: sticky` in the flow, so it sits between text blocks on small screens (Observed at 390 and 834).
- **Resend, flex with fixed aside.** A flex row with gap 48 px holds the article and a fixed-width aside. On the Introduction page the aside is 304 px ("On this page") and the article 576 px; on Send Email it is a 448 px code panel and the article shrinks to 486 px at 1440 but stays 576 px at 1920 (computed, Observed). So the article gives up 90 px when the code panel needs room, and the aside never shrinks.
- **Supabase, contents column.** A 280 px right column (x=1160 to 1440) holds a video card, page contents and feedback links at 1440; at 1920 it is still 280 px and main grows to 1360 px (Observed and computed).
- **Resend cards.** `columns prose` is a grid of three tracks of 181.33 px at 834 and 1440, one track at 390 (computed). They step from 3 tracks to 1 between 834 and 390 px (computed), with no two-track step in the sizes captured.

### System level
- **Breakpoints (Verified, CSS).** Supabase uses Tailwind's rem steps: 40, 48, 64 and 80 rem (640, 768, 1024, 1280 px at a 16 px root; the first four of this library's five). Resend uses `width>=` range syntax at 640, 768, 1024 and 1280 px. Geist uses 401, 601 and 961 px (its own). Stripe uses 750, 800, 850, 1000, 1024 px and more. Only Supabase and Resend share the library's vocabulary.
- **Container queries (Verified, CSS).** `@container` occurrences: Supabase 17, Geist 10, Resend 10, Stripe 6. **Observed:** Geist's content wrapper is `container-type: inline-size` (computed). **Not established:** which rules use them for layout.
- **Overlay on content (Observed).** Resend's "Ask a question" bar is fixed above the page bottom and covers part of the last visible card at 390, 834 and 1440 (images). Supabase's feedback links and Stripe's tabs do not.
- **Page overflow.** 31 of the 32 captured states fit the viewport (`scrollsHorizontally` false). **Observed and Verified (computed):** Supabase Docs home at 834 px overflows by 3 px (scrollWidth 837, clientWidth 834): the 3-column framework grid pushes the "RedwoodJS" and "TanStack Start" cells to the right edge, one element ends at x=837. This is a content-width guard missing at the tablet width, where the left navigation has just gone. Geist at 390 clips its "Heading 72" specimen at the right edge instead of scrolling.

## Responsive
- All four remove the left navigation between 834 and 1440 px and put it behind a menu or a top selector (Stripe shows a "CUSTOMERS" selector bar at 390 and 834). Below that, the article gets 24 px side padding (Stripe, Supabase) at 390.
- Stripe and Resend keep the code column; Stripe folds it into the flow, Resend drops it below the text at 390 (code panel stacked under the title, Observed).
- Measure at 834: Stripe API 113 characters, Supabase 90, Geist about 105 (862 px estimate at 1440; at 834 not measured). A single full-width column on a tablet is the worst case for line length in the sample.

## Consistency
Within a product the shell is identical across the two pages (Geist's two pages share a 260 + 960 px pair; Resend's 264 px sidebar is the same). The variation is in the content track: Resend changes the article from 576 to 486 px to fit its code panel, Stripe's gaps scale with the viewport. These are variations, not violations, because each follows the page's job.

## Apply
1. Cap the reading column at about 65 to 80 characters (`layout-spacing-rhythm`) and let the other columns, not the text, absorb extra width. The sample is not a model here: Supabase's 731 px gives about 90 characters and Geist's column about 105. Only Resend's 576 px is clearly narrower, and its characters were not computed.
2. Give the code or contents column a fixed width and let the article give way first; never shrink the aside.
3. Put the page shell in Flex when it is one sidebar plus one flexible region; use Grid where the frame must align borders and tracks.
4. Hide the left navigation before 834 px and keep a visible way back to it.
5. Keep a sticky element sticky when it moves into the flow, or move it entirely; Stripe's in-flow sticky list is the risk to check.
6. Never place a fixed assistant bar over the last row of content; reserve space for it.

## Limits
- Computed styles are results at one viewport. "Flex" and "grid" here come from `display` values read from the DOM, not from author source, and the layout claims are medium confidence.
- Characters per line are the probe's estimate, not a count of rendered lines.
- Only signed-out pages and the first screen state; no hover, search or menu states.
- Geist's page width at 1920 was opened as an image; Stripe Payments, Supabase home and Resend pages at 390 and 1920 were not opened and are cited as numbers only.
- A Stripe or Supabase redesign can change any figure; the capture date is 2026-12-18.

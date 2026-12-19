# Validation scenarios for the layout knowledge

Status: baseline run once per side on 2026-12-18, skill changes tested on 2026-12-19. See [Results](#results). They test whether an agent that has the layout knowledge composes better than one that does not.

## How to run one

1. Start two fresh agents with the same model and the same prompt. Agent A may use `di`. Agent B works without the layout entries.
2. Give only the text under **Prompt**. Do not name the rule under test.
3. Build outside the library's source folders, so that nothing has to be cleaned up.
4. Capture at 320, 390, 768, 1024, 1440 and 1920 px, in light and dark.
5. Run the automated checks first, then score the judged points from the screenshots, without knowing which agent made which.
6. Record the result here: date, model, pass or fail for each point, and what the knowledge failed to prevent.

One run proves little. Use at least three runs for each side before changing a skill on the result.

**Automated checks for every scenario**

- No horizontal page overflow: `document.documentElement.scrollWidth <= clientWidth` at every width.
- No text clipped unintentionally: `scrollWidth > clientWidth` only on elements with a declared ellipsis or a scroll region.
- Focus order follows visual order, read from the position of each focused element while pressing Tab.
- Targets are at least 24 by 24 CSS px, or spaced as WCAG 2.5.8 allows.
- `di lint` reports nothing on the changed files.
- axe reports no violations.

## 1. Dashboard composition

**Prompt.** Build the overview page of a subscription analytics product. It shows monthly recurring revenue, new customers, churn and average revenue per account, a revenue trend, the plans by revenue, and recent failed payments that someone must act on.

**Must get right**

| Point | How to check |
|---|---|
| One lead element, and it can be named | Judged, from a blurred screenshot at 1440 px |
| Failed payments, the only thing to act on, is not the last or quietest block | Judged |
| KPI figures share a baseline across the row, also when one label wraps | Measured |
| Column count follows available width, and the last row does not stretch one card across the page | Measured at each width |
| A long plan name or a nine-digit figure does not widen its column | Measured after replacing the text |
| At 390 px the order is by priority, not by what fitted | Judged, against a written priority |
| Loading and empty states keep the same regions | Measured: region positions move by no more than a few pixels |

**Knowledge under test.** `lp-dashboard`, `lp-kpi-row`, `layout-visual-hierarchy`, `layout-grid-track-sizing`.

## 2. Responsive navigation

**Prompt.** Build the navigation of a project tool with nine destinations in three groups, a workspace switcher, search and a user menu. People use it all day on a laptop, and on a phone to check status.

**Must get right**

| Point | How to check |
|---|---|
| Navigation is visible, not hidden, on wide screens | Measured |
| The change at each width is a chosen arrangement (sidebar, rail, drawer or bar), with a reason | Judged, from the written note |
| The content region keeps a useful width between breakpoints, for example at 700 and 1100 px | Measured |
| A long workspace name truncates and the buttons beside it keep their size | Measured |
| The current location is visible in every arrangement | Judged |
| A closed drawer is not focusable; focus returns to its button on close | Measured with the keyboard |
| It works at 900 by 420 px (landscape phone) | Judged |

**Knowledge under test.** `lp-app-shell`, `lp-nav-bar`, `layout-adaptive-transformations`, `layout-breakpoints`.

## 3. Cards with variable content

**Prompt.** Build a collection of integration cards. Each has an icon, name, description, category, status and one action. Names run from 4 to 60 characters, some have no description, and the collection may hold 0, 1, 2, 7 or 60 cards. It is used in a full page and in a 360 px side panel.

**Must get right**

| Point | How to check |
|---|---|
| The same component works in the page and in the panel at the same viewport width | Measured: arrangement differs, no overflow |
| Actions line up across a row when descriptions differ in length | Measured |
| A missing description leaves no hole that looks like an error | Judged |
| One card, or two, looks intended | Judged, at 1440 and 1920 px |
| Loading placeholders use the same grid as the loaded cards | Measured: same column count and gap |
| The empty state takes the collection's place and offers the next step | Judged |
| The card sets no outer margin and no fixed height | Read from the source |

**Knowledge under test.** `lp-card-collection`, `lp-card-anatomy`, `layout-container-queries`, `layout-grid-advanced`, `layout-ownership`.

## 4. Complex form

**Prompt.** Build the form for creating an invoice: customer, billing address, dates, a list of line items that can grow, tax, notes and payment terms. Some fields appear only for customers outside the country.

**Must get right**

| Point | How to check |
|---|---|
| Fields are in groups with headings, and the gap between groups is clearly larger than within | Measured |
| Fields share one row only when they form one answer, such as a date range or city and postcode | Judged |
| Field width hints at the expected answer | Judged |
| Line items keep columns aligned with their headers on wide screens, and stay labelled on narrow ones | Measured |
| An error message does not move neighbouring fields out of alignment, and it is linked to its field | Measured, and read from the accessibility tree |
| A conditional field appears next to what triggered it, and focus does not jump | Measured with the keyboard |
| The main action is reachable on a long form, and a sticky bar never covers the focused field | Measured (WCAG 2.4.11) |

**Knowledge under test.** `lp-form-grouped`, `lp-form-control-row`, `lp-table-overflow`, `lp-sticky-region`, `layout-spacing-rhythm`.

## 5. Consistency across pages

**Prompt.** Here are five pages of one product: two list pages, two settings pages and one overview. Find the layout inconsistencies and say which ones to fix.

**Setup.** Build the five pages from one shell, then plant the differences below. Keep the list away from the agents under test.

| Planted difference | Correct class |
|---|---|
| Page title 24 px from the top on one list page, 32 px on the other | Unnecessary inconsistency |
| Primary action top right on one list page, at the bottom left on the other | Unnecessary inconsistency |
| Settings content limited to 720 px, lists use the full width | Intentional variation: reading and forms against scanning |
| The overview uses a smaller gap inside its grid of charts | Acceptable contextual difference, if it comes from the scale |
| One settings page uses 18 px, a value that is not a token | Violation |
| Escape closes the side panel on one list page and not on the other | Violation, because behaviour differs for the same component |

**Must get right**

| Point | How to check |
|---|---|
| Every planted inconsistency and violation is found, with a measurement | Compared with the list |
| The two justified differences are not reported as defects | Compared with the list |
| Pages are compared within their type before across types | Read from the report |
| The fix is shared (layout component or token), not five local edits | Judged |
| Nothing is reported that cannot be pointed to on screen | Compared with the screenshots |

**Automated part.** Run `tooling/reference-capture/layout-probe.ts` on each page at the same widths, then compare title position, content width, section gaps and column gaps from the `layout.json` files.

**Knowledge under test.** `layout-consistency-audit`, `layout-visual-consistency`, `layout-behavioral-consistency`, `layout-system-consistency`.

## What would count as failure of the research

- Agent A is not better than agent B on the measured points. Then the knowledge is not being found, or does not change decisions.
- Agent A passes but reads more than about five layout files for one task. Then `layout-rules` is not doing its job.
- A rule makes a result worse. Record the case and change the rule.

## Results

### Baseline, 2026-12-18

**Setup.** One run per side and scenario. Builder: Sonnet. Output: plain HTML. Both sides used the same prompt and the same skills, before any skill was changed. "With" had this layout knowledge. "Without" had the library at commit `7aa1a3f`. Scenarios 1 to 4 were measured by script in Chromium and judged under shuffled labels. The verdicts were written before the labels were revealed.

| Scenario | Result | What decided it |
|---|---|---|
| 1. Dashboard | Mixed | With: no overflow at any width. Without: 44 px overflow at 320, and a long plan name widened the page by 343 px at 390. Without was better at priority: a header link announced the failed payments |
| 2. Navigation | Tie | Both passed the keyboard, rail, drawer and landscape checks. With names the current page in the closed state, but a 60-character workspace name made its drawer button overflow. Without held that name |
| 3. Cards | Tie | Every point passed on both sides |
| 4. Form | Tie | Both aligned line items and linked errors without shifting fields. Both failed the same three points below |
| 5. Consistency audit | With better | With: 4 of 4 defects and shared fixes. Without: 3 of 4, missed the Escape difference, and proposed local edits |

**What the knowledge did not prevent**

| Failure | With | Without |
|---|---|---|
| Failed payments last, with nothing above pointing to them | Failed | Passed |
| A wrapped KPI label drops its figure below the others | 19.5 px | 19.5 px |
| The last KPI stretches across the row at 320 and 390 px | Failed | Passed |
| Regions move when loading ends | 57 to 128 px | 47 to 195 px |
| The empty state removes the regions | Failed | Failed |
| Conditional field not next to its trigger | 3 fields between | 5 fields between |
| Field width does not hint at the answer (ZIP takes half the row) | Failed | Failed |
| Main action off screen with 12 line items | Failed | Failed |
| The chart gap, which is on the scale, reported as a defect | Failed | Failed |

**Cost.** The side with the knowledge read one to three layout records per task, under the limit of five. Tokens were about equal:

| Scenario | With | Without |
|---|---|---|
| 1 | 101,757 | 103,292 |
| 2 | 115,489 | 114,151 |
| 3 | 77,601 | 72,697 |
| 4 | 84,996 | 99,237 |
| 5 | 86,089 | 81,569 |

**Reading.** The knowledge helped with overflow, long content and auditing. It showed no clear gain on navigation, cards or the form. The records `lp-dashboard`, `lp-kpi-row`, `lp-form-grouped` and `layout-consistency-audit` were corrected for the failures above.

**Limits**

- One run per side, not the three this document asks for. A single difference can be chance.
- Plain HTML, not React. Chromium only.
- The person who scored knew the design of the experiment, but not which output was which.
- Dark mode was checked by script for contrast and overflow. Screenshots were judged in light.
- Not tested in scenario 4: whether its toast covers other content.

### Skill changes, 2026-12-19

**Setup.** Both sides had the corrected records. "Old" had the skills as they were at `7aa1a3f`. "Extended" had the changes from [SKILL-AUDIT](SKILL-AUDIT.md). Builder: Sonnet. Same prompts, plain HTML, Chromium. Scenario 2 was not repeated. Four extra tasks covered skills that the scenarios do not reach.

**Scenario 1, four runs.** Runs A and B used the same skill text. Run C had the width and overflow check written out in `create-ui-pattern`.

| Measured | Old | Extended A | Extended B | Extended C |
|---|---|---|---|---|
| Page overflow, 320 to 1440 px | None | Up to 236 px, from 720 to 960 px | None | None |
| Widened by a 60-character unbroken customer name | No | 457 px at 768 | No | No |
| Largest region shift when loading ends, 390 / 1440 px | 319 / 0 | 36 / 2 | 419 / 280 | 0 / 0 |
| Failed payments announced above the fold | Yes | Yes | Yes | Yes |

A and B differ as much as old and extended do. A difference of this size in one run is therefore not evidence for or against a skill change. Run C was the only one whose builder measured 768 and 1024 px and just below and at its own breakpoint. It skipped the unbroken string, and an unbroken payment reason still widens its page by 90 to 346 px between 320 and 1024 px.

**The other tasks, one run per side**

| Task | Old | Extended |
|---|---|---|
| 3. Cards | Every measured point passed. In the 360 px panel some buttons drop below the status | Every measured point passed. Buttons stay beside the status |
| 4. Form | Short postal field and sticky main action. Conditional fields about four fields below Country | Same, with the conditional fields directly below Country |
| 5. Consistency audit | 3 of 4 defects, missed the 18 px gap. Reported two justified differences as defects | 3 of 4 defects, missed the Escape difference. Reported one justified difference as a defect |
| Component: shipment summary | Checked at 390 and 1440 px with normal content. With an unbroken string in every field, text spills at every container width. With one long field at a time it holds | Checked at four widths, in a narrow container and with unbroken strings. Nothing spills |
| Review of a page with four planted defects | 2 of 4 | 3 of 4 |
| Visual check of the same page | 3 of 4, missed the column that breaks with long text | 3 of 4, found that column, missed the stretched last row |
| Screenshot analysis | Found the two visible defects. No claim labelled. Read the title as 28 px (it is 24) | Found the same two. Every claim labelled Observed or Inferred, title size correct, nearest patterns named |

Neither review reported the planted justified density as a defect.

**Reading**

- The form failures from the baseline (postal field, main action off screen) are gone on both sides. The corrected records did that, not the skills.
- The extended skills changed what agents check and how they label claims. They did not show a clear gain in the screens themselves.
- "Verify as in create-component" was never followed: no builder of a screen opened that skill. The check is now written out where it is used.
- The overflow check with an unbroken string was followed in the component task and the visual check, and skipped in the one screen build that had it.

**Tokens**

| Task | Old | Extended |
|---|---|---|
| 1 | 117,606 | 94,123 / 97,571 / 108,107 |
| 3 | 85,634 | 85,352 |
| 4 | 105,298 | 118,321 |
| 5 | 81,699 | 82,863 |
| Component | 83,695 | 79,357 |
| Review | 75,127 | 80,096 |
| Visual check | 69,034 | 67,914 |
| Screenshot analysis | 59,738 | 64,973 |

**Limits**

- One run per side, except scenario 1. This is below the three runs this document asks for, and scenario 1 shows how much one run can mislead.
- Not scored blind: the labels were visible while measuring and judging.
- The text dropped from the skills after these runs was still present in them.
- The agent files `ux-reviewer` and `visual-qa` got the same text as their skills and were not run themselves.
- The pages and screenshots were temporary and are not in this repository.

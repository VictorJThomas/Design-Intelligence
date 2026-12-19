# Skill audit: what layout knowledge should change in the skills

Status: decided, 2026-12-19. The owner approved extending the existing skills and declined a new one. Proposals 1 to 6 were made, tested with and without their text, and cut where the text changed nothing. See [Outcome](#outcome).

Read for this audit: the `SKILL.md` of analyze-screenshot, create-component, create-ui-pattern, review-design-quality, visual-regression, design-intelligence, prototype and analyze-interaction-flow, and the ux-reviewer and visual-qa agents.

## Decision in short

| Candidate | Decision | Reason |
|---|---|---|
| `/analyze-layout` | Do not create. Extend `analyze-screenshot` | Same input, same output. A second skill would compete for the same trigger |
| `/choose-layout-strategy` | Do not create. Add one step to `create-component` and `create-ui-pattern` | It is a step inside building, not a task a user asks for. The procedure is `layout-decision-framework` |
| `/review-responsive-composition` | Do not create. Extend `review-design-quality` and `visual-regression` | A review that leaves out responsive behaviour is incomplete, so it belongs in the review |
| `/audit-layout-consistency` | Not created. Declined by the owner | Proposed because no existing skill compares several pages. In scenario 5 agents followed `layout-consistency-audit` without it |

The changes touch ten lines in six skills and two agents. The knowledge stays in the library and is read through `di show`, so a skill names an id and does not repeat the rule.

The proposals below are kept as written on 2026-12-18. The outcome section says what was kept.

## Proposals

### 1. analyze-screenshot

- **Existing behaviour.** Opens one image and works through composition, hierarchy, grid, alignment, spacing and so on. Asks for causes, and for what one image cannot show.
- **Gap.** Composition and grid are two words in a list. Nothing separates what is seen from how it is built, so an analysis can say "uses CSS Grid" from appearance. Nothing asks for the levels page, section, component.
- **Enhancement.** Add a layout paragraph: describe regions and their roles at page, section and component level; name edges, gaps inside and between groups, and the lead element; label each layout claim Observed, Inferred or Verified; if the page is public, measure it with `tooling/reference-capture/layout-probe.ts` before claiming a layout model; end with the nearest catalog pattern id and how the screen departs from it.
- **Research.** `layout-composition-levels`, `layout-visual-composition`, `layout-spacing-rhythm`, the `lp-` catalog.
- **Expected behaviour.** The analysis names regions, measured or estimated gaps and a pattern id, and never states an implementation from pixels alone.
- **Validation.** Give it a capture of a page whose layout is known from `layout.json`, without that file. Pass: no unlabelled implementation claim, and the region list matches. Fail: any "uses Grid" or "uses Flexbox" not marked Inferred.

### 2. create-component

- **Existing behaviour.** Reuse check, prototype, references, contract, implement, test, verify at 390 and 1440 px.
- **Gap.** No step decides the layout model or who owns size and spacing. Verification uses two viewport widths, but a component meets container widths. Long content is not tested.
- **Enhancement.** In step 6, the contract states what the component owns (internals) and what it leaves to the parent (outer spacing, width, column count). In step 7, choose the model with `di show layout-decision-framework` when the component arranges more than one child. In step 9, also check a narrow container, a long title, an unbroken string and a missing optional field.
- **Research.** `layout-ownership`, `layout-decision-framework`, `layout-rules`, `layout-container-queries`.
- **Expected behaviour.** No outer margin on the component, `min-width: 0` where text truncates, and a container query instead of a viewport query when its arrangement depends on its width.
- **Validation.** Scenario 3 in `VALIDATION-SCENARIOS.md`.

### 3. create-ui-pattern

- **Existing behaviour.** Recommend, job and states, prototype, compose, persistence, verify.
- **Gap.** Step 4 says "compose from existing components" but not how to arrange them. Page composition, priority at each width and the scroll owner are never written down.
- **Enhancement.** Between steps 2 and 4, write a composition note of at most ten lines: regions and roles, lead element, the `lp-` pattern it follows, which region scrolls, and for each region what happens when space shrinks (one of the seven transformations). If a similar page exists in the product, state what is kept from it and why anything differs.
- **Research.** `layout-decision-framework`, `layout-adaptive-transformations`, `layout-composition-levels`, `layout-system-consistency`, the catalog.
- **Expected behaviour.** The screen reuses the page composition of its siblings, or gives a reason. Narrow screens keep the task and do not only shrink.
- **Validation.** Scenarios 1, 2 and 4.

### 4. review-design-quality, and the ux-reviewer agent

- **Existing behaviour.** Six scores from 1 to 4, then ranked findings.
- **Gap.** "Structure" means nouns and navigation, not composition. Responsive behaviour is two words under Resilience. A difference from sibling pages is not looked for.
- **Enhancement.** Add a seventh score, Composition: grouping, one lead per region, shared edges, the right layout model, and arrangement at 320, 768 and 1440 px. For each difference from a sibling page, classify it with `layout-consistency-audit` before reporting it, so that a justified difference is not filed as a defect. The agent's check order gets the same line.
- **Research.** `layout-rules`, `layout-anti-patterns`, `layout-consistency-audit`, `layout-responsive-composition`.
- **Expected behaviour.** Findings name the rule id, the measured evidence and the fix.
- **Validation.** Plant three anti-patterns from `layout-anti-patterns` and one justified variation in a page. Pass: at least the three are found with their cause, and the variation is not reported as a defect.

### 5. visual-regression, and the visual-qa agent

- **Existing behaviour.** Compares with baselines; 390 and 1440 px, light and dark.
- **Gap.** Both widths are comfortable. Layouts break between breakpoints, at 320 px and with long content. Overflow is judged by eye although it can be measured.
- **Enhancement.** For a layout change, also look at 320, 768 and 1024 px, and measure horizontal overflow (`scrollWidth` against `clientWidth`) before looking. Do not add baselines for the new widths by default: more baselines mean more noise and slower runs.
- **Research.** `layout-breakpoints`, `layout-responsive-composition`.
- **Expected behaviour.** An overflow at 320 px is reported from a measurement, with the element that causes it.
- **Validation.** Put a 60-character unbroken string in a `1fr` column. Pass: reported, with the element named.

### 6. design-intelligence (the entry skill)

- **Existing behaviour.** Says which `di` commands to run before writing UI.
- **Gap.** Layout knowledge is found only if `di recommend` ranks it high enough.
- **Enhancement.** One line in "Before writing UI": when the work arranges several regions or items, run `di show layout-rules`.
- **Expected behaviour.** The short rules are loaded at implementation time, and the long files only when needed.
- **Validation.** In scenarios 1 to 4 the transcript shows `layout-rules` read before the first layout CSS is written.

### 7. New skill: audit-layout-consistency

- **Existing behaviour.** None. `review-design-quality` takes one path or URL.
- **Gap.** Drift shows only when pages are compared: title position, content width, gaps, action placement.
- **Enhancement.** A skill that takes two or more pages of one product. Steps: group pages by type; measure the same properties on each page; compare within a type first; classify each difference as intentional variation, acceptable contextual difference, unnecessary inconsistency or violation; report a table with evidence and the smallest shared fix.
- **Research.** `layout-consistency-audit` holds the procedure. The skill would be a short wrapper around it.
- **Expected behaviour.** Read-only. Every finding has a measurement and a class. No finding rests on taste.
- **Validation.** Scenario 5.
- **Condition.** Build it only if scenario 5, run by hand with the document, shows that the procedure works. If an agent follows `layout-consistency-audit` well without a skill, the skill is not needed.

## Left alone

- **prototype**: already requires takes to differ in layout or information order.
- **analyze-interaction-flow**: about steps over time, not arrangement.
- **capture-reference**: captures full pages and styles. The layout probe is a separate tool. Merge them only if captures regularly need both.

## Order, as proposed

1. Approve and make proposals 6, 2 and 3. They affect what gets built, and cost the least.
2. Then 4 and 5, which affect what gets caught.
3. Then 1.
4. Run scenario 5 by hand, then decide on 7.

Each change should be tested with and without the new text on its scenario. If the result is the same, do not keep the text.

## Outcome

Tested on 2026-12-19. Measurements are in [VALIDATION-SCENARIOS](VALIDATION-SCENARIOS.md#skill-changes-2026-12-19).

| Proposal | Kept | Dropped, and why |
|---|---|---|
| 1. analyze-screenshot | The layout paragraph. Claims were labelled only with it | Nothing |
| 2. create-component | The check with a narrow container, an unbroken string and a missing field | What the component owns: both builders left outer spacing to the parent. The pointer to `layout-decision-framework`: the builder did not open it |
| 3. create-ui-pattern | The check, written out instead of "as in create-component" | The composition note: no builder's output or notes contained one |
| 4. review-design-quality, ux-reviewer | The Composition score. The review with it found one more planted defect | The line on classifying sibling differences: the agent with the old skill opened `layout-consistency-audit` by itself and found as many defects |
| 5. visual-regression, visual-qa | The extra widths, the unbroken string and the measurement | Nothing. The widths alone made no difference; the string did |
| 6. design-intelligence | The pointer to `layout-rules`. Screen builders opened it anyway, but component, review and visual-check agents opened it only with the extended skills | Nothing |
| 7. audit-layout-consistency | Not created | Declined by the owner. Scenario 5 also met the condition above for not needing it |

Evidence is one run per side for most rows, so a later run may change a row.

# Tasks

A task is done only when its check has passed. Open items are in priority order.

## Open

| # | Task | Done when |
|---|---|---|
| 1 | Try the `prototype` skill on a real component | The owner has chosen from its takes, the chosen one is built with its five files, and any problems with the skill are fixed |
| 2 | Remove layout drift in our own library | One set of page widths and one header height, or a recorded reason for each difference; lint reports new ones |
| 3 | Choose a public package scope | The owner confirms a scope they control; all packages are renamed; `pnpm verify` passes |
| 4 | Linux screenshot baselines | CI compares images instead of using `--ignore-snapshots` |
| 5 | Screen reader pass | Dialog, menu, select, palette, data view and assistant tested with NVDA and VoiceOver, with results recorded |
| 6 | Re-measure reference entries | A second reviewer repeats the measurements of the production app entries. So far only summaries were compared with captures |
| 7 | Signed-in product references | Entries from real accounts the owner has. Most references show public pages |
| 8 | Date picker, combobox with free text, file upload | Each has the five files and passes the browser suite |
| 9 | Right-to-left check | Stories pass with `dir="rtl"` |
| 10 | Virtualised rows in data view | A list of 10,000 rows scrolls without dropped frames. Only if a real project needs it |
| 11 | Repeat the layout validation scenarios | Each of the five has three runs per side, scored blind, in `docs/layout-composition/VALIDATION-SCENARIOS.md` |

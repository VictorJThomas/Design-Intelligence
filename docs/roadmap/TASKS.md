# Tasks

A task is done only when its check has passed. Open items are in priority order.

## Open

| # | Task | Done when |
|---|---|---|
| 1 | Choose a public package scope | The owner confirms a scope they control; all packages are renamed; `pnpm verify` passes |
| 2 | Linux screenshot baselines | CI compares images instead of using `--ignore-snapshots` |
| 3 | Screen reader pass | Dialog, menu, select, palette, data view and assistant tested with NVDA and VoiceOver, with results recorded |
| 4 | Re-measure reference entries | A second reviewer repeats the measurements of the production app entries. So far only summaries were compared with captures |
| 5 | Signed-in product references | Entries from real accounts the owner has. Most references show public pages |
| 6 | Date picker, combobox with free text, file upload | Each has the five files and passes the browser suite |
| 7 | Right-to-left check | Stories pass with `dir="rtl"` |
| 8 | Virtualised rows in data view | A list of 10,000 rows scrolls without dropped frames. Only if a real project needs it |

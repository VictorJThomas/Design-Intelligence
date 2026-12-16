# Adding a reference

Gold-standard example: `references/entries/linear-home.json`. Schema: `packages/schema/src/index.ts` (`ReferenceEntry`).

1. **Capture.** `pnpm refs:capture --id <id> --url <url>`. Use `--schemes dark` for dark-first sites, `--full` only when page rhythm matters, and `--state <name>` with `--hover`, `--click` or `--press` for interaction states. Use `--measure "selector;selector"` to read exact styles.
2. **Look.** Open every PNG. If it shows a cookie wall, a blank frame, a loading state or an error, recapture it or record the failure. Never describe what you expected to see.
3. **Analyse.** Fill in every field from the evidence. `captures` comes unchanged from `capture.json`. From `measured`, keep only the 5 to 20 values that support the analysis.
4. **Validate.** `pnpm content:build`.

## Standard of writing

- Say what produces the effect. "Clean and modern" is not analysis. "Dividers are removed and groups are separated by 24px of space against 8px inside a group" is.
- Values read from the DOM go in `measured`. Values judged from pixels go in prose with "about".
- `interaction.observed` holds only what a capture shows. Everything else goes in `notObserved`.
- `doNotCopy` needs a reason tied to context, not only "the logo".
- `limitations` always states what the evidence type cannot prove.
- Set `review.status` to `draft`. A different reviewer sets `reviewed`.

## Evidence types

`production-app` is live, usable product UI. A product screenshot on a marketing page is `production-marketing`. Dribbble work is `concept` and can never have high confidence.

## Access limits

If a page shows a bot check, login wall or error, stop. Do not work around it. Log it in `references/UNAVAILABLE.md` with the date and what happened.

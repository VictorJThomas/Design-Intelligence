# Contributing

Run `pnpm install`, then `pnpm verify` to check that your copy works.

## Add something

| To add | Do this |
|---|---|
| Reference | Follow [REFERENCES.md](docs/contributing/REFERENCES.md) |
| Knowledge entry | Copy a file in `knowledge/`. Every claim needs a source, or must be labelled as a forecast, gap or recommendation |
| Component | Copy the five-file shape of `packages/ui/src/button`. Say which need no existing component covers |
| Pattern | Copy the shape of `packages/patterns/src/app-shell`. Cite at least one reference, or state that there is none |
| Token | Edit `packages/tokens/src`, then run `pnpm tokens:build && pnpm tokens:check`. Never edit `generated/` |
| Decision | Add a numbered file to `docs/decisions/` |

## A change is ready when

1. `pnpm verify` passes.
2. `pnpm build && pnpm test:visual` passes, and you looked at the changed screenshots in all four directions, light and dark.
3. Every state in the contract has a story.
4. `CHANGELOG.md` has a line under Unreleased that says what changed for someone using the library.

Only update visual baselines with `pnpm test:visual:update` when the new image is the intended result. Baselines are per operating system.

## Do not submit

Third-party screenshots, logos, fonts or copied text. Measurements you did not take. Components that check which direction is active.

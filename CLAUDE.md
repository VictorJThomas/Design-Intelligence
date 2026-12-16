# Working in this repository

Read `docs/architecture/ARCHITECTURE.md` for the structure and `docs/roadmap/STATUS.md` for the current state.

- Look things up with `node packages/cli/src/di.ts search|show|recommend`. Do not read `references/manifest/manifest.json` whole; it is large.
- The design rules for our own interfaces are in `DESIGN.md`.
- Generated, never edit by hand: `packages/tokens/generated/`, `references/manifest/manifest.json`. Rebuild with `pnpm tokens:build` and `pnpm content:build`.
- A component or pattern is a folder with five files: source, contract, stories, tests, index. Copy the shape of `packages/ui/src/button` or `packages/patterns/src/app-shell`.
- Use semantic utilities only. The Tailwind default palette, type scale, radii and shadows do not exist here, so such a class silently does nothing.
- A direction changes token values, never markup or behaviour. No component may check which direction is active.
- Node runs the TypeScript directly: erasable syntax only, and imports carry their `.ts` or `.tsx` extension.
- `references/captures/` and `knowledge/research/private/` are private. Never commit, bundle, upload or quote them at length.
- Evidence: never invent a measurement, source or screenshot. If something was not observed, say so in `notObserved` or `limitations`.
- Before calling work done: `pnpm verify`. After a visual change, also `pnpm build && pnpm test:visual`, and open the screenshots. A passing test does not mean it looks right.

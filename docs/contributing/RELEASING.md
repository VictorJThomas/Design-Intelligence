# Releasing

Nothing publishes itself. There is no publish step in CI and no registry token in this repository. The owner runs each step below by hand.

## Decide first

- **Package scope.** `@di` is a working name. Nobody has checked that the scope is free or that you own it. Choose one before publishing to npm.
- **Repository history.** If captures or the private report were ever committed, they stay in the history. Check: `git log --all --oneline -- references/captures knowledge/research/private` must print nothing.

## Checklist

1. `pnpm verify`, then `pnpm test:visual`.
2. `git status --ignored references/captures knowledge/research/private` shows both as ignored.
3. `grep -rl "All rights reserved" references/entries` entries all have `redistributable: false`. The manifest build enforces this.
4. Search for personal paths and data: `git grep -nE "Users[/\\\\]|@gmail|AppData"` must print nothing.
5. Move Unreleased in `CHANGELOG.md` under the new version and date. Set the same version in every `packages/*/package.json` and in the plugin's `plugin.json`.
6. Pack and inspect: `pnpm -r --filter "./packages/{tokens,ui,patterns}" exec pnpm pack --pack-destination ../../release`, then `tar -tf` each tarball. It must hold only `dist`, CSS, `generated` and the manifest file.
7. Install the tarballs in an empty project outside this folder and build it.
8. Tag the commit `vX.Y.Z`.
9. Publish only now, and only if the owner decided to.

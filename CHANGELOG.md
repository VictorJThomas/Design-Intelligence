# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions: [SemVer](https://semver.org). All packages share one version.

Before 1.0.0, a minor version may break things and says so here. Renaming or removing a token, prop, contract field or `di` command counts as breaking. Changing a token's value does not, but it is listed under Changed.

## Unreleased

### Added

- Tokens for four directions, each in light, dark and high contrast.
- 21 components and 14 patterns, each with a machine-readable contract.
- 45 analysed references and 69 knowledge entries.
- Layout and composition research: guidance, 28 patterns with runnable examples, case studies, a decision framework and agent rules. `di recommend` lists it, and `pnpm layout:check` tests the examples.
- The `di` query tool, the Claude Code plugin and the studio.
- The `prototype` skill: up to three takes on a new component or pattern to choose from, run automatically by the create skills.
- Layout checks in six skills and two agents: an overflow test with a long unbroken string, a composition score, and labels for what a screenshot can and cannot prove.

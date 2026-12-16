# ADR 0004: Global integration is a Claude Code plugin plus a query CLI

Accepted, 2026-12-16.

**Context.** The library must be usable from unrelated projects without copying it into them.

**Options.** (a) Copy skills into `~/.claude/skills`. (b) An MCP server. (c) A plugin holding skills and agents, and a CLI that reads the manifest.

**Decision.** (c). The plugin is small text. It locates the library through `DESIGN_INTELLIGENCE_HOME` or `~/.design-intelligence.json`, then runs `di`. Query results are small slices, so a project never loads the whole knowledge base into context.

An MCP server would need a running process and a schema loaded in every session, for what is a file lookup.

**Consequences.** Node 24 or later must be on PATH. Moving the library means running `di link` again. Installing the plugin changes the user's global Claude configuration, so it is a documented step for the owner and never automatic.

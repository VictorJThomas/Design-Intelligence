# ADR 0002: A direction is a token set, not a component fork

Accepted, 2026-12-16.

**Context.** Four visual directions must feel distinct while sharing one accessible implementation.

**Options.** (a) Four component packages. (b) A `direction` prop on each component. (c) Token sets selected by a root attribute.

**Decision.** (c). Components read semantic and component tokens only. `data-direction` swaps the values.

**Consequences.** Every component is tested once for behaviour and checked visually in four directions. Directions cannot change markup; a direction that needs a different structure expresses it as a pattern. Nested scopes work, so one page can show several directions side by side.

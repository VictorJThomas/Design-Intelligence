# ADR 0003: Evidence is typed, and limits are mandatory

Accepted, 2026-12-16.

**Context.** Design references are easy to overstate. A marketing page is not proof of product behaviour, and a concept shot is not proof of anything.

**Decision.**
- Every reference declares an `evidenceType`.
- `limitations`, `doNotCopy` and `interaction.notObserved` are required fields.
- `measured` holds computed styles read from the DOM. Estimates from pixels go in prose and say so.
- Knowledge files declare a `horizon`: observed, emerging, forecast, gap or recommendation.
- A concept can never carry high confidence. The manifest build enforces this.

**Consequences.** Writing an entry takes longer. In exchange, an agent can filter on evidence quality instead of guessing from tone.

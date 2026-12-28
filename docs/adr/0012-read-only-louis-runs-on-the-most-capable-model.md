# Read-only louis runs on the most capable model

Date: 2026-12-28

## Context

ADR 0007 left every read-only version without a `model`, so each inherits the session's. Louis's version reviews money and trust-boundary diffs, where a missed BLOCKER is costly and the answer is not obvious: the case where harvey's model rule recommends the most capable model.

## Decision

`agents/louis.md` sets `model: opus`, the alias for the most capable model, so it follows new releases without an edit. Mike's and rachel's versions still set none and inherit the session's. Neither version sets `effort`.

This replaces the line in ADR 0007 that says a version sets no `model`, for louis only.

## Consequences

- A review by the read-only louis costs more than one on a smaller session model.
- `npm run test:characters` checks that louis's version names `opus` and that mike's and rachel's name no model.

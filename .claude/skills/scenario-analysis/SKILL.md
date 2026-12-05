---
name: scenario-analysis
description: Stress-test plans with best, base and worst cases and find the variables that drive the outcome. Use before any commitment (lease, loan, hire).
user-invocable: false
metadata:
  skill-id: S06
---

# Scenario and sensitivity analysis

Stress-test plans with best, base and worst cases and find the variables that drive the outcome.

## When to use
Before signing, borrowing or committing; when a plan relies on optimistic inputs.

## Method
1. Define slow/base/strong scenarios (docs/04-costs.md uses 150/250/350 tickets/day).
2. Vary one input at a time (traffic, ticket, rent, wage, COGS) to rank sensitivities.
3. Run a combined downside (e.g. traffic −30%, wages +10%, coffee +20%).
4. Report how many months of cash runway each case leaves.
5. State the trigger points: what metric, at what level, should prompt a change of plan.

## Output
Scenario table, sensitivity ranking (tornado-style list) and trigger points.

## Quality checks
- [ ] The downside case is genuinely adverse, not cosmetic.
- [ ] Assumptions per scenario are explicit.

## Project references
- `docs/04-costs.md`
- `docs/08-risks.md`
- `docs/12-financing.md`

Used by: `red-team-reviewer`, `fpa-analyst`, `funding-capital-advisor`, `business-strategist`, `risk-insurance-advisor`, `data-bi-analyst`, `site-selection-advisor`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

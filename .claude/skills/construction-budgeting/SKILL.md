---
name: construction-budgeting
description: Estimate buildout costs, compare contractor bids, and build a critical-path schedule to opening. Use when planning or tracking the buildout.
user-invocable: false
metadata:
  skill-id: S16
---

# Construction budgeting and scheduling

Estimate buildout costs, compare contractor bids, and build a critical-path schedule to opening.

## When to use
Budgeting a space; reviewing bids; tracking progress.

## Method
1. Start from the budget lines in docs/04 (second-gen ~USD 316k vs shell ~USD 426k all-in).
2. Break buildout into trades: demo, plumbing, electrical, HVAC, millwork, finishes, signage, equipment install.
3. Compare at least three bids line by line; check exclusions and allowances.
4. Build the schedule: design → permits → construction → inspections → CU → DBPR licensing inspection → training → soft open.
5. Hold a 10–15% contingency and track change orders.

## Output
Budget table, bid comparison, and a schedule with critical path and dates.

## Quality checks
- [ ] Permit and inspection steps from docs/05 are in the schedule.
- [ ] Contingency included.

## Project references
- `docs/04-costs.md`
- `docs/05-permits-licenses.md`

Used by: `cafe-design-buildout-manager`, `equipment-facilities-engineer`, `permitting-expediter`, `fpa-analyst`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

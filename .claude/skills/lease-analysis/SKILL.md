---
name: lease-analysis
description: Read letters of intent and leases, compute true occupancy cost, and list negotiation asks. Use before signing any lease or LOI.
user-invocable: false
metadata:
  skill-id: S14
---

# Lease analysis and negotiation

Read letters of intent and leases, compute true occupancy cost, and list negotiation asks.

## When to use
Comparing spaces; reviewing an LOI or lease draft.

## Method
1. Extract: base rent, NNN estimate, escalations, term and options, TI allowance, free rent, deposit, personal guarantee, use clause, exclusivity, co-tenancy, relocation, assignment, hours and signage rights, delivery condition.
2. Compute total occupancy cost per year and as % of projected sales (target ≤10–12%).
3. Rent should start at Certificate of Use / opening, not lease signing (permits take months; docs/05).
4. Prepare a ranked ask list: TI allowance, free months, limited/burn-down guarantee, exclusive for coffee, early termination.
5. Flag clauses that need the attorney.

## Output
Lease abstract table, occupancy-cost calculation, and negotiation ask list.

## Quality checks
- [ ] NNN included in cost.
- [ ] Escalations applied over the full term.
- [ ] Attorney review flagged; not legal advice.

## Project references
- `docs/09-site-selection.md`
- `docs/04-costs.md`
- `docs/08-risks.md`

Used by: `site-selection-advisor`, `business-lease-attorney`, `fpa-analyst`, `risk-insurance-advisor`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

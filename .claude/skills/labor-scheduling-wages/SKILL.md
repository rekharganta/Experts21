---
name: labor-scheduling-wages
description: Plan shifts against demand and model wages, tips, overtime and labor %. Use when building schedules or labor budgets.
user-invocable: false
metadata:
  skill-id: S24
---

# Labor scheduling and wage modeling

Plan shifts against demand and model wages, tips, overtime and labor %.

## When to use
Pre-opening labor plan; weekly schedules; pay-rate decisions.

## Method
1. Forecast tickets by hour and day; convert to barista positions needed.
2. Build the schedule (base model: ~30 barista hours/day).
3. Apply wage rules: USD 15.00 minimum, USD 11.98 tipped cash wage (from 30 Sep 2026); planning rate USD 16–18/hr.
4. Add payroll burden (~10–15%) and compute labor % of sales (target 25–35%).
5. Check overtime and minor-labor limits.

## Output
Weekly schedule template and labor-cost table.

## Quality checks
- [ ] Peak coverage meets throughput target.
- [ ] Labor % calculated, not guessed.

## Project references
- `docs/06-staffing.md`
- `docs/04-costs.md`

Used by: `hr-talent-manager`, `cafe-operations-manager`, `fpa-analyst`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

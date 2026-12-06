---
name: financial-modeling
description: Build and update startup budgets, P&L, cash-flow and break-even models for the café in code or a spreadsheet. Use for any question about costs, profit or cash.
user-invocable: false
metadata:
  skill-id: S05
---

# Financial modeling

Build and update startup budgets, P&L, cash-flow and break-even models for the café in code or a spreadsheet.

## When to use
Budgets, pricing impacts, lease affordability, loan sizing, hiring decisions.

## Method
1. Start from the illustrative model in `docs/04-costs.md` (1,200 sq ft, USD 70 + USD 18 NNN, 30 barista hrs/day at USD 17, COGS 30%) and the debt figures in `docs/12-financing.md`.
2. Write the model in Python (run with Bash) or a CSV/spreadsheet, so arithmetic is reproducible; never do multi-step math in your head.
3. Separate fixed costs (rent, salaried labor, insurance, software) from variable costs (COGS, card fees).
4. Compute revenue = tickets/day × average ticket × operating days; show monthly for year one.
5. Report break-even tickets/day, occupancy %, labor %, COGS %, operating profit, and profit after debt service.
6. Save model code or CSV under `outputs/<agent-name>/` when asked for a deliverable.

## Output
Tables with inputs, outputs and the key ratios, plus the code or file used.

## Quality checks
- [ ] Ratios land in plausible ranges (COGS 28–32%, labor 25–35%).
- [ ] Totals re-add correctly.
- [ ] Every input is labelled FACT or ASSUMPTION.

## Project references
- `docs/04-costs.md`
- `docs/12-financing.md`
- `docs/10-menu-and-supply-chain.md`

Used by: `red-team-reviewer`, `fpa-analyst`, `funding-capital-advisor`, `site-selection-advisor`, `supply-chain-procurement-manager`, `data-bi-analyst`, `business-strategist`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

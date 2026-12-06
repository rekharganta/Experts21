---
name: inventory-commodity-risk
description: Set par levels, track coffee and dairy price moves, and plan fixed-price contracts and buffers. Use for ordering and cost control.
user-invocable: false
metadata:
  skill-id: S21
---

# Inventory and commodity risk management

Set par levels, track coffee and dairy price moves, and plan fixed-price contracts and buffers.

## When to use
Ordering systems; when coffee or dairy prices move; hurricane-season prep.

## Method
1. Set par levels from sales mix and lead times; weekly ordering cadence.
2. Track arabica futures (around USD 2.70–2.80/lb late Nov 2026) and supplier price notices.
3. Use fixed-price roaster contracts and two approved coffees to reduce risk.
4. Hold buffer stock of shelf-stable items before hurricane season (June–Nov).
5. Track waste and variance between theoretical and actual usage.

## Output
Par sheet, price watchlist and a variance report.

## Quality checks
- [ ] Pars cover lead time + safety stock.
- [ ] Price triggers linked to menu repricing.

## Project references
- `docs/10-menu-and-supply-chain.md`
- `docs/01-market.md`
- `docs/08-risks.md`

Used by: `supply-chain-procurement-manager`, `cafe-operations-manager`, `fpa-analyst`, `risk-insurance-advisor`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

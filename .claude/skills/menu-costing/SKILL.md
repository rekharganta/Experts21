---
name: menu-costing
description: Cost every drink and food item, set prices against Miami benchmarks and target cost percentages. Use when designing or repricing the menu.
user-invocable: false
metadata:
  skill-id: S07
---

# Unit economics and menu costing

Cost every drink and food item, set prices against Miami benchmarks and target cost percentages.

## When to use
New menu items, supplier price changes, price increases, oat-milk upcharge decisions.

## Method
1. List the recipe in grams/ounces: coffee, milk, syrups, garnish, cup/lid/sleeve.
2. Price each input from supplier quotes (or docs/10 assumptions: USD 14/lb coffee, USD 4.50/gal milk, USD 4.00/32 oz oat).
3. Compute cost per item and cost % at the proposed price; target ~20–25% for drinks, higher for food, blended 28–32%.
4. Compare against Miami benchmarks (hot coffee avg USD 4.60, specialty USD 6.00, iced USD 5.80).
5. Recommend price, modifiers (alt-milk, extra shot) and a review trigger (e.g. coffee cost +15%).

## Output
Costing table per item with price, cost, cost % and margin in dollars.

## Quality checks
- [ ] Packaging is included.
- [ ] Alt-milk impact is shown.
- [ ] Prices are checked against the chosen positioning.

## Project references
- `docs/10-menu-and-supply-chain.md`
- `docs/03-competitors.md`

Used by: `head-of-coffee`, `food-pastry-specialist`, `supply-chain-procurement-manager`, `fpa-analyst`, `cafe-operations-manager`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

---
name: market-sizing
description: Estimate realistic demand for a café at a given site from population, traffic, visitor and consumption data. Use when testing whether a location or concept has enough customers.
user-invocable: false
metadata:
  skill-id: S08
---

# Market sizing and demand analysis

Estimate realistic demand for a café at a given site from population, traffic, visitor and consumption data.

## When to use
Site evaluation, revenue forecasting, concept validation.

## Method
1. Define the catchment (walk 5–10 min; drive 5 min for drive-thru).
2. Gather residents, daytime workers, students and visitors in it (Census, broker demographics, GMCVB).
3. Apply consumption rates: 66% drink coffee daily, 48% specialty in past day, 28% of past-day drinkers had coffee prepared away from home (NCA).
4. Estimate capture share given competitors nearby (docs/03).
5. Convert to tickets/day and compare with break-even (~226/day in base model).
6. Give a range and name the weakest input.

## Output
Demand funnel from population to tickets/day, with a low/base/high range.

## Quality checks
- [ ] Funnel steps are sourced or labelled ASSUMPTION.
- [ ] Result compared to break-even.

## Project references
- `docs/01-market.md`
- `docs/02-target-customers.md`
- `docs/09-site-selection.md`

Used by: `market-research-analyst`, `business-strategist`, `customer-insights-strategist`, `site-selection-advisor`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

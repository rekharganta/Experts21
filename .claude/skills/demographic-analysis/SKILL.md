---
name: demographic-analysis
description: Pull and interpret Census/ACS, tourism and neighborhood data for Miami-Dade areas. Use when profiling a neighborhood or customer base.
user-invocable: false
metadata:
  skill-id: S09
---

# Demographic and census data analysis

Pull and interpret Census/ACS, tourism and neighborhood data for Miami-Dade areas.

## When to use
Neighborhood profiles, segment sizing, bilingual/cultural planning.

## Method
1. Start with county baselines in docs/01 (2.80M residents, 70.6% Hispanic, 54.5% foreign-born, median HH income USD 71,753).
2. Get tract or ZIP data from census.gov (QuickFacts, data.census.gov) or broker reports for the site.
3. Compare the site to county averages: age 25–39 share, income, language, daytime population.
4. Add visitor data (GMCVB) for tourist areas.
5. Translate numbers into implications for menu, price tier and language.

## Output
Neighborhood profile table plus three to five implications.

## Quality checks
- [ ] Geography and year are stated for every figure.
- [ ] Medians are not mixed with averages without saying so.

## Project references
- `docs/01-market.md`
- `docs/02-target-customers.md`

Used by: `market-research-analyst`, `miami-cultural-advisor`, `site-selection-advisor`, `customer-insights-strategist`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

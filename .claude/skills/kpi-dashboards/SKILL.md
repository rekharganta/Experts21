---
name: kpi-dashboards
description: Define the café's key metrics and build dashboards from POS and marketing data. Use when setting targets or reviewing performance.
user-invocable: false
metadata:
  skill-id: S13
---

# KPI design and dashboards

Define the café's key metrics and build dashboards from POS and marketing data.

## When to use
Pre-opening target setting; weekly and monthly reviews.

## Method
1. Use the core KPI set: tickets/day by daypart, average ticket, labor %, COGS %, occupancy %, returning-customer %, loyalty sign-ups, review rating and count, order-ahead share, cash runway.
2. Set targets from the base model (e.g. ≥226 tickets/day break-even) and warning thresholds from docs/08.
3. Specify data source and owner for each KPI.
4. Build the dashboard as a table or chart (code or spreadsheet) with week-over-week change.
5. Highlight anything past a warning threshold and route it to the owning expert.

## Output
KPI definitions table, targets, and a dashboard or weekly report.

## Quality checks
- [ ] Every KPI has a definition, source, target and owner.
- [ ] Thresholds match docs/08 warning signs.

## Project references
- `docs/04-costs.md`
- `docs/07-marketing.md`
- `docs/08-risks.md`
- `docs/11-technology.md`

Used by: `data-bi-analyst`, `cafe-operations-manager`, `fpa-analyst`, `crm-loyalty-growth-manager`, `digital-marketing-manager`, `engagement-lead`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

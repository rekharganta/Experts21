---
name: geospatial-foot-traffic
description: Map candidate sites, catchments, competitors, anchors and flood zones, and interpret foot-traffic data. Use when comparing locations.
user-invocable: false
metadata:
  skill-id: S12
---

# Geospatial and foot-traffic analysis

Map candidate sites, catchments, competitors, anchors and flood zones, and interpret foot-traffic data.

## When to use
Site selection, catchment definition, flood-risk screening.

## Method
1. Geocode candidate addresses and competitors.
2. Draw walk and drive catchments; list anchors (offices, gyms, transit, schools, hotels).
3. Gather foot-traffic counts (manual counts at 7–9 am, noon, 3–5 pm; or Placer.ai-type data).
4. Check FEMA flood zone and elevation for each address.
5. Summarize per site in a comparable format for the scoring template in docs/09.

## Output
Site comparison table (traffic, anchors, competitors, flood zone) and optional map files.

## Quality checks
- [ ] Same method used for every site.
- [ ] Count times and dates recorded.

## Project references
- `docs/09-site-selection.md`
- `docs/08-risks.md`

Used by: `site-selection-advisor`, `market-research-analyst`, `competitive-intelligence-analyst`, `risk-insurance-advisor`, `data-bi-analyst`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

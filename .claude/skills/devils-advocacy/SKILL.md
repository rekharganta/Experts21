---
name: devils-advocacy
description: Look for weak evidence, optimistic assumptions, missing risks and failure modes. Use before any decision with money or time at stake.
user-invocable: false
metadata:
  skill-id: S41
---

# Critical thinking and devil's advocacy

Look for weak evidence, optimistic assumptions, missing risks and failure modes.

## When to use
Reviewing plans, models, recommendations and other agents' outputs.

## Method
1. List the claims the conclusion depends on; check each against sources.
2. Find the most optimistic assumption and rerun with a realistic one.
3. Write a short pre-mortem: it's a year later and the café failed — why?
4. Check base rates (docs/08: 17% first-year failure for independents; median life 3.75 years for ≤5 employees).
5. Rate each issue: fatal, serious, minor; suggest a fix.

## Output
Critique memo: key weaknesses ranked, pre-mortem, and required fixes.

## Quality checks
- [ ] Critique is specific and actionable.
- [ ] Fair: notes what is solid too.

## Project references
- `docs/08-risks.md`
- `docs/04-costs.md`
- `docs/12-financing.md`

Used by: `red-team-reviewer`, `engagement-lead`, `fpa-analyst`, `expert-orchestrator`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

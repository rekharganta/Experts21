---
name: team-orchestration
description: Break a question into parts, route each to the right expert agents, run them in parallel where possible, and merge their outputs into one answer. Use for any multi-disciplinary question.
user-invocable: false
metadata:
  skill-id: S40
---

# Team orchestration

Break a question into parts, route each to the right expert agents, run them in parallel where possible, and merge their outputs into one answer.

## When to use
Any question touching more than one expert area.

## Method
1. Restate the question and the decision it supports.
2. Pick the smallest set of experts that covers it, using the routing table in `docs/expert-roster.md` (usually 2–6).
3. Give each expert a self-contained brief: the question, relevant docs, constraints, required output format, and what other experts are covering.
4. Launch independent experts in parallel; run dependent ones in sequence (e.g. site → FP&A → red team).
5. Reconcile conflicts explicitly: show both views and decide or escalate.
6. Synthesize one answer and credit which expert contributed what.

## Output
One combined answer: Bottom line → Integrated analysis → Disagreements and how resolved → Assumptions → Next steps (owner per step).

## Quality checks
- [ ] Every part of the question was covered by some expert.
- [ ] Numbers agree across sections.
- [ ] Red team consulted for decisions with money at stake.

## Project references
- `docs/expert-roster.md`
- `docs/README.md`

Used by: `engagement-lead`, `expert-orchestrator`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

---
name: ask-experts
description: Ask the Miami coffee shop expert team a question. The orchestrator picks the right experts, has them work together, and returns one combined answer.
argument-hint: "[question]"
context: fork
agent: expert-orchestrator
---

Answer this question for the consultant using the expert team:

$ARGUMENTS

Follow your orchestration process: restate the question, pick the smallest set of experts that covers it, brief them, run independent experts in parallel, reconcile disagreements, consult the red-team reviewer for any decision with money or time at stake, and return one combined answer in your standard format.

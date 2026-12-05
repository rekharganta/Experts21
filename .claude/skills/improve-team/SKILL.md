---
name: improve-team
description: Create a new expert agent or skill, or improve existing ones, using the team-architect meta agent. Runs only when the user asks.
argument-hint: "[what to add or improve]"
disable-model-invocation: true
context: fork
agent: team-architect
---

Change the expert team as requested:

$ARGUMENTS

Follow your process: check the roster for overlap, make the smallest change that meets the need, wire skills to agents, update `docs/expert-roster.md` and `CLAUDE.md`, run the validator, and report exactly which files you created or changed.

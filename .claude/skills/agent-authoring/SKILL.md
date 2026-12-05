---
name: agent-authoring
description: Create and improve Claude Code project subagents in .claude/agents/ following the official format and this team's conventions. Use when adding, changing or reviewing an agent.
user-invocable: false
metadata:
  skill-id: S42
---

# Agent authoring

Create and improve Claude Code project subagents in .claude/agents/ following the official format and this team's conventions.

## When to use
Adding a new expert; improving an agent's prompt, tools or skills; fixing a broken agent.

## Method
1. Read the official guide (https://code.claude.com/docs/en/sub-agents) if anything here may be out of date.
2. File: `.claude/agents/<name>.md`, YAML frontmatter between `---` lines, then the system prompt.
3. Required: `name` (lowercase-hyphen, unique, no `:`) and `description` (short; say when to use it; wrap it in double quotes if it contains `: `, or the YAML is invalid and Claude Code skips the agent). Optional used here: `tools`, `model` (`opus` for deep strategy, legal and finance judgment; `sonnet` for most specialist work; `haiku` for fast, simple lookups; record the choice in `docs/agent-brains.md`), `skills` (list of skill folder names to preload; max 32), `color`, `memory`.
4. Only give `Agent` in tools to agents that must delegate (orchestrator); experts should not spawn subagents.
5. Every skill listed under `skills:` must exist in `.claude/skills/<name>/SKILL.md` and must not set `disable-model-invocation: true`.
6. Follow the team template: Role, Persona (unique first name, voice, working style), Knowledge folder (check `knowledge/<name>/` first and read only the files relevant to the question; copy the section from an existing agent and change the name), Mission, Responsibilities, Key docs, How you work, Output format, Work with (handoffs), Boundaries.
7. Create `knowledge/<name>/README.md` explaining which documents belong there (copy an existing one and adapt the examples).
8. Update `docs/expert-roster.md`, `docs/agent-brains.md` and `CLAUDE.md` tables when the team changes.
9. Run `python3 .claude/skills/agent-authoring/scripts/validate_team.py` and fix every error.

## Output
New or updated agent file(s), roster/CLAUDE.md updates, and a clean validator run.

## Quality checks
- [ ] Validator passes.
- [ ] Description is short and distinct from other agents.
- [ ] No duplicated role.
- [ ] Model chosen and explained in `docs/agent-brains.md`; persona first name is unique.
- [ ] `knowledge/<name>/README.md` exists and the agent has the Knowledge folder section.

## Project references
- `docs/expert-roster.md`
- `CLAUDE.md`

Used by: `team-architect`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

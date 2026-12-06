---
name: skill-authoring
description: Create and improve Claude Code project skills in .claude/skills/<name>/SKILL.md following the official format and this team's conventions. Use when adding, changing or reviewing a skill.
user-invocable: false
metadata:
  skill-id: S43
---

# Skill authoring

Create and improve Claude Code project skills in .claude/skills/<name>/SKILL.md following the official format and this team's conventions.

## When to use
A capability several agents need; a method that should be done the same way every time.

## Method
1. Read the official guide (https://code.claude.com/docs/en/skills) if anything here may be out of date.
2. Folder: `.claude/skills/<name>/` with `SKILL.md` (keep under 500 lines); put long references in extra files linked from SKILL.md and scripts under `scripts/`.
3. Frontmatter: `name` (matches the folder), `description` (what + when; under ~250 chars; wrap it in double quotes if it contains `: `, or the YAML is invalid). Never put a dollar sign directly before a number or word in a SKILL.md: Claude Code treats that as an argument placeholder, so a price like 2,000 dollars written with the sign can turn into a word of the user's input. Write amounts as `USD 2,000`. Only entry-point skills (`context: fork`) use the ARGUMENTS placeholder; the validator enforces this. Team method skills set `user-invocable: false` so they stay out of the `/` menu but remain usable by agents.
4. Use `context: fork` with `agent: <agent-name>` only for user entry-point skills that should run in a specific agent.
5. Body template: purpose, When to use, Method (numbered), Output, Quality checks, Project references.
6. Prefer extending an existing skill over creating a near-duplicate.
7. Wire the skill into each agent that needs it (`skills:` list) and update the skill table in `docs/expert-roster.md`.
8. Run the validator script from the agent-authoring skill.

## Output
New or updated SKILL.md, wiring changes and a clean validator run.

## Quality checks
- [ ] Name is lowercase-hyphen and matches its folder.
- [ ] At least one agent uses it (or it is a user entry point).

## Project references
- `docs/expert-roster.md`
- `CLAUDE.md`

Used by: `team-architect`. Research date for all docs: 5 December 2026; re-verify anything time-sensitive.

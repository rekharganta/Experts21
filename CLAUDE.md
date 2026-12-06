# Experts21: Miami Specialty Coffee Shop Advisory Team

This project is a team of **32 Claude Code subagents** ("synthetic employees") that advise a consultant on opening an independent specialty coffee shop in Miami, Florida. The team works from shared research in `docs/` and shared methods in `.claude/skills/`.

## Project layout

| Path | What it is |
|---|---|
| `docs/` | Research (market, customers, competitors, costs, permits, staffing, marketing, risks, sites, menu/supply, technology, financing), dated 5 Dec 2026. Start with `docs/README.md`. |
| `docs/expert-roster.md` | The source of truth for the team: every agent, every skill, and which agents use which skills. |
| `.claude/agents/` | One file per subagent (30 experts + `expert-orchestrator` + `team-architect`). |
| `.claude/skills/` | 43 method skills preloaded into agents, plus two entry points: `/ask-experts` and `/improve-team`. |
| `knowledge/<agent-name>/` | Each agent's own reference shelf. Before answering, the agent checks this folder and reads only the files relevant to the question; the README in each folder says what belongs there. Put confidential files in `knowledge/<agent-name>/private/`, which is git-ignored because this repo is public. |
| `docs/agent-brains.md` | Each agent's model (opus, sonnet or haiku) and why, plus its persona: first name, voice and working style. |
| `sdk/` | A Node.js script (Claude Agent SDK) that runs `site-selection-advisor` (Marcus) from the command line: `node sdk/ask-marcus.mjs "question"`. See `sdk/README.md`. |
| `web/` | A React web app (deployed on Netlify) for chatting with any expert or asking the whole team through the orchestrator. It reads the agents, skills, knowledge folders and research at build time; the Claude API key stays in a Netlify Function. `netlify.toml` at the repo root builds it. See `web/README.md`. |
| `outputs/<agent-name>/` | Where agents save deliverables (models, memos, checklists) when asked to produce files. |
| `.claude/agent-memory/` | Created automatically when the orchestrator or team-architect saves lessons (project-scoped memory). |

## How to use the team

**Ask the whole team (recommended).** Run:

```
/ask-experts Should we open in Coral Gables or Wynwood, and what would it cost?
```

This runs the `expert-orchestrator` subagent. It decides which experts are needed, briefs them, runs them in parallel where it can, has the `red-team-reviewer` challenge money decisions, and returns one combined answer with next steps.

**Ask one expert directly.** Name the agent in your request, e.g. "Use the fpa-analyst to rerun break-even at $80/sq ft rent" or "Have the permitting-expediter build a permit timeline for Miami Beach."

**Let Claude route.** For any multi-part question about the project, Claude should delegate to `expert-orchestrator` (its description asks for proactive use). For narrow questions, delegate to the single matching expert from the table below.

**Change the team.** Run `/improve-team <request>` (e.g. `/improve-team add a Roastmaster agent for in-house roasting`). The `team-architect` agent adds or edits agents and skills, updates the roster and this file, and runs the validator.

## The team

| Domain | Agents |
|---|---|
| Team infrastructure | `expert-orchestrator` (routes any question and merges answers), `team-architect` (creates and improves agents and skills) |
| Leadership | `engagement-lead`, `business-strategist`, `red-team-reviewer` |
| Market & customer | `market-research-analyst`, `customer-insights-strategist`, `competitive-intelligence-analyst`, `miami-cultural-advisor` |
| Real estate & build | `site-selection-advisor`, `cafe-design-buildout-manager`, `equipment-facilities-engineer` |
| Product | `head-of-coffee`, `food-pastry-specialist`, `supply-chain-procurement-manager` |
| Operations | `cafe-operations-manager`, `food-safety-compliance-specialist`, `barista-training-coach` |
| People | `hr-talent-manager` |
| Finance | `fpa-analyst`, `funding-capital-advisor`, `accountant-tax-specialist` |
| Legal & risk | `business-lease-attorney`, `permitting-expediter`, `risk-insurance-advisor` |
| Marketing | `brand-creative-director`, `digital-marketing-manager`, `crm-loyalty-growth-manager`, `pr-partnerships-manager` |
| Technology & data | `pos-systems-specialist`, `data-bi-analyst` |
| Sustainability | `sustainability-sourcing-advisor` |

One-line job descriptions and the full skill map are in `docs/expert-roster.md`. Models and personas (e.g. `fpa-analyst` is Daniel, on opus) are in `docs/agent-brains.md`. Example prompts are in `docs/how-to-talk-to-your-experts.md`.

`engagement-lead` vs `expert-orchestrator`: the orchestrator is the router that answers any question by assembling experts. The engagement lead is an expert in its own right who owns the project roadmap, decision log and status.

## How the pieces fit
- Each agent's frontmatter lists its skills under `skills:`. Claude Code preloads the full text of those skills when the agent starts. Skills are shared: e.g. `financial-modeling` is used by 7 agents.
- Every agent checks its `knowledge/<agent-name>/` folder before answering and reads only the files relevant to the question, then `docs/`.
- Each agent sets its own `model:`: opus for deep strategy, legal and finance judgment (10 agents), sonnet for most specialist work (20), haiku for fast, simple lookups (2). A subagent runs on its own model, not the caller's.
- Every agent has a persona (first name, voice, working style) that shapes tone only, never accuracy or format.
- Every agent preloads three foundation skills: `project-docs-retrieval`, `web-research-citations` and `assumption-logging`.
- Team method skills are hidden from the `/` menu (`user-invocable: false`) but stay available to agents.
- Only `expert-orchestrator` has the `Agent` tool; experts don't spawn subagents. That keeps the delegation depth at main → orchestrator → experts.
- Agents with `Bash` (finance, site, data, procurement, equipment, risk, red team) run calculations in code.

## Conventions (for Claude and all agents)
- Use `docs/` first; cite the doc or URL for every figure; label estimates **ASSUMPTION**.
- Research is dated **5 December 2026**. Re-verify prices, wages, rents, interest rates and regulations before relying on them.
- Don't edit `docs/` unless asked to update research. Save new deliverables to `outputs/<agent-name>/`.
- Legal, tax, financial and insurance outputs are advisory, not professional advice; recommend licensed review.
- Agents advise only: no purchases, signatures, emails or other external actions.

## Maintaining the team
- After any change to `.claude/agents/` or `.claude/skills/`, run:
  ```
  python3 .claude/skills/agent-authoring/scripts/validate_team.py
  ```
  It checks frontmatter, naming, skill wiring, team size (10–50 agents) and that the roster and orchestrator routing table are in sync.
- Keep `docs/expert-roster.md`, `docs/agent-brains.md`, the routing table in `.claude/agents/expert-orchestrator.md`, the `knowledge/` folders and the team table above in sync. The validator checks models, unique persona names and knowledge folders too. `team-architect` does this automatically.
- Official references: [subagents](https://code.claude.com/docs/en/sub-agents), [skills](https://code.claude.com/docs/en/skills).

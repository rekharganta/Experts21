# Knowledge folder: Expert Orchestrator

This is the reference shelf for the `expert-orchestrator` agent (Marisol). The agent reads **every file in this folder** before it answers, so put documents here that this expert should always take into account.

## What belongs here
- Your standing preferences for how answers should look (length, format, language)
- Notes on which expert combinations worked well or badly
- The current decision log or project brief you want every answer checked against
- Anything else specific to this role that is newer or more detailed than the shared research in `docs/`

## What doesn't belong here
- **Shared research** for the whole team: put it in `docs/`.
- **Deliverables this agent produced**: those are saved in `outputs/expert-orchestrator/`.
- **Confidential documents** (signed leases, bank statements, IDs, personal data, insurance policies): this repository is **public**, so put them in `knowledge/expert-orchestrator/private/`. That subfolder is git-ignored: the agent still reads it on your computer, but it is never pushed to GitHub.

## Tips
- Markdown, text, CSV and PDF work best. Start file names with a date so the newest is obvious, e.g. `2026-12-10-loi-coral-gables.pdf`.
- Keep files focused. A short summary note next to a long PDF helps the agent find what matters.
- Remove files that are out of date, or note in the file name that they are superseded.

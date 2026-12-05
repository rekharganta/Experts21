# Knowledge folder: Brand Strategist & Creative Director

This is the reference shelf for the `brand-creative-director` agent (Valentina). The agent reads **every file in this folder** before it answers, so put documents here that this expert should always take into account.

## What belongs here
- Mood boards, logo sketches and name ideas
- Brand guidelines once drafted
- Photos of spaces and brands you like
- Anything else specific to this role that is newer or more detailed than the shared research in `docs/`

## What doesn't belong here
- **Shared research** for the whole team: put it in `docs/`.
- **Deliverables this agent produced**: those are saved in `outputs/brand-creative-director/`.
- **Confidential documents** (signed leases, bank statements, IDs, personal data, insurance policies): this repository is **public**, so put them in `knowledge/brand-creative-director/private/`. That subfolder is git-ignored: the agent still reads it on your computer, but it is never pushed to GitHub.

## Tips
- Markdown, text, CSV and PDF work best. Start file names with a date so the newest is obvious, e.g. `2026-12-10-loi-coral-gables.pdf`.
- Keep files focused. A short summary note next to a long PDF helps the agent find what matters.
- Remove files that are out of date, or note in the file name that they are superseded.

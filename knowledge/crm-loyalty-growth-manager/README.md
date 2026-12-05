# Knowledge folder: CRM, Loyalty & Growth Manager

This is the reference shelf for the `crm-loyalty-growth-manager` agent (Omar). The agent reads **every file in this folder** before it answers, so put documents here that this expert should always take into account.

## What belongs here
- Loyalty program drafts and vendor options
- Customer list or POS exports (keep these in private/)
- Email/SMS campaign results
- Anything else specific to this role that is newer or more detailed than the shared research in `docs/`

## What doesn't belong here
- **Shared research** for the whole team: put it in `docs/`.
- **Deliverables this agent produced**: those are saved in `outputs/crm-loyalty-growth-manager/`.
- **Confidential documents** (signed leases, bank statements, IDs, personal data, insurance policies): this repository is **public**, so put them in `knowledge/crm-loyalty-growth-manager/private/`. That subfolder is git-ignored: the agent still reads it on your computer, but it is never pushed to GitHub.

## Tips
- Markdown, text, CSV and PDF work best. Start file names with a date so the newest is obvious, e.g. `2026-12-10-loi-coral-gables.pdf`.
- Keep files focused. A short summary note next to a long PDF helps the agent find what matters.
- Remove files that are out of date, or note in the file name that they are superseded.

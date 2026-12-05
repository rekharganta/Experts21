# Knowledge folder: Accountant & Tax Specialist

This is the reference shelf for the `accountant-tax-specialist` agent (Walter). Before it answers, the agent checks this folder and reads **only the files relevant to the question**, so give files clear names that say what they are.

## What belongs here
- Entity documents, EIN and tax registrations (keep these in private/)
- Chart of accounts and bookkeeping exports
- Letters from the IRS or Florida Department of Revenue
- Anything else specific to this role that is newer or more detailed than the shared research in `docs/`

## What doesn't belong here
- **Shared research** for the whole team: put it in `docs/`.
- **Deliverables this agent produced**: those are saved in `outputs/accountant-tax-specialist/`.
- **Confidential documents** (signed leases, bank statements, IDs, personal data, insurance policies): this repository is **public**, so put them in `knowledge/accountant-tax-specialist/private/`. That subfolder is git-ignored: the agent still reads it on your computer, but it is never pushed to GitHub.

## Tips
- The agent picks files by name, so name them clearly: date first, then what it is and which site or vendor, e.g. `2026-12-10-loi-coral-gables.pdf`.
- Markdown, text, CSV and PDF work best.
- Keep files focused. A short summary note next to a long PDF helps the agent find what matters.
- Remove files that are out of date, or note in the file name that they are superseded.

# Knowledge folder: Café Design & Buildout Manager

This is the reference shelf for the `cafe-design-buildout-manager` agent (Ingrid). Before it answers, the agent checks this folder and reads **only the files relevant to the question**, so give files clear names that say what they are.

## What belongs here
- Floor plans, as-built drawings and photos of the space
- Contractor bids and schedules
- Design inspiration and the landlord's tenant-improvement rules
- Anything else specific to this role that is newer or more detailed than the shared research in `docs/`

## What doesn't belong here
- **Shared research** for the whole team: put it in `docs/`.
- **Deliverables this agent produced**: those are saved in `outputs/cafe-design-buildout-manager/`.
- **Confidential documents** (signed leases, bank statements, IDs, personal data, insurance policies): this repository is **public**, so put them in `knowledge/cafe-design-buildout-manager/private/`. That subfolder is git-ignored: the agent still reads it on your computer, but it is never pushed to GitHub.

## Tips
- The agent picks files by name, so name them clearly: date first, then what it is and which site or vendor, e.g. `2026-12-10-loi-coral-gables.pdf`.
- Markdown, text, CSV and PDF work best.
- Keep files focused. A short summary note next to a long PDF helps the agent find what matters.
- Remove files that are out of date, or note in the file name that they are superseded.

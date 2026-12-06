# Experts21 web app

A small React site for talking to the Experts21 coffee-shop advisory team.

- **Sidebar.** Every expert, grouped by domain, with their first name, title, personality and model (opus, sonnet or haiku). Search by name or role.
- **Chat.** Click an expert to talk to them one-to-one. Answers stream in as they are written.
- **Ask the whole team.** Your question goes to the orchestrator (Marisol). She picks 1 to 5 experts and writes a brief for each. The experts answer in parallel, and she merges their answers into one, with disagreements and next steps. You can open each expert's answer under the merged one.

Your Anthropic API key stays on the server. The browser only talks to Netlify Functions (`/api/...`), and those call the Claude API with the key from an environment variable.

## What gets built from the repo

`npm run build` runs `scripts/build-team.mjs` first. It reads the repo at build time:

| From | Used for |
|---|---|
| `.claude/agents/*.md` | Each expert's instructions, model and color |
| `.claude/skills/*/SKILL.md` | The skills listed in each agent's `skills:`, included in full |
| `knowledge/<agent>/` | Each agent's own reference files (`.md`, `.txt`, `.csv`, `.json`, `.tsv`, `.docx`). Other file types are skipped with a warning. |
| `docs/` research (README and `01`–`12`) | Shared research, given to every agent |
| `docs/agent-brains.md` | Persona (first name, voice, style) and why each model was chosen |

It writes two generated files, which are git-ignored:
- `src/generated/team.json`: the public roster for the sidebar. It has no prompts.
- `netlify/lib/generated/agents.mjs`: the full system prompts, bundled only into the functions.

Edit an agent, a skill, a knowledge file or the research, push, and Netlify rebuilds the site with the change.

> **Private knowledge.** Files in `knowledge/<agent>/private/` are git-ignored, so Netlify never sees them, and the build skips them even locally. To include them in a deploy you build yourself, set `INCLUDE_PRIVATE_KNOWLEDGE=true`. Only do that for a site protected by your access code.

## Deploy to Netlify, step by step

You need a Netlify account (free is fine) and an Anthropic API key from the [Claude Console](https://console.anthropic.com/settings/keys).

1. **Import the repo.** In Netlify, choose **Add new project** > **Import an existing project** > **GitHub**, then pick `rekharganta/Experts21`. Allow access to the repo if GitHub asks.
2. **Leave the build settings alone.** The `netlify.toml` at the repo root already sets the base directory (`web`), the build command (`npm run build`), the publish folder (`dist`), the functions folder and Node 22. Netlify shows these as filled in from the file.
3. **Add two environment variables** before the first deploy, or redeploy after adding them. Go to **Project configuration** > **Environment variables** > **Add a variable**:
   - `ANTHROPIC_API_KEY`: your Anthropic API key. Leave the scope and deploy-context options at their defaults (all scopes, same value everywhere). Choosing scopes is a Pro/Enterprise feature; on the free plan every variable already reaches the functions. If you do limit scopes, keep **Functions** ticked.
   - `ACCESS_CODE`: any passphrase you choose. The site asks for it once per browser and sends it with every request. It stops strangers who find the URL from spending your API credit. The repo is public, so don't skip this.
4. **Deploy.** The variables only take effect after a new deploy. Open the **Deploys** page of your project and use **Trigger deploy** > **Deploy project**. If you can't find it, push any commit to `main` (or use the Netlify CLI below); either starts a fresh deploy. The build takes about a minute.

   **Netlify CLI alternative** (if the web UI won't cooperate), from the repo root on your computer:
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify link            # pick your Experts21 project
   netlify env:set ACCESS_CODE "your-passphrase"
   netlify env:set ANTHROPIC_API_KEY "sk-ant-..." --secret
   netlify deploy --build --prod
   ```
5. **Open the site.** Use the `*.netlify.app` link Netlify gives you. Enter your access code when asked, pick an expert or **Ask the whole team**, and ask a question.

Every push to `main` deploys again automatically.

### Optional settings

| Variable | What it does |
|---|---|
| `MODEL_OPUS`, `MODEL_SONNET`, `MODEL_HAIKU` | Override the model ID used for each family. Defaults: `claude-opus-5-5`, `claude-sonnet-5-5`, `claude-haiku-5-5`. |
| `DISABLE_FALLBACKS` | Set to `true` to turn off the server-side fallback (beta). By default it is on for Opus and Sonnet 5.5, so that if a request is refused it is retried on a fallback model. |
| `INCLUDE_PRIVATE_KNOWLEDGE` | Set to `true` at build time to include `knowledge/*/private/` files. See the note above. |

## Run it on your own computer

```bash
cd web
npm install
npm test          # builds the team, then tests the functions against a mock Claude API (no key needed)
```

To use the real API locally, install the [Netlify CLI](https://docs.netlify.com/cli/get-started/) and run `netlify dev` from the **repo root**. It reads `netlify.toml`, serves the site and the functions together, and uses the environment variables from your linked Netlify project (`netlify link`), or from a `web/.env` file you create yourself. Don't commit that file. `npm run dev` alone serves only the page; the chat then says the API isn't available.

## Limits and costs

- **60 seconds per request.** Netlify stops each function call after 60 seconds, including streamed answers. That's why "Ask the whole team" runs as three short steps (plan, experts in parallel, merge) driven by your browser, and why answers are asked to stay concise. If an answer is cut off, the chat says so. Ask a narrower question.
- **Big prompts, cached.** Each expert gets its skills, knowledge files and all the research, about 90,000 characters of instructions. Prompt caching makes repeat questions to the same expert much cheaper, but a team question still runs 3 to 7 model calls. Watch your usage in the Claude Console.
- **No tools.** Unlike the Claude Code agents in this repo, the web experts can't search the web, run code or save files. They work from the research as dated (5 Dec 2026) and tell you what to re-verify.
- **History stays in the browser tab.** Conversations aren't saved anywhere. Refreshing the page clears them.

Advice only: legal, tax, financial and insurance answers are not professional advice.

## Files

| Path | What it is |
|---|---|
| `scripts/build-team.mjs` | Reads the repo and generates the roster and system prompts |
| `netlify/functions/chat.mjs` | `POST /api/chat`: one expert, streamed (also answers team briefs) |
| `netlify/functions/team-plan.mjs` | `POST /api/team/plan`: the orchestrator picks experts and writes briefs (structured output) |
| `netlify/functions/team-synthesize.mjs` | `POST /api/team/synthesize`: the orchestrator merges the answers, streamed |
| `netlify/lib/claude.mjs` | Shared server code: access check, Claude API client, streaming, errors |
| `src/App.jsx`, `src/api.js`, `src/styles.css` | The React app |
| `test/smoke.mjs` | Function tests against a local mock of the Claude API |

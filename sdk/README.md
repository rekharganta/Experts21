# Ask Marcus from the command line (Claude Agent SDK)

`ask-marcus.mjs` runs **Marcus**, the `site-selection-advisor` agent, with the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview). It asks him one question and prints his answer.

- **Agent:** loaded from `../.claude/agents/site-selection-advisor.md` (his persona, instructions, model and 11 preloaded skills from `../.claude/skills/`). The script runs the session *as* that agent, like `claude --agent site-selection-advisor`.
- **Knowledge:** Marcus checks `../knowledge/site-selection-advisor/` (including the git-ignored `private/` subfolder) and reads the files the question needs. The script also tells him which files are there.
- **Research:** he reads `../docs/` as his instructions say.
- **Safety:** he can read, search the web and run `python3` for calculations. He cannot write or edit files or start other agents; any other tool is denied, without prompting. Each run stops at about 2 US dollars of usage (change it with `MARCUS_MAX_BUDGET_USD`).

## Requirements
- Node.js 18.14 or newer: check with `node --version`
- An Anthropic API key from the [Claude Console](https://platform.claude.com/) (Settings, API keys). Using it is billed to your Console account.

The SDK bundles Claude Code, so you don't need to install it separately.

## 1. Install
From the repository root:

```bash
cd sdk
```

```bash
npm install
```

## 2. Set your API key
macOS or Linux (bash/zsh), in the same terminal you'll run the script from:

```bash
export ANTHROPIC_API_KEY="sk-ant-your-key-here"
```

Windows PowerShell:

```powershell
$env:ANTHROPIC_API_KEY = "sk-ant-your-key-here"
```

The key lasts until you close the terminal. Don't put it in any file in this repository; the repository is public.

## 3. Run
Ask a question (quote it):

```bash
node ask-marcus.mjs "Is Brickell or Coral Gables a better first site for a 1,200 sq ft café, and what should I negotiate?"
```

Marcus's answer prints to the terminal. Progress lines (which files and tools he used, turns and cost) print in grey above it, on stderr, so you can save just the answer:

```bash
node ask-marcus.mjs "What occupancy cost can we afford in Wynwood?" > answer.md
```

## Check that Marcus loads (no API key needed)

```bash
node ask-marcus.mjs --check
```

This checks the agent file, his skills and his knowledge folder, then starts an SDK session without sending a prompt and asks the SDK which agents it loaded. No model call is made and nothing is billed. Expected output:

```
PASS  agent file .claude/agents/site-selection-advisor.md (name: site-selection-advisor, model: sonnet, persona: Marcus)
PASS  system prompt tells the agent to check knowledge/site-selection-advisor/
PASS  11 preloaded skills found in .claude/skills/
PASS  knowledge folder knowledge/site-selection-advisor/ with 1 document(s): Sample Landlord offer letter.docx
PASS  SDK loaded 32 of 32 project agents from .claude/agents/ (plus 7 built-in); site-selection-advisor is among them (model: sonnet)
PASS  SDK reports the model from the agent file (sonnet)

Marcus loads correctly. No model call was made.
```

## Notes
- **Other providers:** instead of `ANTHROPIC_API_KEY` you can set `CLAUDE_CODE_USE_BEDROCK=1`, `CLAUDE_CODE_USE_VERTEX=1` or `CLAUDE_CODE_USE_FOUNDRY=1` with that cloud's credentials ([SDK quickstart](https://code.claude.com/docs/en/agent-sdk/quickstart)).
- **Only this project's settings load** (`settingSources: ["project"]`): agents, skills and `CLAUDE.md` from this repository, not your personal `~/.claude` settings.
- **Changing Marcus:** edit `.claude/agents/site-selection-advisor.md` or add files to `knowledge/site-selection-advisor/`. The script picks up the changes on the next run.
- **Another agent:** change `AGENT` at the top of `ask-marcus.mjs` to any name in `.claude/agents/`. The knowledge folder follows the name, but the `--check` output and the allowed tools are written with Marcus in mind.
- Answers are advisory, not legal or financial advice.

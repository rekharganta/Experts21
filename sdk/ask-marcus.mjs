#!/usr/bin/env node
// Ask Marcus (the site-selection-advisor agent) a question with the Claude Agent SDK.
//
//   node ask-marcus.mjs "Is Brickell or Coral Gables a better first site?"
//   node ask-marcus.mjs --check      # verify the agent and knowledge folder load; no API call
//
// The agent definition comes from ../.claude/agents/site-selection-advisor.md (loaded by the SDK
// through settingSources: ["project"]), and his knowledge folder is ../knowledge/site-selection-advisor/.

import { query } from "@anthropic-ai/claude-agent-sdk";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AGENT = "site-selection-advisor";
const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const AGENT_FILE = join(REPO, ".claude", "agents", `${AGENT}.md`);
const KNOWLEDGE = join(REPO, "knowledge", AGENT);

// Marcus advises only: he may read, search and calculate, but not write files or start other agents.
// With permissionMode "dontAsk", any tool not listed here is denied instead of prompting.
const ALLOWED_TOOLS = ["Read", "Grep", "Glob", "Skill", "WebSearch", "WebFetch", "Bash(python3 *)"];

function sdkOptions() {
  return {
    cwd: REPO,
    settingSources: ["project"], // load .claude/agents, .claude/skills and CLAUDE.md from this repo only
    agent: AGENT,                // run the main thread as Marcus (like `claude --agent site-selection-advisor`)
    permissionMode: "dontAsk",
    allowedTools: ALLOWED_TOOLS,
    maxTurns: 30,
    maxBudgetUsd: Number(process.env.MARCUS_MAX_BUDGET_USD || 2),
  };
}

// ---- local checks: agent file and knowledge folder ----
function readAgentFile() {
  if (!existsSync(AGENT_FILE)) throw new Error(`Agent file not found: ${AGENT_FILE}`);
  const text = readFileSync(AGENT_FILE, "utf8");
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(`${AGENT_FILE} has no frontmatter`);
  const get = (key) => (fm[1].match(new RegExp(`^${key}:\\s*(.+)$`, "m")) || [])[1]?.replace(/^"|"$/g, "");
  const skills = [...fm[1].matchAll(/^\s+-\s+(\S+)/gm)].map((m) => m[1]);
  const persona = (text.match(/^- \*\*Name:\*\* (.+)$/m) || [])[1];
  return { name: get("name"), model: get("model"), skills, persona, mentionsKnowledge: text.includes(`knowledge/${AGENT}/`) };
}

function knowledgeFiles(dir = KNOWLEDGE) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return knowledgeFiles(p); // includes the git-ignored private/ folder
    return f === "README.md" ? [] : [relative(REPO, p)];
  });
}

// A prompt stream that never sends a message: the session starts and loads settings, but no model call is made.
function silentPrompt(signal) {
  return {
    async *[Symbol.asyncIterator]() {
      await new Promise((r) => signal.addEventListener("abort", r, { once: true }));
    },
  };
}

async function check() {
  let ok = true;
  const say = (pass, msg) => { console.log(`${pass ? "PASS" : "FAIL"}  ${msg}`); if (!pass) ok = false; };

  let a;
  try { a = readAgentFile(); } catch (e) { a = { skills: [] }; say(false, e.message); }
  if (a.name !== undefined) say(a.name === AGENT, `agent file ${relative(REPO, AGENT_FILE)} (name: ${a.name}, model: ${a.model}, persona: ${a.persona})`);
  say(Boolean(a.mentionsKnowledge), `system prompt tells the agent to check knowledge/${AGENT}/`);
  const missing = a.skills.filter((s) => !existsSync(join(REPO, ".claude", "skills", s, "SKILL.md")));
  say(missing.length === 0, `${a.skills.length} preloaded skills found in .claude/skills/${missing.length ? ` (missing: ${missing.join(", ")})` : ""}`);
  const files = knowledgeFiles();
  say(existsSync(join(KNOWLEDGE, "README.md")), `knowledge folder ${relative(REPO, KNOWLEDGE)}/ with ${files.length} document(s): ${files.map((f) => f.split("/").pop()).join(", ") || "none"}`);

  const stop = new AbortController();
  const q = query({ prompt: silentPrompt(stop.signal), options: sdkOptions() });
  try {
    const agents = await Promise.race([
      q.supportedAgents(),
      new Promise((_, rej) => setTimeout(() => rej(new Error("timed out after 60 s waiting for the SDK")), 60_000)),
    ]);
    const marcus = agents.find((x) => x.name === AGENT);
    const projectAgents = readdirSync(join(REPO, ".claude", "agents")).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3));
    const loaded = projectAgents.filter((n) => agents.some((x) => x.name === n)).length;
    say(Boolean(marcus), `SDK loaded ${loaded} of ${projectAgents.length} project agents from .claude/agents/ (plus ${agents.length - loaded} built-in); ${AGENT} ${marcus ? `is among them (model: ${marcus.model})` : "is MISSING"}`);
    if (marcus) say(marcus.model === a.model, `SDK reports the model from the agent file (${a.model})`);
  } catch (e) {
    say(false, `SDK session failed to start: ${e.message}`);
  } finally {
    stop.abort();
    q.close();
  }
  console.log(ok ? "\nMarcus loads correctly. No model call was made." : "\nSome checks failed.");
  process.exit(ok ? 0 : 1);
}

async function ask(question) {
  const authVars = ["ANTHROPIC_API_KEY", "CLAUDE_CODE_USE_BEDROCK", "CLAUDE_CODE_USE_VERTEX", "CLAUDE_CODE_USE_FOUNDRY"];
  if (!authVars.some((v) => process.env[v])) {
    console.error("ANTHROPIC_API_KEY is not set. See sdk/README.md. (Run with --check to test loading without a key.)");
    process.exit(2);
  }
  const files = knowledgeFiles();
  const prompt = [
    question,
    "",
    `(Your knowledge folder knowledge/${AGENT}/ currently holds: ${files.length ? files.join(", ") : "only its README"}. ` +
      "Follow your knowledge-folder procedure and read only what this question needs; for .docx files, extract the text with python3. " +
      "End with the list of documents you used.)",
  ].join("\n");

  const status = (s) => process.stderr.write(`\x1b[2m${s}\x1b[0m\n`);
  for await (const msg of query({ prompt, options: sdkOptions() })) {
    if (msg.type === "system" && msg.subtype === "init") {
      status(`· session started as ${AGENT} on ${msg.model}`);
    } else if (msg.type === "assistant") {
      for (const block of msg.message.content) {
        if (block.type === "tool_use") {
          const target = block.input?.file_path || block.input?.pattern || block.input?.query || block.input?.skill || block.input?.url || "";
          status(`· ${block.name} ${String(target).replace(REPO + "/", "")}`.trimEnd());
        }
      }
    } else if (msg.type === "result") {
      if (msg.subtype === "success") {
        console.log(msg.result);
        status(`· done in ${msg.num_turns} turns, about USD ${msg.total_cost_usd?.toFixed(2)}`);
      } else {
        console.error(`Marcus stopped early (${msg.subtype}): ${(msg.errors || []).join("; ")}`);
        process.exitCode = 1;
      }
    }
  }
}

const args = process.argv.slice(2);
if (args[0] === "--check") {
  await check();
} else if (args.length && args[0] !== "--help") {
  await ask(args.join(" "));
} else {
  console.log('Usage: node ask-marcus.mjs "your question"\n       node ask-marcus.mjs --check');
  process.exit(args.length ? 0 : 2);
}

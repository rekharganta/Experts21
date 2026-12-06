// POST /api/team/plan  { question, history? }  ->  { summary, experts: [{ agent, brief }] }
// Step 1 of "Ask the whole team": the orchestrator chooses the experts and briefs each one.
// (Each step is its own function call so every call stays inside Netlify's 60-second limit.)
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { handler, readBody, json, client, modelFor, team, HttpError, ORCHESTRATOR, trimHistory } from "../lib/claude.mjs";

const Plan = z.object({
  summary: z.string().describe("One or two sentences: what the question is really asking and how the team will answer it."),
  experts: z.array(z.object({
    agent: z.string().describe("Agent name exactly as in the roster, e.g. fpa-analyst"),
    brief: z.string().describe("Self-contained brief: the part this expert owns, the docs to lean on, constraints and what to deliver."),
  })),
});

export default handler(async (req) => {
  const body = await readBody(req);
  const question = String(body.question ?? "").slice(0, 20_000).trim();
  if (!question) throw new HttpError(400, "question is required.");
  const orch = team.agents[ORCHESTRATOR];
  const roster = team.roster.map((a) => `- ${a.name} (${a.firstName}, ${a.domain}): ${a.description}`).join("\n");
  const history = trimHistory(body.history);

  const content = [
    history ? `## Earlier in this conversation\n${history}` : "",
    `## New question from the consultant\n${question}`,
    `## Your task now: plan only\nFollow steps 1-3 of your Process (frame, select, brief). Choose the smallest set of experts that covers the question: 1 to 5. Include red-team-reviewer when money, a lease, a loan or a hire is at stake. In this app the experts run in parallel and cannot see each other's answers, so make every brief self-contained. You will merge their answers in a later step. Use only agent names from this roster:\n${roster}`,
  ].filter(Boolean).join("\n\n");

  const res = await client().messages.parse({
    model: modelFor(orch.model),
    max_tokens: 6000,
    output_config: { effort: "low", format: zodOutputFormat(Plan) },
    system: [{ type: "text", text: orch.system, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content }],
  });
  if (res.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined to plan this request.");
  const plan = res.parsed_output;
  if (!plan) throw new HttpError(502, "The orchestrator's plan could not be read. Try again.");

  const seen = new Set();
  const experts = plan.experts
    .filter((e) => Object.hasOwn(team.agents, e.agent) && e.agent !== ORCHESTRATOR && !seen.has(e.agent) && seen.add(e.agent))
    .slice(0, 5);
  if (!experts.length) throw new HttpError(502, "The orchestrator didn't pick any valid experts. Try rephrasing.");
  return json(200, { summary: plan.summary, experts });
});

export const config = { path: "/api/team/plan" };

// POST /api/team/synthesize  { question, history?, summary?, experts: [{ agent, answer }] }  ->  streamed final answer
// Step 3 of "Ask the whole team": the orchestrator reconciles the experts' answers into one.
import { handler, readBody, streamAgent, team, HttpError, ORCHESTRATOR, trimHistory } from "../lib/claude.mjs";

export default handler(async (req) => {
  const body = await readBody(req, 600_000);
  const question = String(body.question ?? "").slice(0, 20_000).trim();
  if (!question) throw new HttpError(400, "question is required.");
  const answers = (Array.isArray(body.experts) ? body.experts : [])
    .filter((e) => e && Object.hasOwn(team.agents, e.agent) && e.agent !== ORCHESTRATOR && typeof e.answer === "string")
    .slice(0, 6);
  if (!answers.length) throw new HttpError(400, "experts must include at least one answer.");
  const history = trimHistory(body.history);

  const content = [
    history ? `## Earlier in this conversation\n${history}` : "",
    `## Consultant's question\n${question}`,
    body.summary ? `## Your plan\n${String(body.summary).slice(0, 2000)}` : "",
    `## Expert answers\n` + answers.map((e) => {
      const a = team.agents[e.agent];
      return `<expert_answer agent="${e.agent}" name="${a.firstName}" title="${a.title}">\n${e.answer.slice(0, 20_000)}\n</expert_answer>`;
    }).join("\n\n"),
    `## Your task now\nFollow steps 6-7 of your Process (reconcile, synthesize) and write the one combined answer in your Final answer format. Check the experts' numbers against the research; where they disagree or a number doesn't match, say so and resolve it or flag it as an open decision. If no red-team review was included and money is at stake, add your own short challenge of the key assumptions. Keep it under about 700 words.`,
  ].filter(Boolean).join("\n\n");

  return streamAgent(req, { agentName: ORCHESTRATOR, messages: [{ role: "user", content }], maxTokens: 8000, effort: "medium" });
});

export const config = { path: "/api/team/synthesize" };

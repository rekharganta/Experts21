// POST /api/chat  { agent, messages }            chat with one expert
//                 { agent, brief, question }      answer a brief from the orchestrator (team mode)
import { handler, readBody, streamAgent, cleanMessages, HttpError, team, ORCHESTRATOR } from "../lib/claude.mjs";

export default handler(async (req) => {
  const body = await readBody(req);
  if (body.brief !== undefined) {
    if (body.agent === ORCHESTRATOR) throw new HttpError(400, "The orchestrator is not briefed as an expert.");
    const question = String(body.question ?? "").slice(0, 20_000).trim();
    const brief = String(body.brief ?? "").slice(0, 8_000).trim();
    if (!question || !brief) throw new HttpError(400, "question and brief are required.");
    const others = (Array.isArray(body.teammates) ? body.teammates : [])
      .filter((n) => typeof n === "string" && n !== body.agent && Object.hasOwn(team.agents, n))
      .map((n) => `${n} (${team.agents[n].firstName})`);
    const content = [
      `The expert-orchestrator (Marisol) is assembling a team answer for the consultant and has briefed you on your part.`,
      `## Consultant's question\n${question}`,
      `## Your brief\n${brief}`,
      others.length ? `## Also working on this\n${others.join(", ")}. Stay in your lane; note handoffs instead of covering their parts.` : "",
      `Answer in your standard output format in under about 400 words. The orchestrator will merge your answer with the others'.`,
    ].filter(Boolean).join("\n\n");
    return streamAgent(req, { agentName: body.agent, messages: [{ role: "user", content }], maxTokens: 6000, effort: "low" });
  }
  return streamAgent(req, { agentName: body.agent, messages: cleanMessages(body.messages) });
});

export const config = { path: "/api/chat" };

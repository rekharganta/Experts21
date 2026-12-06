// Shared helpers for the Netlify Functions. Runs only on the server: the API key never reaches the browser.
import Anthropic from "@anthropic-ai/sdk";
import { createHash, timingSafeEqual } from "node:crypto";
import team from "./generated/agents.mjs";

export { team };
export const ORCHESTRATOR = "expert-orchestrator";

const env = (k) => process.env[k];

// Agents name a model family in their frontmatter; map it to a Claude API model ID (overridable per family).
export function modelFor(alias) {
  const ids = {
    opus: env("MODEL_OPUS") || "claude-opus-5-5",
    sonnet: env("MODEL_SONNET") || "claude-sonnet-5-5",
    haiku: env("MODEL_HAIKU") || "claude-haiku-5-5",
  };
  if (alias === "inherit" || !alias) return ids.opus;
  return ids[alias] || alias; // a full model ID in the agent file is passed through
}

// Server-side refusal fallback (beta) for the Opus 5.5 / Sonnet 5.5 families; set DISABLE_FALLBACKS=true to turn it off.
const supportsFallback = (model) => /^claude-(opus|sonnet)-5-5/.test(model) && env("DISABLE_FALLBACKS") !== "true";

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

const sha = (s) => createHash("sha256").update(String(s)).digest();

// Every API route: POST only, server configured, and the caller knows the access code.
export function guard(req) {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  if (!env("ANTHROPIC_API_KEY")) return json(500, { error: "ANTHROPIC_API_KEY is not set. Add it in Netlify: Project configuration > Environment variables, then redeploy." });
  const code = env("ACCESS_CODE");
  if (!code) return json(500, { error: "ACCESS_CODE is not set. Add it in Netlify: Project configuration > Environment variables, then redeploy." });
  if (!timingSafeEqual(sha(req.headers.get("x-access-code") ?? ""), sha(code))) return json(401, { error: "Wrong or missing access code." });
  return null;
}

export async function readBody(req, maxBytes = 300_000) {
  const text = await req.text();
  if (text.length > maxBytes) throw new HttpError(413, "Request is too large.");
  try { return JSON.parse(text || "{}"); } catch { throw new HttpError(400, "Body must be JSON."); }
}

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export function agentOrThrow(name) {
  const a = typeof name === "string" && Object.hasOwn(team.agents, name) ? team.agents[name] : null;
  if (!a) throw new HttpError(400, `Unknown agent: ${String(name).slice(0, 80)}`);
  return a;
}

// Conversation history from the browser: alternating user/assistant text, ending with the user.
export function cleanMessages(messages, { max = 30, maxChars = 30_000 } = {}) {
  if (!Array.isArray(messages) || !messages.length) throw new HttpError(400, "messages must be a non-empty array.");
  const out = messages.slice(-max).map((m) => {
    if (!m || !["user", "assistant"].includes(m.role) || typeof m.content !== "string" || !m.content.trim())
      throw new HttpError(400, "Each message needs role user|assistant and text content.");
    return { role: m.role, content: m.content.slice(0, maxChars) };
  });
  while (out.length && out[0].role !== "user") out.shift();
  if (!out.length || out.at(-1).role !== "user") throw new HttpError(400, "The last message must be from the user.");
  return out;
}

export function client() {
  return new Anthropic({ maxRetries: 1, timeout: 55_000 }); // reads ANTHROPIC_API_KEY; stays inside Netlify's 60 s limit
}

function friendlyError(err) {
  if (err instanceof Anthropic.AuthenticationError) return "The Anthropic API rejected the key. Check ANTHROPIC_API_KEY in Netlify.";
  if (err instanceof Anthropic.PermissionDeniedError) return "This API key isn't allowed to use that model.";
  if (err instanceof Anthropic.NotFoundError) return "Model not found. Check the MODEL_* environment variables.";
  if (err instanceof Anthropic.RateLimitError) return "Rate limited by the Anthropic API. Wait a moment and try again.";
  if (err instanceof Anthropic.BadRequestError) return `The API rejected the request: ${err.message}`;
  if (err instanceof Anthropic.APIError) return `Anthropic API error ${err.status ?? ""}: ${err.message}`;
  if (err?.name === "AbortError" || err instanceof Anthropic.APIUserAbortError) return "Stopped.";
  return `Server error: ${err?.message ?? err}`;
}

// Stream one agent's reply to the browser as newline-delimited JSON events:
//   {"t":"meta","agent","model"} {"t":"thinking"} {"t":"text","text"} {"t":"done","stop","usage"} {"t":"error","message"}
export function streamAgent(req, { agentName, messages, maxTokens = 8000, effort }) {
  const agent = agentOrThrow(agentName);
  const model = modelFor(agent.model);
  const params = {
    model,
    max_tokens: maxTokens,
    system: [{ type: "text", text: agent.system, cache_control: { type: "ephemeral" } }],
    messages,
    ...(effort ? { output_config: { effort } } : {}),
  };
  const api = client();
  const stream = supportsFallback(model)
    ? api.beta.messages.stream({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" })
    : api.messages.stream(params);
  req.signal?.addEventListener("abort", () => stream.abort(), { once: true });

  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (obj) => controller.enqueue(enc.encode(JSON.stringify(obj) + "\n"));
      try {
        send({ t: "meta", agent: agentName, model });
        for await (const event of stream) {
          if (event.type === "content_block_start" && event.content_block.type === "thinking") send({ t: "thinking" });
          else if (event.type === "content_block_delta" && event.delta.type === "text_delta") send({ t: "text", text: event.delta.text });
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ t: "error", message: "The model declined to answer this request." });
        send({ t: "done", stop: final.stop_reason, model: final.model, usage: final.usage });
      } catch (err) {
        send({ t: "error", message: friendlyError(err) });
      } finally {
        controller.close();
      }
    },
    cancel() { stream.abort(); },
  });
  return new Response(body, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store" } });
}

// Wrap a handler: guard, then turn HttpError / unexpected errors into JSON responses.
export function handler(fn) {
  return async (req, context) => {
    const blocked = guard(req);
    if (blocked) return blocked;
    try {
      return await fn(req, context);
    } catch (err) {
      if (err instanceof HttpError) return json(err.status, { error: err.message });
      return json(502, { error: friendlyError(err) });
    }
  };
}

export const trimHistory = (history) =>
  (Array.isArray(history) ? history : [])
    .filter((m) => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
    .slice(-6)
    .map((m) => `${m.role === "user" ? "Consultant" : "Team answer"}: ${m.content.slice(0, 4000)}`)
    .join("\n\n");

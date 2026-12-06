// Smoke test for the Netlify Functions. Runs the real handlers against a local mock of the Claude API,
// so it needs no API key and makes no network calls. Run with: npm test
import http from "node:http";
import assert from "node:assert/strict";

const requests = [];
const sse = (res, events) => {
  res.writeHead(200, { "content-type": "text/event-stream" });
  for (const [type, data] of events) res.write(`event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`);
  res.end();
};
const message = (model, content, stop = "end_turn") => ({
  id: "msg_test", type: "message", role: "assistant", model, content, stop_reason: stop, stop_sequence: null,
  usage: { input_tokens: 10, output_tokens: 5 },
});

const mock = http.createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const body = JSON.parse(raw);
  requests.push({ url: req.url, headers: req.headers, body });
  if (body.stream) {
    const m = message(body.model, [], null);
    return sse(res, [
      ["message_start", { message: m }],
      ["content_block_start", { index: 0, content_block: { type: "text", text: "" } }],
      ["content_block_delta", { index: 0, delta: { type: "text_delta", text: "Hello from " } }],
      ["content_block_delta", { index: 0, delta: { type: "text_delta", text: "the mock." } }],
      ["content_block_stop", { index: 0 }],
      ["message_delta", { delta: { stop_reason: "end_turn", stop_sequence: null }, usage: { output_tokens: 5 } }],
      ["message_stop", {}],
    ]);
  }
  // Non-streaming: the planning call with structured output.
  const plan = { summary: "Test plan.", experts: [
    { agent: "fpa-analyst", brief: "Run break-even." },
    { agent: "fpa-analyst", brief: "Duplicate, should be dropped." },
    { agent: "not-a-real-agent", brief: "Should be dropped." },
    { agent: "red-team-reviewer", brief: "Challenge it." },
  ] };
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify(message(body.model, [{ type: "text", text: JSON.stringify(plan) }])));
});
await new Promise((r) => mock.listen(0, "127.0.0.1", r));
process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${mock.address().port}`;
process.env.ANTHROPIC_API_KEY = "test-key-not-real";
process.env.ACCESS_CODE = "letmein";

const { default: chat } = await import("../netlify/functions/chat.mjs");
const { default: plan } = await import("../netlify/functions/team-plan.mjs");
const { default: synth } = await import("../netlify/functions/team-synthesize.mjs");

const call = (fn, body, { code = "letmein", method = "POST" } = {}) =>
  fn(new Request("http://localhost/api", {
    method, headers: { "content-type": "application/json", ...(code ? { "x-access-code": code } : {}) },
    ...(method === "POST" ? { body: JSON.stringify(body) } : {}),
  }), {});
const events = async (res) => (await res.text()).trim().split("\n").map((l) => JSON.parse(l));

let passed = 0;
async function test(name, fn) { await fn(); passed++; console.log(`ok - ${name}`); }

await test("rejects GET", async () => assert.equal((await call(chat, null, { method: "GET" })).status, 405));
await test("rejects a missing access code", async () => assert.equal((await call(chat, {}, { code: "" })).status, 401));
await test("rejects a wrong access code", async () => assert.equal((await call(chat, {}, { code: "nope" })).status, 401));
await test("reports a missing API key", async () => {
  delete process.env.ANTHROPIC_API_KEY;
  const res = await call(chat, {});
  process.env.ANTHROPIC_API_KEY = "test-key-not-real";
  assert.equal(res.status, 500);
  assert.match((await res.json()).error, /ANTHROPIC_API_KEY/);
});
await test("rejects an unknown agent", async () => {
  const res = await call(chat, { agent: "nobody", messages: [{ role: "user", content: "hi" }] });
  assert.equal(res.status, 400);
});
await test("rejects history that doesn't end with the user", async () => {
  const res = await call(chat, { agent: "fpa-analyst", messages: [{ role: "user", content: "hi" }, { role: "assistant", content: "yo" }] });
  assert.equal(res.status, 400);
});

await test("streams a single-expert chat (haiku, no fallback beta)", async () => {
  requests.length = 0;
  const { roster } = (await import("../netlify/lib/generated/agents.mjs")).default;
  const haiku = roster.find((a) => a.model === "haiku");
  assert.ok(haiku, "roster has a haiku agent");
  const ev = await events(await call(chat, { agent: haiku.name, messages: [{ role: "user", content: "hi" }] }));
  assert.deepEqual(ev.map((e) => e.t), ["meta", "text", "text", "done"]);
  assert.equal(ev.filter((e) => e.t === "text").map((e) => e.text).join(""), "Hello from the mock.");
  const sent = requests[0];
  assert.equal(sent.body.model, "claude-haiku-5-5");
  assert.match(sent.headers.authorization ?? sent.headers["x-api-key"] ?? "", /test-key-not-real/); // key is sent server-side only
  assert.equal(sent.body.system[0].cache_control.type, "ephemeral");
  assert.ok(sent.body.system[0].text.length > 10_000, "system prompt includes skills and research");
  assert.equal(sent.body.fallbacks, undefined);
});

await test("opus agent uses the fallback beta", async () => {
  requests.length = 0;
  await events(await call(chat, { agent: "fpa-analyst", messages: [{ role: "user", content: "hi" }] }));
  const sent = requests[0];
  assert.equal(sent.body.model, "claude-opus-5-5");
  assert.equal(sent.body.fallbacks, "default");
  assert.match(sent.headers["anthropic-beta"] ?? "", /server-side-fallback-2026-07-01/);
});

await test("team plan: validates, dedupes and drops unknown agents", async () => {
  requests.length = 0;
  const res = await call(plan, { question: "Can we afford Brickell?" });
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.deepEqual(body.experts.map((e) => e.agent), ["fpa-analyst", "red-team-reviewer"]);
  assert.equal(requests[0].body.output_config.format.type, "json_schema");
  assert.match(requests[0].body.messages[0].content, /fpa-analyst/);
});

await test("team brief: expert answers its part", async () => {
  requests.length = 0;
  const ev = await events(await call(chat, { agent: "fpa-analyst", brief: "Run break-even.", question: "Afford Brickell?", teammates: ["red-team-reviewer"] }));
  assert.equal(ev.at(-1).t, "done");
  assert.match(requests[0].body.messages[0].content, /Your brief/);
  assert.equal(requests[0].body.output_config.effort, "low");
});

await test("team brief: orchestrator can't be briefed", async () => {
  const res = await call(chat, { agent: "expert-orchestrator", brief: "x", question: "y" });
  assert.equal(res.status, 400);
});

await test("team synthesize: merges expert answers", async () => {
  requests.length = 0;
  const ev = await events(await call(synth, { question: "Afford Brickell?", experts: [
    { agent: "fpa-analyst", answer: "Break-even is 310 cups a day." },
    { agent: "red-team-reviewer", answer: "Rent assumption is optimistic." },
  ] }));
  assert.equal(ev.at(-1).t, "done");
  const content = requests[0].body.messages[0].content;
  assert.match(content, /<expert_answer agent="fpa-analyst"/);
  assert.match(content, /310 cups/);
});

await test("API errors become a friendly error event", async () => {
  const saved = process.env.ANTHROPIC_BASE_URL;
  process.env.ANTHROPIC_BASE_URL = "http://127.0.0.1:1"; // nothing listens here
  const ev = await events(await call(chat, { agent: "fpa-analyst", messages: [{ role: "user", content: "hi" }] }));
  process.env.ANTHROPIC_BASE_URL = saved;
  assert.equal(ev.at(-1).t, "error");
});

mock.close();
console.log(`\n${passed} tests passed`);

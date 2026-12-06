import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import teamData from "./generated/team.json";
import { ApiError, getAccessCode, postJson, setAccessCode, streamEvents } from "./api.js";

const TEAM = "team";
const agents = teamData.agents;
const byName = Object.fromEntries(agents.map((a) => [a.name, a]));
const orchestrator = agents.find((a) => a.isOrchestrator);
const experts = agents.filter((a) => !a.isOrchestrator);
const domains = [...new Set(experts.map((a) => a.domain))];

const TEAM_EXAMPLES = [
  "Compare Coral Gables and Wynwood for our first café: true yearly occupancy cost, break-even tickets a day, permit and lease worries, and which you'd pick.",
  "We have USD 150,000 of our own money. How much more do we need to open, and should we use an SBA 7(a) loan, equipment leasing or an investor?",
  "What are the three biggest things that could make this coffee shop fail in its first year, and what should we do about each?",
];

const Markdown = ({ text }) => <div className="md"><ReactMarkdown remarkPlugins={[remarkGfm]}>{text}</ReactMarkdown></div>;

function Avatar({ agent, size = 36 }) {
  return (
    <span className={`avatar c-${agent.color}`} style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden>
      {agent.isOrchestrator ? "★" : agent.firstName[0]}
    </span>
  );
}

const ModelBadge = ({ model }) => <span className={`badge m-${model}`}>{model}</span>;

function Sidebar({ selected, onSelect, filter, setFilter, open }) {
  const f = filter.trim().toLowerCase();
  const match = (a) => !f || [a.firstName, a.title, a.name, a.domain, a.voice].some((s) => s.toLowerCase().includes(f));
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <div className="brand-title">☕ Experts21</div>
        <div className="brand-sub">Miami specialty coffee shop advisory team</div>
      </div>
      <button className={`team-btn ${selected === TEAM ? "active" : ""}`} onClick={() => onSelect(TEAM)}>
        <Avatar agent={orchestrator} size={34} />
        <span>
          <strong>Ask the whole team</strong>
          <small>{orchestrator.firstName} routes it to the right experts and merges their answers</small>
        </span>
      </button>
      <input className="search" placeholder="Search experts…" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Search experts" />
      <nav className="agent-list">
        {domains.map((d) => {
          const list = experts.filter((a) => a.domain === d && match(a));
          if (!list.length) return null;
          return (
            <section key={d}>
              <h3>{d}</h3>
              {list.map((a) => (
                <button key={a.name} className={`agent-item ${selected === a.name ? "active" : ""}`} onClick={() => onSelect(a.name)} title={a.description}>
                  <Avatar agent={a} />
                  <span className="agent-text">
                    <span className="agent-row"><strong>{a.firstName}</strong><ModelBadge model={a.model} /></span>
                    <span className="agent-title">{a.title}</span>
                    <span className="agent-voice">{a.voice}</span>
                  </span>
                </button>
              ))}
            </section>
          );
        })}
      </nav>
    </aside>
  );
}

function Profile({ selected }) {
  if (selected === TEAM) {
    return (
      <header className="profile">
        <Avatar agent={orchestrator} size={48} />
        <div>
          <h1>The whole team <span className="via">via {orchestrator.firstName}, the {orchestrator.title}</span></h1>
          <p>{orchestrator.firstName} picks 1–5 experts for your question, briefs each one, runs them in parallel, then merges their answers into one with the disagreements and next steps. <ModelBadge model={orchestrator.model} /></p>
        </div>
      </header>
    );
  }
  const a = byName[selected];
  return (
    <header className="profile">
      <Avatar agent={a} size={48} />
      <div>
        <h1>{a.firstName} <span className="via">{a.title} · <code>{a.name}</code></span></h1>
        <p><em>{a.voice}</em> {a.style}</p>
        <p className="meta">
          <ModelBadge model={a.model} /> {a.modelReason}
          {" · "}Knowledge: {a.knowledgeFiles.length ? a.knowledgeFiles.join(", ") : "none yet"}
        </p>
      </div>
    </header>
  );
}

function ExpertPanel({ e }) {
  const a = byName[e.agent];
  const label = { waiting: "waiting", thinking: "thinking…", streaming: "writing…", done: "done", error: "error" }[e.status];
  return (
    <details className="expert-panel" open={e.status === "error"}>
      <summary>
        <Avatar agent={a} size={24} /> <strong>{a.firstName}</strong> <span className="muted">{a.title}</span>
        <span className={`status s-${e.status}`}>{label}</span>
      </summary>
      <p className="brief"><strong>Brief:</strong> {e.brief}</p>
      {e.text && <Markdown text={e.text} />}
      {e.error && <p className="error">{e.error}</p>}
    </details>
  );
}

function Message({ m }) {
  if (m.role === "user") return <div className="msg user"><div className="bubble">{m.text}</div></div>;
  const a = m.kind === "team" ? orchestrator : byName[m.agent];
  return (
    <div className="msg assistant">
      <Avatar agent={a} size={32} />
      <div className="bubble">
        <div className="who">{m.kind === "team" ? "The team" : a.firstName}{m.model && <span className="muted"> · {m.model}</span>}</div>
        {m.kind === "team" && (
          <div className="team-work">
            {m.status === "planning" && <p className="muted pulse">{orchestrator.firstName} is choosing the experts…</p>}
            {m.summary && <p className="muted">{m.summary}</p>}
            {m.experts?.map((e) => <ExpertPanel key={e.agent} e={e} />)}
            {m.status === "synthesizing" && !m.text && <p className="muted pulse">{orchestrator.firstName} is merging the answers…</p>}
          </div>
        )}
        {m.kind !== "team" && m.status === "thinking" && !m.text && <p className="muted pulse">{a.firstName} is thinking…</p>}
        {m.text && <Markdown text={m.text} />}
        {m.error && <p className="error">{m.error}</p>}
      </div>
    </div>
  );
}

function AccessCode({ onClose }) {
  const [code, setCode] = useState(getAccessCode());
  return (
    <div className="modal-bg" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={(e) => { e.preventDefault(); setAccessCode(code.trim()); onClose(); }}>
        <h2>Access code</h2>
        <p>Enter the <code>ACCESS_CODE</code> you set in Netlify. It's saved in this browser only.</p>
        <input autoFocus type="password" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Access code" />
        <div className="row"><button type="button" onClick={onClose}>Cancel</button><button type="submit" className="primary">Save</button></div>
      </form>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(TEAM);
  const [threads, setThreads] = useState({});
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("");
  const [busy, setBusy] = useState({});
  const [showCode, setShowCode] = useState(!getAccessCode());
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const controllers = useRef({});
  const endRef = useRef(null);
  const messages = threads[selected] || [];

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages]);

  const updateLast = (key, fn) =>
    setThreads((t) => {
      const list = [...(t[key] || [])];
      list[list.length - 1] = fn(list[list.length - 1]);
      return { ...t, [key]: list };
    });

  const handleError = (err, key) => {
    if (err.name === "AbortError") return updateLast(key, (m) => ({ ...m, status: "done", error: m.error || "Stopped." }));
    if (err instanceof ApiError && err.status === 401) setShowCode(true);
    updateLast(key, (m) => ({ ...m, status: "error", error: err.message }));
  };

  const applyEvent = (m, ev) => {
    if (ev.t === "meta") return { ...m, model: ev.model };
    if (ev.t === "thinking") return { ...m, status: m.text ? m.status : "thinking" };
    if (ev.t === "text") return { ...m, status: "streaming", text: (m.text || "") + ev.text };
    if (ev.t === "done") return { ...m, status: m.status === "error" ? "error" : "done", ...(ev.stop === "max_tokens" ? { error: "The answer hit the length limit." } : {}) };
    if (ev.t === "error") return { ...m, status: "error", error: ev.message };
    return m;
  };

  async function askAgent(name, text, signal) {
    const history = (threads[name] || []).filter((m) => m.text && (m.role === "user" || m.status === "done"))
      .map((m) => ({ role: m.role, content: m.text }));
    setThreads((t) => ({ ...t, [name]: [...(t[name] || []), { role: "user", text }, { role: "assistant", agent: name, status: "thinking", text: "" }] }));
    await streamEvents("/api/chat", { agent: name, messages: [...history, { role: "user", content: text }] },
      (ev) => updateLast(name, (m) => applyEvent(m, ev)), signal);
  }

  async function askTeam(question, signal) {
    const prior = threads[TEAM] || [];
    const history = prior.filter((m) => m.role === "user" || (m.kind === "team" && m.status === "done" && m.text))
      .map((m) => ({ role: m.role, content: m.text }));
    setThreads((t) => ({ ...t, [TEAM]: [...prior, { role: "user", text: question }, { role: "assistant", kind: "team", status: "planning", experts: [], text: "" }] }));

    const plan = await postJson("/api/team/plan", { question, history }, signal);
    updateLast(TEAM, (m) => ({ ...m, status: "experts", summary: plan.summary, experts: plan.experts.map((e) => ({ ...e, status: "waiting", text: "" })) }));

    const setExpert = (agent, fn) => updateLast(TEAM, (m) => ({ ...m, experts: m.experts.map((e) => (e.agent === agent ? fn(e) : e)) }));
    const teammates = plan.experts.map((e) => e.agent);
    const results = await Promise.allSettled(plan.experts.map(async (e) => {
      let answer = "";
      let failed = null;
      await streamEvents("/api/chat", { agent: e.agent, brief: e.brief, question, teammates }, (ev) => {
        if (ev.t === "text") answer += ev.text;
        if (ev.t === "error") failed = ev.message;
        setExpert(e.agent, (x) => applyEvent(x, ev));
      }, signal).catch((err) => { failed = err.message; setExpert(e.agent, (x) => ({ ...x, status: "error", error: err.message })); throw err; });
      return { agent: e.agent, answer: failed ? `${answer}\n\n[This expert's answer is incomplete: ${failed}]` : answer };
    }));
    if (signal.aborted) throw new DOMException("Stopped", "AbortError");
    const answers = results.filter((r) => r.status === "fulfilled" && r.value.answer.trim()).map((r) => r.value);
    if (!answers.length) throw new Error("None of the experts could answer. Check the errors above and try again.");

    updateLast(TEAM, (m) => ({ ...m, status: "synthesizing" }));
    await streamEvents("/api/team/synthesize", { question, history, summary: plan.summary, experts: answers },
      (ev) => updateLast(TEAM, (m) => {
        const next = applyEvent(m, ev);
        return ev.t === "thinking" ? { ...next, status: "synthesizing" } : next;
      }), signal);
  }

  async function send(text) {
    const q = text.trim();
    const key = selected;
    if (!q || busy[key]) return;
    if (!getAccessCode()) { setShowCode(true); return; }
    setInput("");
    const ctrl = new AbortController();
    controllers.current[key] = ctrl;
    setBusy((b) => ({ ...b, [key]: true }));
    try {
      await (key === TEAM ? askTeam(q, ctrl.signal) : askAgent(key, q, ctrl.signal));
    } catch (err) {
      handleError(err, key);
    } finally {
      setBusy((b) => ({ ...b, [key]: false }));
    }
  }

  const current = selected === TEAM ? orchestrator : byName[selected];
  const examples = useMemo(() => (selected === TEAM ? TEAM_EXAMPLES : [
    `What should I know first about your area, ${current.firstName}?`,
    `What are the top three decisions in your area before we sign a lease?`,
  ]), [selected, current.firstName]);

  return (
    <div className="app">
      <button className="menu-btn" onClick={() => setSidebarOpen((o) => !o)} aria-label="Show experts">☰ Experts</button>
      <Sidebar selected={selected} onSelect={(k) => { setSelected(k); setSidebarOpen(false); }} filter={filter} setFilter={setFilter} open={sidebarOpen} />
      <main className="chat">
        <Profile selected={selected} />
        <div className="messages">
          {!messages.length && (
            <div className="empty">
              <p>{selected === TEAM ? "Ask a question that touches several areas: money, site, legal, marketing…" : current.description}</p>
              {examples.map((ex) => <button key={ex} className="example" onClick={() => send(ex)}>{ex}</button>)}
            </div>
          )}
          {messages.map((m, i) => <Message key={i} m={m} />)}
          <div ref={endRef} />
        </div>
        <form className="composer" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
            placeholder={selected === TEAM ? "Ask the whole team…" : `Ask ${current.firstName}…`}
            rows={2}
          />
          {busy[selected]
            ? <button type="button" className="stop" onClick={() => controllers.current[selected]?.abort()}>Stop</button>
            : <button type="submit" className="primary" disabled={!input.trim()}>Send</button>}
        </form>
        <footer className="foot">
          Advice only, not legal, tax or financial advice. Research dated 5 Dec 2026.
          <button className="link" onClick={() => setShowCode(true)}>{getAccessCode() ? "Change access code" : "Set access code"}</button>
        </footer>
      </main>
      {showCode && <AccessCode onClose={() => setShowCode(false)} />}
    </div>
  );
}

// Browser-side calls to the Netlify Functions. No API key here: the functions hold it.
const CODE_KEY = "experts21-access-code";
export const getAccessCode = () => localStorage.getItem(CODE_KEY) || "";
export const setAccessCode = (c) => (c ? localStorage.setItem(CODE_KEY, c) : localStorage.removeItem(CODE_KEY));

export class ApiError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function post(url, payload, signal) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", "x-access-code": getAccessCode() },
    body: JSON.stringify(payload),
    signal,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status}).`;
    try { message = (await res.json()).error || message; } catch { /* not JSON */ }
    if (res.status === 404) message = "The API isn't available here. Run the site with `netlify dev` or deploy it to Netlify.";
    throw new ApiError(res.status, message);
  }
  return res;
}

export const postJson = async (url, payload, signal) => (await post(url, payload, signal)).json();

// Reads the newline-delimited JSON events streamed by the functions.
export async function streamEvents(url, payload, onEvent, signal) {
  const res = await post(url, payload, signal);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let sawDone = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const event = JSON.parse(line);
      if (event.t === "done" || event.t === "error") sawDone = true;
      onEvent(event);
    }
  }
  if (!sawDone) onEvent({ t: "error", message: "The answer was cut off (the server stops each request after 60 seconds). Ask for a shorter answer or split the question." });
}

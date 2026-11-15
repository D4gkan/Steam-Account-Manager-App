// src/offscreen/notary-worker.ts
var STEAM_API_HOST = "api.steampowered.com";
var MAX_SENT_BYTES = 4096;
var MAX_RECV_BYTES = 16384;
var SESSION_TIMEOUT_MS = 15e3;
var VERDICT_TIMEOUT_MS = 9e4;
var tlsn = null;
function loadTlsn() {
  if (!tlsn) {
    tlsn = (async () => {
      const url = new URL("../vendor/tlsn-wasm/tlsn_wasm.js", import.meta.url).href;
      const module = await import(url);
      await module.default();
      await module.initialize(
        { level: "Warn", crate_filters: [], span_events: void 0 },
        // Proxy mode is light; a few threads are plenty and a laptop keeps the rest.
        Math.max(1, Math.min(navigator.hardwareConcurrency || 2, 4))
      );
      return module;
    })();
    tlsn.catch(() => {
      tlsn = null;
    });
  }
  return tlsn;
}
function openChannel(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.binaryType = "arraybuffer";
    const queue = [];
    let waiting = null;
    let closed = false;
    ws.onopen = () => resolve({
      read: () => {
        const next = queue.shift();
        if (next) return Promise.resolve(next);
        if (closed) return Promise.resolve(null);
        return new Promise((res) => {
          waiting = res;
        });
      },
      write: async (data) => {
        if (closed) throw new Error("notary connection closed");
        ws.send(data.slice());
      },
      close: async () => {
        closed = true;
        ws.close();
      }
    });
    ws.onmessage = (event) => {
      const data = new Uint8Array(event.data);
      if (waiting) {
        const give = waiting;
        waiting = null;
        give(data);
      } else queue.push(data);
    };
    ws.onclose = () => {
      closed = true;
      if (waiting) {
        const give = waiting;
        waiting = null;
        give(null);
      }
    };
    ws.onerror = () => {
      if (!closed) {
        closed = true;
        reject(new Error("notary unreachable"));
      }
    };
  });
}
function openSession(verifier, token) {
  const ws = new WebSocket(`${verifier}/session`);
  const inbox = [];
  let wake = null;
  let failure = null;
  const signal = () => {
    const w = wake;
    wake = null;
    w?.();
  };
  ws.onopen = () => ws.send(JSON.stringify({ type: "register", token }));
  ws.onmessage = (event) => {
    try {
      inbox.push(JSON.parse(String(event.data)));
    } catch {
    }
    signal();
  };
  ws.onerror = () => {
    failure = failure ?? "notary unreachable";
    signal();
  };
  ws.onclose = () => {
    failure = failure ?? "notary closed the session";
    signal();
  };
  async function next(type, timeoutMs) {
    const deadline = Date.now() + timeoutMs;
    for (; ; ) {
      const at = inbox.findIndex((m) => m.type === type || m.type === "error");
      if (at >= 0) {
        const message = inbox.splice(at, 1)[0];
        if (message.type === "error") throw new Error(`notary: ${message.message}`);
        return message;
      }
      if (failure) throw new Error(failure);
      const left = deadline - Date.now();
      if (left <= 0) throw new Error(`notary: no ${type} in time`);
      await new Promise((res) => {
        wake = res;
        setTimeout(res, Math.min(left, 1e3));
      });
    }
  }
  return { next, close: () => ws.close() };
}
function occurrences(bytes, secret) {
  const found = [];
  if (secret.length === 0) return found;
  outer: for (let i = 0; i + secret.length <= bytes.length; i += 1) {
    for (let j = 0; j < secret.length; j += 1) if (bytes[i + j] !== secret[j]) continue outer;
    found.push([i, i + secret.length]);
    i += secret.length - 1;
  }
  return found;
}
async function prove(job) {
  const { Prover } = await loadTlsn();
  const session = openSession(job.verifier, job.token);
  let prover = null;
  try {
    const { sessionId } = await session.next("session_registered", SESSION_TIMEOUT_MS);
    prover = new Prover({
      server_name: STEAM_API_HOST,
      mode: "Proxy",
      max_sent_data: MAX_SENT_BYTES,
      max_sent_records: void 0,
      max_recv_data_online: void 0,
      max_recv_data: MAX_RECV_BYTES,
      max_recv_records_online: void 0,
      defer_decryption_from_start: void 0,
      network: "Latency",
      client_auth: void 0,
      root_certs: void 0
    });
    await prover.setup(await openChannel(`${job.verifier}/verifier?sessionId=${encodeURIComponent(sessionId)}`));
    const bytes = (text) => Array.from(new TextEncoder().encode(text));
    await prover.send_request(void 0, {
      uri: job.uri,
      method: "GET",
      headers: /* @__PURE__ */ new Map([
        ["Host", bytes(STEAM_API_HOST)],
        // The server ends the stream after one answer, which is what ends the proof.
        ["Connection", bytes("close")],
        // Plain bytes: csboard reads the JSON straight out of the proved transcript.
        ["Accept-Encoding", bytes("identity")]
      ]),
      body: void 0
    });
    const transcript = prover.transcript();
    const sent = new Uint8Array(transcript.sent);
    const hidden = occurrences(sent, new TextEncoder().encode(job.secret));
    if (hidden.length === 0) throw new Error("access token not found in the request");
    const disclosed = [];
    let at = 0;
    for (const [start, end] of hidden) {
      if (start > at) disclosed.push({ start: at, end: start });
      at = end;
    }
    if (at < sent.length) disclosed.push({ start: at, end: sent.length });
    await prover.reveal({
      sent: disclosed,
      recv: [{ start: 0, end: transcript.recv.length }],
      server_identity: true
    }, null);
    const verdict = await session.next("session_completed", VERDICT_TIMEOUT_MS);
    return { accepted: verdict.accepted === true, reason: verdict.reason ?? null };
  } finally {
    try {
      prover?.free();
    } catch {
    }
    session.close();
  }
}
self.onmessage = (event) => {
  const { id, job } = event.data;
  prove(job).then(
    (outcome) => self.postMessage({ id, outcome }),
    (error) => self.postMessage({ id, error: error instanceof Error ? error.message : String(error) })
  );
};

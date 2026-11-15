(() => {
  // src/shared/notary-protocol.ts
  var NOTARY_OFFSCREEN_TARGET = "csboard-notary-offscreen";

  // src/offscreen/notary.ts
  var worker = new Worker(chrome.runtime.getURL("offscreen/notary-worker.js"), { type: "module" });
  var pending = /* @__PURE__ */ new Map();
  var nextId = 1;
  worker.onmessage = (event) => {
    const { id, outcome, error } = event.data;
    const respond = pending.get(id);
    if (!respond) return;
    pending.delete(id);
    respond(outcome ? { outcome } : { error: error ?? "prover failed" });
  };
  worker.onerror = (event) => {
    for (const respond of pending.values()) respond({ error: `prover crashed: ${event.message || "unknown"}` });
    pending.clear();
  };
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const request = message;
    if (request?.target !== NOTARY_OFFSCREEN_TARGET) return void 0;
    if (sender.id !== chrome.runtime.id || sender.tab) return void 0;
    if (request.ping) {
      sendResponse({ pong: true });
      return void 0;
    }
    if (!request.job) return void 0;
    const id = nextId++;
    pending.set(id, sendResponse);
    worker.postMessage({ id, job: request.job });
    return true;
  });
})();

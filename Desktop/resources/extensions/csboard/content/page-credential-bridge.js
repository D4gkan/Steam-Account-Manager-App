(() => {
  // src/shared/logger.ts
  var LOG_LEVEL_PRIORITY = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3
  };
  var DEFAULT_LEVEL = "info";
  var SENSITIVE_KEY = /(?:authorization|cookie|password|passwd|access.?token|session(?:id)?|steamloginsecure|guard|shared.?secret|identity.?secret|api.?key|ciphertext|\benc\b|proof)/i;
  var SENSITIVE_VALUE = /(?:bearer\s+[a-z0-9._~+\/-]+=*|steamLoginSecure|sessionid\s*[=:]|data-loyalty_webapi_token|access_token=|authorization\s*[=:]|shared_secret|identity_secret)/i;
  function redactValue(value, depth = 0) {
    if (depth > 5) return "[REDACTED_DEPTH]";
    if (typeof value === "string") {
      if (SENSITIVE_VALUE.test(value)) return "[REDACTED]";
      return value.length > 512 ? `${value.slice(0, 96)}\u2026[TRUNCATED:${value.length}]` : value;
    }
    if (Array.isArray(value)) return value.slice(0, 50).map((entry) => redactValue(entry, depth + 1));
    if (value && typeof value === "object") {
      const output = {};
      for (const [key, entry] of Object.entries(value).slice(0, 50)) {
        output[key] = SENSITIVE_KEY.test(key) ? "[REDACTED]" : redactValue(entry, depth + 1);
      }
      return output;
    }
    return value;
  }
  function redactLogData(data) {
    return data ? redactValue(data) : void 0;
  }
  function createLogger(context, minLevel = DEFAULT_LEVEL) {
    const prefix = `[CSBOARD:${context}]`;
    const minPriority = LOG_LEVEL_PRIORITY[minLevel];
    function log(level, message, data) {
      if (LOG_LEVEL_PRIORITY[level] < minPriority) return;
      const formatted = `${prefix} ${SENSITIVE_VALUE.test(message) ? "[REDACTED_MESSAGE]" : message}`;
      const safeData = redactLogData(data);
      switch (level) {
        case "debug":
          console.debug(formatted, safeData ?? "");
          break;
        case "info":
          console.log(formatted, safeData ?? "");
          break;
        case "warn":
          console.warn(formatted, safeData ?? "");
          break;
        case "error":
          console.error(formatted, safeData ?? "");
          break;
      }
    }
    return {
      debug: (msg, data) => log("debug", msg, data),
      info: (msg, data) => log("info", msg, data),
      warn: (msg, data) => log("warn", msg, data),
      error: (msg, data) => log("error", msg, data),
      child: (subContext) => createLogger(`${context}:${subContext}`, minLevel)
    };
  }

  // src/shared/message-bus.ts
  var logger = createLogger("message-bus");
  function sendMessageIfContextAlive(message) {
    try {
      if (!chrome.runtime?.id) return;
      chrome.runtime.sendMessage(message, () => void chrome.runtime.lastError);
    } catch {
    }
  }

  // src/shared/steam-page-credential.ts
  var STEAM_COMMUNITY_ORIGIN = "https://steamcommunity.com";
  function cleanToken(raw) {
    if (!raw) return null;
    const token = raw.replace(/&quot;/g, "").replace(/"/g, "").trim();
    if (token.length < 16 || token.length > 4096 || /\s/.test(token)) return null;
    return token;
  }
  function steamTokenExpiresAt(token) {
    const payload = token.split(".")[1];
    if (!payload) return null;
    try {
      const claims = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
      const exp = claims?.exp;
      return typeof exp === "number" && Number.isFinite(exp) && exp > 0 ? exp * 1e3 : null;
    } catch {
      return null;
    }
  }
  var STEAM_TOKEN_EXPIRY_MARGIN_MS = 60 * 1e3;
  function isSteamTokenExpired(token, now) {
    const expiresAt = steamTokenExpiresAt(token);
    return expiresAt !== null && expiresAt - STEAM_TOKEN_EXPIRY_MARGIN_MS <= now;
  }
  function uniqueInlineScriptMatch(doc, pattern) {
    const matches = /* @__PURE__ */ new Set();
    for (const script of Array.from(doc.scripts)) {
      if (script.src) continue;
      const match = pattern.exec(script.textContent ?? "")?.[1];
      if (match) matches.add(match);
    }
    return matches.size === 1 ? [...matches][0] : null;
  }
  function normalizeSteamPageCredential(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const record = value;
    const keys = Object.keys(record).sort();
    if (keys.length !== 2 || keys[0] !== "pageAccessToken" || keys[1] !== "pageSteamId") {
      return null;
    }
    const token = typeof record["pageAccessToken"] === "string" ? cleanToken(record["pageAccessToken"]) : null;
    const steamId = typeof record["pageSteamId"] === "string" ? record["pageSteamId"] : "";
    if (!token || !/^7656119\d{10}$/.test(steamId)) return null;
    return { pageAccessToken: token, pageSteamId: steamId };
  }
  function isSteamPageCredentialRequest(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
    const record = value;
    const keys = Object.keys(record).sort();
    return keys.length === 2 && keys[0] === "type" && keys[1] === "version" && record["type"] === "REQUEST_STEAM_PAGE_CREDENTIAL" && record["version"] === 1;
  }
  function readSteamPageCredential(doc = document) {
    const config = doc.querySelector("#application_config");
    const token = cleanToken(config?.getAttribute("data-loyalty_webapi_token")) ?? // Some Steam pages ship the config blob without the attribute; the token is
    // still in a Steam-owned inline bootstrap script.
    cleanToken(uniqueInlineScriptMatch(
      doc,
      /data-loyalty_webapi_token\s*=\s*"([^"]+)"/
    ));
    if (!token) return null;
    const steamId = uniqueInlineScriptMatch(
      doc,
      /(?:^|[;\n]\s*)(?:var\s+)?g_steamID\s*=\s*"(\d{17})"\s*;/
    );
    if (!steamId) return null;
    return normalizeSteamPageCredential({ pageAccessToken: token, pageSteamId: steamId });
  }

  // src/content-scripts/steam/page-credential-bridge.ts
  var CREDENTIAL_REFRESH_MS = 4 * 60 * 1e3;
  var INITIAL_RETRY_MS = 250;
  var MAX_INITIAL_ATTEMPTS = 20;
  var TOKEN_PAGE_PATH = "/my/tradehistory?l=english";
  var REFETCH_MIN_INTERVAL_MS = 60 * 1e3;
  var refetched = null;
  var refetching = null;
  var lastRefetchAt = 0;
  function liveCredential() {
    const now = Date.now();
    for (const credential of [readSteamPageCredential(), refetched]) {
      if (credential && !isSteamTokenExpired(credential.pageAccessToken, now)) return credential;
    }
    return null;
  }
  function refetchCredential() {
    if (refetching) return refetching;
    if (Date.now() - lastRefetchAt < REFETCH_MIN_INTERVAL_MS) return Promise.resolve();
    lastRefetchAt = Date.now();
    refetching = (async () => {
      try {
        const response = await fetch(`${STEAM_COMMUNITY_ORIGIN}${TOKEN_PAGE_PATH}`, {
          credentials: "include",
          cache: "no-store",
          headers: { Accept: "text/html" }
        });
        if (!response.ok || new URL(response.url).origin !== STEAM_COMMUNITY_ORIGIN) return;
        const copy = new DOMParser().parseFromString(await response.text(), "text/html");
        refetched = readSteamPageCredential(copy);
      } catch {
      } finally {
        refetching = null;
      }
    })();
    return refetching;
  }
  function offerCredential() {
    if (window.location.origin !== STEAM_COMMUNITY_ORIGIN) return false;
    const credential = liveCredential();
    if (!credential) {
      if (readSteamPageCredential()) void refetchCredential();
      return false;
    }
    sendMessageIfContextAlive({
      type: "OFFER_STEAM_PAGE_CREDENTIAL",
      version: 1,
      data: credential
    });
    return true;
  }
  function offerWithBoundedInitialRetry(attempt = 1) {
    if (offerCredential() || attempt >= MAX_INITIAL_ATTEMPTS) return;
    window.setTimeout(() => offerWithBoundedInitialRetry(attempt + 1), INITIAL_RETRY_MS);
  }
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (sender.id !== chrome.runtime.id || window.location.origin !== STEAM_COMMUNITY_ORIGIN || !isSteamPageCredentialRequest(message)) {
      return false;
    }
    const live = liveCredential();
    if (live || !readSteamPageCredential()) {
      sendResponse({ credential: live });
      return false;
    }
    void refetchCredential().then(() => {
      sendResponse({ credential: liveCredential() });
    });
    return true;
  });
  offerWithBoundedInitialRetry();
  window.addEventListener("pageshow", () => offerWithBoundedInitialRetry());
  window.setInterval(() => offerWithBoundedInitialRetry(), CREDENTIAL_REFRESH_MS);
})();

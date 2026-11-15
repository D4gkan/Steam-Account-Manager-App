(() => {
  // src/shared/p2p-send-protocol.ts
  var P2P_TAB_SEND_COMMAND = "CSBOARD_P2P_TAB_SEND";
  var P2P_TAB_CANCEL_COMMAND = "CSBOARD_P2P_TAB_CANCEL";
  var GIFT_TAB_ACCEPT_COMMAND = "CSBOARD_GIFT_TAB_ACCEPT";
  function buildTradeOfferBody(input) {
    const asset = (assetid) => ({
      appid: input.appId,
      contextid: input.contextId,
      amount: 1,
      assetid
    });
    return JSON.stringify({
      newversion: true,
      version: 2,
      me: { assets: input.giveAssetIds.map(asset), currency: [], ready: false },
      them: { assets: (input.receiveAssetIds ?? []).map(asset), currency: [], ready: false }
    });
  }
  function buildTradeOfferPayload(input) {
    return buildTradeOfferBody({
      giveAssetIds: input.assetIds?.length ? input.assetIds : [input.assetId],
      appId: input.appId,
      contextId: input.contextId
    });
  }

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

  // src/content-scripts/steam/p2p-send.ts
  var logger = createLogger("p2p-send");
  var TRADE_SEND_URL = "https://steamcommunity.com/tradeoffer/new/send";
  function readSessionId() {
    const match = /(?:^|;\s*)sessionid=([^;]+)/.exec(document.cookie);
    const raw = match?.[1];
    return raw ? decodeURIComponent(raw) : null;
  }
  function classifySteamError(message) {
    const text = message.toLowerCase();
    if (text.includes("not available to trade") || text.includes("trade ban") || text.includes("probation")) {
      return { ok: false, code: "STEAM_REFUSED", detail: message };
    }
    if (text.includes("they have a trade ban") || text.includes("unable to receive") || text.includes("inventory is full")) {
      return { ok: false, code: "PARTNER_UNAVAILABLE", detail: message };
    }
    if (text.includes("item") && (text.includes("no longer") || text.includes("not found"))) {
      return { ok: false, code: "ITEM_NOT_IN_INVENTORY", detail: message };
    }
    if (text.includes("logged in") || text.includes("sign in")) {
      return { ok: false, code: "NO_STEAM_SESSION", detail: message };
    }
    return { ok: false, code: "STEAM_REFUSED", detail: message };
  }
  async function sendOffer(command) {
    const sessionId = readSessionId();
    if (!sessionId) return { ok: false, code: "NO_STEAM_SESSION" };
    const body = new URLSearchParams({
      sessionid: sessionId,
      serverid: "1",
      partner: command.partnerSteamId,
      tradeoffermessage: command.message,
      json_tradeoffer: buildTradeOfferPayload({
        assetId: command.assetId,
        // One offer per buyer: the background hands the whole batch, and an older
        // background that does not sends nothing here, which falls back to the one.
        assetIds: command.assetIds,
        appId: command.appId,
        contextId: command.contextId
      }),
      captcha: "",
      trade_offer_create_params: JSON.stringify({ trade_offer_access_token: command.partnerToken })
    });
    let response;
    try {
      response = await fetch(TRADE_SEND_URL, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          // Steam checks this against the partner in the body. The background
          // navigated us here precisely so it is true rather than forged.
          Referer: window.location.href,
          "X-Requested-With": "XMLHttpRequest"
        },
        body: body.toString()
      });
    } catch (error) {
      logger.warn("Trade POST failed at the network layer", { error: String(error) });
      return { ok: false, code: "UNKNOWN", detail: String(error) };
    }
    if (response.status === 429) return { ok: false, code: "RATE_LIMITED" };
    if (response.status === 401 || response.status === 403) {
      return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
    }
    let payload = null;
    try {
      payload = await response.json();
    } catch {
      return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
    }
    if (payload?.strError) return classifySteamError(payload.strError);
    if (!payload?.tradeofferid) {
      return { ok: false, code: "UNKNOWN", detail: `HTTP ${response.status}, no offer id` };
    }
    return {
      ok: true,
      steamTradeOfferId: String(payload.tradeofferid),
      needsMobileConfirmation: payload.needs_mobile_confirmation === true,
      needsEmailConfirmation: payload.needs_email_confirmation === true
    };
  }
  async function cancelOffer(command) {
    const sessionId = readSessionId();
    if (!sessionId) return { ok: false, code: "NO_STEAM_SESSION" };
    let response;
    try {
      response = await fetch(
        `https://steamcommunity.com/tradeoffer/${encodeURIComponent(command.steamTradeOfferId)}/cancel`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            Referer: window.location.href,
            "X-Requested-With": "XMLHttpRequest"
          },
          body: new URLSearchParams({ sessionid: sessionId }).toString()
        }
      );
    } catch (error) {
      logger.warn("Cancel POST failed at the network layer", { error: String(error) });
      return { ok: false, code: "UNKNOWN", detail: String(error) };
    }
    if (response.status === 401 || response.status === 403) {
      return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
    }
    if (!response.ok) {
      return { ok: false, code: "STEAM_REFUSED", detail: `HTTP ${response.status}` };
    }
    return { ok: true };
  }
  async function acceptGift(command) {
    if (!/^[0-9]{1,32}$/.test(command.steamTradeOfferId) || !/^7656119[0-9]{10}$/.test(command.partnerSteamId)) {
      return { ok: false, code: "UNKNOWN", detail: "bad command" };
    }
    const sessionId = readSessionId();
    if (!sessionId) return { ok: false, code: "NO_STEAM_SESSION" };
    let response;
    try {
      response = await fetch(
        `https://steamcommunity.com/tradeoffer/${encodeURIComponent(command.steamTradeOfferId)}/accept`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
            Referer: window.location.href,
            "X-Requested-With": "XMLHttpRequest"
          },
          body: new URLSearchParams({
            sessionid: sessionId,
            serverid: "1",
            tradeofferid: command.steamTradeOfferId,
            partner: command.partnerSteamId,
            captcha: ""
          }).toString()
        }
      );
    } catch (error) {
      logger.warn("Accept POST failed at the network layer", { error: String(error) });
      return { ok: false, code: "UNKNOWN", detail: String(error) };
    }
    if (response.status === 401 || response.status === 403) {
      return { ok: false, code: "NO_STEAM_SESSION", detail: `HTTP ${response.status}` };
    }
    let payload = {};
    try {
      payload = await response.json();
    } catch {
    }
    if (payload["needs_mobile_confirmation"] === true || payload["needs_email_confirmation"] === true) {
      return { ok: false, code: "NEEDS_CONFIRMATION" };
    }
    if (response.ok && payload["tradeid"] != null) {
      return { ok: true, tradeId: String(payload["tradeid"]) };
    }
    const reason = typeof payload["strError"] === "string" ? payload["strError"] : `HTTP ${response.status}`;
    return { ok: false, code: "STEAM_REFUSED", detail: reason.slice(0, 200) };
  }
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (!message) return void 0;
    if (sender.id !== chrome.runtime.id) return void 0;
    if (message.type === P2P_TAB_SEND_COMMAND) {
      sendOffer(message).then(sendResponse).catch((error) => sendResponse({ ok: false, code: "UNKNOWN", detail: String(error) }));
      return true;
    }
    if (message.type === P2P_TAB_CANCEL_COMMAND) {
      cancelOffer(message).then(sendResponse).catch((error) => sendResponse({ ok: false, code: "UNKNOWN", detail: String(error) }));
      return true;
    }
    if (message.type === GIFT_TAB_ACCEPT_COMMAND) {
      acceptGift(message).then(sendResponse).catch((error) => sendResponse({ ok: false, code: "UNKNOWN", detail: String(error) }));
      return true;
    }
    return void 0;
  });
})();

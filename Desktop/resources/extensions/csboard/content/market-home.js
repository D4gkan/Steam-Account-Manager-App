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

  // src/shared/inject.ts
  var injectScript = (scriptString, _toRemove, _id, executeAndReturn) => {
    try {
      const tempEl = document.createElement("div");
      tempEl.setAttribute("onreset", `${scriptString};`);
      tempEl.dispatchEvent(new CustomEvent("reset"));
      tempEl.removeAttribute("onreset");
      tempEl.remove();
      if (executeAndReturn) {
        const result = document.querySelector("body")?.getAttribute(executeAndReturn) ?? null;
        if (result !== null) {
          document.querySelector("body")?.removeAttribute(executeAndReturn);
        }
        return result;
      }
      return null;
    } catch {
      return null;
    }
  };

  // src/shared/steam-fees.ts
  var logger = createLogger("steam-fees");
  var DEFAULT_WALLET_FEES = {
    currencyId: 1,
    country: "US",
    feePercent: 0.05,
    feeBase: 0,
    feeMinimum: 1,
    publisherFeePercent: 0.1,
    balance: null,
    fromPage: false
  };
  var WALLET_ATTR = "csboardWalletInfo";
  var cachedWallet = null;
  function normalizeWalletFeeInfo(raw) {
    if (!raw || typeof raw !== "object") return null;
    const value = raw;
    const validInteger = (input, max) => typeof input === "number" && Number.isSafeInteger(input) && input >= 0 && input <= max;
    const validRate = (input) => typeof input === "number" && Number.isFinite(input) && input >= 0 && input <= 0.5;
    if (!validInteger(value.currencyId, 100) || value.currencyId < 1) return null;
    if (typeof value.country !== "string" || !/^[A-Z]{2}$/.test(value.country)) return null;
    if (!validRate(value.feePercent) || !validRate(value.publisherFeePercent)) return null;
    if (!validInteger(value.feeBase, 1e6)) return null;
    if (!validInteger(value.feeMinimum, 1e6)) return null;
    if (value.balance !== null && !validInteger(value.balance, Number.MAX_SAFE_INTEGER)) return null;
    return {
      currencyId: value.currencyId,
      country: value.country,
      feePercent: value.feePercent,
      feeBase: value.feeBase,
      feeMinimum: value.feeMinimum,
      publisherFeePercent: value.publisherFeePercent,
      balance: value.balance,
      fromPage: value.fromPage === true
    };
  }
  function getWalletFeeInfo() {
    if (cachedWallet) return cachedWallet;
    document.body?.removeAttribute(WALLET_ATTR);
    const script = `
    try {
      var w = (typeof g_rgWalletInfo !== 'undefined' && g_rgWalletInfo) ? g_rgWalletInfo : null;
      var out = null;
      if (w) {
        out = {
          currencyId: parseInt(w.wallet_currency, 10),
          country: (typeof g_strCountryCode !== 'undefined' && g_strCountryCode) ? String(g_strCountryCode).toUpperCase() : String(w.wallet_country || '').toUpperCase(),
          feePercent: parseFloat(w.wallet_fee_percent),
          feeBase: parseInt(w.wallet_fee_base, 10),
          feeMinimum: parseInt(w.wallet_fee_minimum, 10),
          publisherFeePercent: parseFloat(w.wallet_publisher_fee_percent_default),
          balance: (w.wallet_balance !== undefined && w.wallet_balance !== null) ? parseInt(w.wallet_balance, 10) : null
        };
      }
      document.querySelector('body').setAttribute('${WALLET_ATTR}', JSON.stringify(out));
    } catch (e) {
      document.querySelector('body').setAttribute('${WALLET_ATTR}', 'null');
    }
  `;
    const raw = injectScript(script, true, "csboardWalletInfo", WALLET_ATTR);
    try {
      const parsed = raw ? JSON.parse(raw) : null;
      const normalized = normalizeWalletFeeInfo({ ...parsed, fromPage: true });
      if (normalized) {
        cachedWallet = normalized;
        logger.debug("Wallet info read from page", {
          currencyId: cachedWallet.currencyId,
          country: cachedWallet.country,
          publisherFeePercent: cachedWallet.publisherFeePercent
        });
        return cachedWallet;
      }
    } catch {
    }
    logger.warn("g_rgWalletInfo unavailable \u2014 using USD/CS2 fee defaults");
    cachedWallet = DEFAULT_WALLET_FEES;
    return cachedWallet;
  }
  function buyerPaysForReceived(received, wallet2) {
    const safeReceived = Math.max(0, Math.floor(received));
    const steamFee = Math.floor(
      Math.max(safeReceived * wallet2.feePercent, wallet2.feeMinimum) + wallet2.feeBase
    );
    const publisherFee = wallet2.publisherFeePercent > 0 ? Math.floor(Math.max(safeReceived * wallet2.publisherFeePercent, 1)) : 0;
    return {
      received: safeReceived,
      steamFee,
      publisherFee,
      fees: steamFee + publisherFee,
      buyerPays: safeReceived + steamFee + publisherFee
    };
  }
  function receivedForBuyerPays(buyerPays, wallet2) {
    const target = Math.max(0, Math.floor(buyerPays));
    const estimate = Math.floor(
      (target - wallet2.feeBase) / (wallet2.feePercent + wallet2.publisherFeePercent + 1)
    );
    let received = Math.max(0, estimate);
    let split = buyerPaysForReceived(received, wallet2);
    let undershot = false;
    for (let i = 0; i < 1e3 && split.buyerPays !== target; i += 1) {
      if (split.buyerPays > target) {
        if (undershot) {
          received -= 1;
          split = buyerPaysForReceived(received, wallet2);
          break;
        }
        received -= 1;
        undershot = true;
      } else {
        received += 1;
      }
      split = buyerPaysForReceived(received, wallet2);
    }
    return split;
  }
  var CURRENCY_SIGNS = {
    1: "$",
    2: "\xA3",
    3: "\u20AC",
    4: "CHF ",
    5: "\u20BD",
    6: "z\u0142",
    7: "R$",
    8: "\xA5",
    9: "kr ",
    10: "Rp ",
    11: "RM ",
    12: "\u20B1",
    13: "S$",
    14: "\u0E3F",
    15: "\u20AB",
    16: "\u20A9",
    17: "\u20BA",
    18: "\u20B4",
    19: "MX$",
    20: "C$",
    21: "A$",
    22: "NZ$",
    23: "\xA5",
    24: "\u20B9",
    25: "CLP$",
    26: "S/",
    27: "COL$",
    28: "R ",
    29: "HK$",
    30: "NT$",
    31: "SR ",
    32: "AED ",
    34: "ARS$",
    35: "\u20AA",
    37: "\u20B8",
    38: "KD ",
    39: "QR ",
    40: "\u20A1",
    41: "UYU$",
    42: "BYN "
  };
  function formatWalletAmount(minorUnits, wallet2) {
    const sign = CURRENCY_SIGNS[wallet2.currencyId] ?? "";
    const value = minorUnits / 100;
    const formatted = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
    return `${sign}${formatted}`;
  }
  function parseWalletAmount(text) {
    const cleaned = (text || "").replace(/[^0-9.,]/g, "");
    if (!cleaned) return null;
    const lastDot = cleaned.lastIndexOf(".");
    const lastComma = cleaned.lastIndexOf(",");
    const lastSep = Math.max(lastDot, lastComma);
    let normalized;
    if (lastSep !== -1 && cleaned.length - lastSep - 1 <= 2 && cleaned.length - lastSep - 1 > 0) {
      normalized = `${cleaned.slice(0, lastSep).replace(/[.,]/g, "")}.${cleaned.slice(lastSep + 1)}`;
    } else {
      normalized = cleaned.replace(/[.,]/g, "");
    }
    const value = parseFloat(normalized);
    if (!isFinite(value)) return null;
    return Math.round(value * 100);
  }

  // src/shared/types.ts
  var STORAGE_KEYS = {
    // No AUTH_TOKEN — we use cookie-based auth (credentials: 'include')
    USER_DATA: "csboard_user_data",
    PRICE_CACHE: "csboard_price_cache",
    SETTINGS: "csboard_settings",
    PENDING_VERIFICATIONS: "csboard_pending_verifications",
    LAST_SEEN_BOARD: "csboard_last_seen_board",
    STORAGE_VERSION: "csboard_storage_version",
    // P2P active trades — polled by alarm for status changes
    P2P_ACTIVE_TRADES: "csboard_p2p_active_trades",
    // CS2 wear/pattern per asset id, so a reloaded page does not re-read a
    // partner's whole Steam inventory for floats it already knows
    ASSET_PROPERTY_CACHE: "csboard_asset_property_cache"
  };
  var DEFAULT_SETTINGS = {
    enhancementsEnabled: true,
    salesNotifications: true,
    autoAcceptGifts: false,
    showPriceOverlays: true,
    showFloatValues: true,
    notifyNewBoards: true,
    priceSource: "buff163",
    currency: "USD",
    showBuffBuyOrder: true,
    checkBoardsIntervalMinutes: 1,
    followCsboardSettings: true,
    showOnSteam: true,
    showCsboardPricesOnCsfloat: true,
    showBetterBuffOnBuff: false,
    portfolioSyncEnabled: false,
    portfolioSources: {
      inventory: false,
      tradeOffers: false,
      tradeHistory: false,
      marketHistory: false
    }
  };
  var CSBoardError = class extends Error {
    constructor(message, code, retryable = false, context) {
      super(message);
      this.code = code;
      this.retryable = retryable;
      this.context = context;
      this.name = "CSBoardError";
    }
  };

  // src/shared/result.ts
  function Ok(value) {
    return { ok: true, value };
  }
  function Err(error) {
    return { ok: false, error };
  }
  function Fail(message, code, retryable = false, context) {
    return Err(new CSBoardError(message, code, retryable, context));
  }

  // src/shared/market-orders.ts
  var logger2 = createLogger("market-orders");
  var MIN_REQUEST_GAP_MS = 1200;
  var ORDER_BOOK_TTL_MS = 3 * 60 * 1e3;
  var RATE_LIMIT_COOLDOWN_MS = 90 * 1e3;
  var REQUEST_TIMEOUT_MS = 12e3;
  var NAMEID_CACHE_KEY = "csboard_market_nameids";
  function classifyMarketReadHttpStatus(status) {
    if (status === 401 || status === 403) return "AUTH_EXPIRED";
    if (status === 429) return "RATE_LIMITED";
    if (status >= 500) return "NETWORK_ERROR";
    if (status >= 400) return "API_ERROR";
    return null;
  }
  function isSteamLoginRedirect(resp) {
    return /steamcommunity\.com\/(?:login|openid)(?:\/|\?|$)/i.test(resp.url);
  }
  function looksLikeSteamLoginHtml(raw) {
    return /(?:id=["']login_form["']|g_steamID\s*=\s*(?:false|["']{2})|Sign In[^<]{0,30}Steam)/i.test(raw);
  }
  var lastRequestAt = 0;
  var cooldownUntil = 0;
  var chain = Promise.resolve();
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function isRateLimited() {
    return Date.now() < cooldownUntil;
  }
  function rateLimitSecondsLeft() {
    return Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1e3));
  }
  function enterCooldown() {
    cooldownUntil = Date.now() + RATE_LIMIT_COOLDOWN_MS;
    logger2.warn("Steam rate-limited us \u2014 pausing market requests", {
      seconds: Math.ceil(RATE_LIMIT_COOLDOWN_MS / 1e3)
    });
  }
  async function gated(fn) {
    const run = chain.then(async () => {
      const wait = lastRequestAt + MIN_REQUEST_GAP_MS - Date.now();
      if (wait > 0) await sleep(wait);
      lastRequestAt = Date.now();
      return fn();
    });
    chain = run.catch(() => void 0);
    return run;
  }
  async function fetchWithTimeout(url, accept) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), REQUEST_TIMEOUT_MS);
    try {
      return await fetch(url, {
        credentials: "same-origin",
        headers: { Accept: accept },
        signal: ctrl.signal
      });
    } finally {
      clearTimeout(timer);
    }
  }
  var nameIdMemo = /* @__PURE__ */ new Map();
  async function readNameIdCache() {
    try {
      const data = await chrome.storage.local.get(NAMEID_CACHE_KEY);
      return data[NAMEID_CACHE_KEY] ?? {};
    } catch {
      return {};
    }
  }
  async function writeNameId(marketHashName, id) {
    try {
      const cache = await readNameIdCache();
      cache[marketHashName] = id;
      await chrome.storage.local.set({ [NAMEID_CACHE_KEY]: cache });
    } catch {
    }
  }
  async function resolveItemNameId(marketHashName) {
    if (!marketHashName || marketHashName.length > 512 || marketHashName === "__proto__") {
      return Fail("Invalid Steam market name", "VALIDATION_ERROR", false);
    }
    const memo = nameIdMemo.get(marketHashName);
    if (memo) return Ok(memo);
    const cache = await readNameIdCache();
    const cached = cache[marketHashName];
    if (typeof cached === "string" && /^\d{1,20}$/.test(cached)) {
      nameIdMemo.set(marketHashName, cached);
      return Ok(cached);
    }
    if (isRateLimited()) {
      return Fail(`Steam rate limit \u2014 retry in ${rateLimitSecondsLeft()}s`, "RATE_LIMITED", true);
    }
    const url = `https://steamcommunity.com/market/listings/730/${encodeURIComponent(marketHashName)}`;
    try {
      const resp = await gated(() => fetchWithTimeout(url, "text/html"));
      const httpError = classifyMarketReadHttpStatus(resp.status);
      if (httpError === "RATE_LIMITED") {
        enterCooldown();
        return Fail("Steam rate limit (429) on listing page", "RATE_LIMITED", true);
      }
      if (httpError === "AUTH_EXPIRED" || isSteamLoginRedirect(resp)) {
        return Fail("Steam session expired while loading market prices", "AUTH_EXPIRED", false);
      }
      if (!resp.ok) {
        return Fail(
          `Listing page HTTP ${resp.status}`,
          httpError ?? "NETWORK_ERROR",
          httpError === "NETWORK_ERROR"
        );
      }
      const html = await resp.text();
      if (looksLikeSteamLoginHtml(html)) {
        return Fail("Steam session expired while loading market prices", "AUTH_EXPIRED", false);
      }
      const match = /Market_LoadOrderSpread\(\s*(\d+)\s*\)/.exec(html);
      const id = match?.[1];
      if (!id || !/^\d{1,20}$/.test(id)) {
        return Fail("No order book for this item", "STEAM_DOM_ERROR", false);
      }
      nameIdMemo.set(marketHashName, id);
      await writeNameId(marketHashName, id);
      logger2.debug("Resolved item_nameid", { marketHashName, id });
      return Ok(id);
    } catch (err) {
      return Fail(err instanceof Error ? err.message : String(err), "NETWORK_ERROR", true);
    }
  }
  var bookCache = /* @__PURE__ */ new Map();
  function parseMinorUnits(raw) {
    if (raw === null || raw === void 0) return null;
    if (typeof raw === "string" && !/^\d+$/.test(raw)) return null;
    const n = typeof raw === "number" ? raw : Number(raw);
    return Number.isSafeInteger(n) && n > 0 ? n : null;
  }
  function getCachedOrderBook(marketHashName) {
    const hit = bookCache.get(marketHashName);
    if (!hit) return null;
    if (Date.now() - hit.fetchedAt > ORDER_BOOK_TTL_MS) return null;
    return hit;
  }
  async function getOrderBook(marketHashName, wallet2, options = {}) {
    if (!options.force) {
      const cached = getCachedOrderBook(marketHashName);
      if (cached) return Ok(cached);
    }
    if (isRateLimited()) {
      return Fail(`Steam rate limit \u2014 retry in ${rateLimitSecondsLeft()}s`, "RATE_LIMITED", true);
    }
    const idResult = await resolveItemNameId(marketHashName);
    if (!idResult.ok) return idResult;
    const itemNameId = idResult.value;
    const params = new URLSearchParams({
      country: wallet2.country,
      language: "english",
      currency: String(wallet2.currencyId),
      item_nameid: itemNameId,
      two_factor: "0"
    });
    const url = `https://steamcommunity.com/market/itemordershistogram?${params.toString()}`;
    try {
      const resp = await gated(() => fetchWithTimeout(url, "application/json"));
      const httpError = classifyMarketReadHttpStatus(resp.status);
      if (httpError === "RATE_LIMITED") {
        enterCooldown();
        return Fail("Steam rate limit (429) on order book", "RATE_LIMITED", true);
      }
      if (httpError === "AUTH_EXPIRED" || isSteamLoginRedirect(resp)) {
        return Fail("Steam session expired while loading the order book", "AUTH_EXPIRED", false);
      }
      if (!resp.ok) {
        return Fail(
          `Order book HTTP ${resp.status}`,
          httpError ?? "NETWORK_ERROR",
          httpError === "NETWORK_ERROR"
        );
      }
      const raw = await resp.text();
      if (looksLikeSteamLoginHtml(raw)) {
        return Fail("Steam session expired while loading the order book", "AUTH_EXPIRED", false);
      }
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return Fail("Steam returned an invalid order book response", "API_ERROR", true);
      }
      if (body.success !== 1) {
        return Fail("Steam returned an empty order book", "API_ERROR", true);
      }
      const topBuyRow = body.buy_order_graph?.[0];
      const book = {
        marketHashName,
        itemNameId,
        highestBuyOrder: parseMinorUnits(body.highest_buy_order),
        lowestSellOrder: parseMinorUnits(body.lowest_sell_order),
        buyOrderCount: topBuyRow ? topBuyRow[1] : null,
        fetchedAt: Date.now()
      };
      bookCache.set(marketHashName, book);
      return Ok(book);
    } catch (err) {
      return Fail(err instanceof Error ? err.message : String(err), "NETWORK_ERROR", true);
    }
  }

  // src/shared/storage.ts
  var logger3 = createLogger("storage");
  async function storageGet(key) {
    try {
      const result = await chrome.storage.local.get(key);
      return result[key];
    } catch (err) {
      logger3.error("Storage get failed", { key, error: String(err) });
      return void 0;
    }
  }
  async function getSettings() {
    const settings = await storageGet(STORAGE_KEYS.SETTINGS);
    return {
      ...DEFAULT_SETTINGS,
      ...settings,
      portfolioSources: {
        ...DEFAULT_SETTINGS.portfolioSources,
        ...settings?.portfolioSources ?? {}
      }
    };
  }
  var PRICE_CACHE_TTL_MS = 5 * 60 * 1e3;

  // src/shared/enhancements.ts
  var SITE_SETTING_KEYS = {
    steam: "showOnSteam",
    csfloat: "showCsboardPricesOnCsfloat",
    buff: "showBetterBuffOnBuff"
  };
  var SITE_DEFAULTS = {
    steam: true,
    csfloat: true,
    buff: false
  };
  async function isSiteEnabled(site) {
    try {
      const settings = await getSettings();
      if (settings.enhancementsEnabled === false) return false;
      const stored = settings[SITE_SETTING_KEYS[site]];
      return typeof stored === "boolean" ? stored : SITE_DEFAULTS[site];
    } catch {
      return SITE_DEFAULTS[site];
    }
  }
  function whenSiteEnabled(site, start) {
    void isSiteEnabled(site).then((enabled) => {
      if (enabled) start();
    });
  }

  // src/shared/market-actions.ts
  var logger4 = createLogger("market-actions");
  var MIN_WRITE_GAP_MS = 1500;
  var WRITE_TIMEOUT_MS = 15e3;
  var SELL_AUTHORIZATION_TTL_MS = 30 * 60 * 1e3;
  function getSessionId() {
    const match = /(?:^|;\s*)sessionid=([^;]+)/.exec(document.cookie);
    return match?.[1] ? decodeURIComponent(match[1]) : null;
  }
  function getCurrentSteamAccountId() {
    if (typeof document === "undefined" || !document.body) return null;
    const attribute = "csboardCurrentSteamAccount";
    document.body.removeAttribute(attribute);
    const script = `
    try {
      var id = typeof g_steamID !== 'undefined' && g_steamID ? String(g_steamID) : '';
      document.body.setAttribute('${attribute}', id);
    } catch (e) {
      document.body.setAttribute('${attribute}', '');
    }
  `;
    const value = injectScript(script, true, "csboardCurrentSteamAccount", attribute) ?? "";
    return /^\d{16,20}$/.test(value) ? value : null;
  }
  var listingRemovalAuthorizations = /* @__PURE__ */ new WeakMap();
  function isTrustedUserGesture(event) {
    return event.isTrusted && (typeof navigator === "undefined" || navigator.userActivation === void 0 || navigator.userActivation.isActive);
  }
  function authorizeListingRemovalFromUserGesture(event, listingIds, expectedSteamId) {
    if (!isTrustedUserGesture(event)) {
      return Fail(
        "Removing listings requires a direct click from you",
        "VALIDATION_ERROR",
        false,
        { stopBatch: "user_gesture" }
      );
    }
    if (!/^\d{16,20}$/.test(expectedSteamId)) {
      return Fail("Cannot verify the active Steam account", "AUTH_REQUIRED", false);
    }
    const remainingListingIds = new Set(listingIds);
    if (remainingListingIds.size === 0 || remainingListingIds.size > 100 || [...remainingListingIds].some((listingId) => !/^\d{1,20}$/.test(listingId))) {
      return Fail("Invalid listing removal selection", "VALIDATION_ERROR", false);
    }
    const authorization = Object.freeze({});
    listingRemovalAuthorizations.set(authorization, {
      expectedSteamId,
      remainingListingIds,
      expiresAt: Date.now() + SELL_AUTHORIZATION_TTL_MS
    });
    return Ok(authorization);
  }
  function consumeListingRemovalAuthorization(authorization, listingId) {
    const record = listingRemovalAuthorizations.get(authorization);
    if (!record || record.expiresAt < Date.now() || !record.remainingListingIds.has(listingId)) {
      return Fail(
        "Listing removal approval expired \u2014 review again",
        "VALIDATION_ERROR",
        false,
        { stopBatch: "user_gesture" }
      );
    }
    const currentSteamId = getCurrentSteamAccountId();
    if (!currentSteamId) {
      return Fail("Steam session is no longer signed in", "AUTH_REQUIRED", false);
    }
    if (currentSteamId !== record.expectedSteamId) {
      return Fail(
        "Steam account changed after review \u2014 no listing was removed",
        "AUTH_EXPIRED",
        false,
        { stopBatch: "account_mismatch" }
      );
    }
    record.remainingListingIds.delete(listingId);
    return Ok(true);
  }
  function batchStopReasonForError(error) {
    const explicit = error.context?.stopBatch;
    if (explicit === "account_mismatch") return "account_mismatch";
    if (explicit === "user_gesture") return "user_gesture";
    if (error.code === "RATE_LIMITED") return "rate_limited";
    if (error.code === "AUTH_REQUIRED" || error.code === "AUTH_EXPIRED") return "authentication";
    return null;
  }
  function classifyMarketWriteHttpStatus(status) {
    if (status === 401 || status === 403) return "AUTH_EXPIRED";
    if (status === 429) return "RATE_LIMITED";
    if (status >= 500) return "NETWORK_ERROR";
    if (status >= 400) return "API_ERROR";
    return null;
  }
  function classifyMarketRefusalMessage(message) {
    return /(?:must|need to) be logged in|not logged in|session (?:has )?expired|sign in to steam/i.test(message) ? "AUTH_EXPIRED" : "API_ERROR";
  }
  function looksLikeSteamLoginHtml2(raw) {
    return /(?:id=["']login_form["']|g_steamID\s*=\s*(?:false|["']{2})|Sign In[^<]{0,30}Steam)/i.test(raw);
  }
  var lastWriteAt = 0;
  var writeChain = Promise.resolve();
  function sleep2(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  async function gatedWrite(fn) {
    const run = writeChain.then(async () => {
      const wait = lastWriteAt + MIN_WRITE_GAP_MS - Date.now();
      if (wait > 0) await sleep2(wait);
      lastWriteAt = Date.now();
      return fn();
    });
    writeChain = run.catch(() => void 0);
    return run;
  }
  async function postForm(url, body) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), WRITE_TIMEOUT_MS);
    try {
      return await fetch(url, {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          Accept: "application/json, text/javascript, */*; q=0.01",
          "X-Requested-With": "XMLHttpRequest"
        },
        body: body.toString(),
        signal: ctrl.signal
      });
    } finally {
      clearTimeout(timer);
    }
  }
  async function removeListing(listingId, authorization) {
    if (!/^\d{1,20}$/.test(listingId)) {
      return Fail("Invalid Steam listing id", "VALIDATION_ERROR", false);
    }
    const sessionId = getSessionId();
    if (!sessionId) {
      return Fail("No Steam session \u2014 reload the page while logged in", "AUTH_REQUIRED", false);
    }
    const authorizationResult = consumeListingRemovalAuthorization(authorization, listingId);
    if (!authorizationResult.ok) return authorizationResult;
    const body = new URLSearchParams({ sessionid: sessionId });
    try {
      const resp = await gatedWrite(
        () => postForm(`https://steamcommunity.com/market/removelisting/${encodeURIComponent(listingId)}`, body)
      );
      const httpError = classifyMarketWriteHttpStatus(resp.status);
      if (httpError === "RATE_LIMITED") {
        return Fail("Steam rate limit (429) \u2014 wait before removing more", "RATE_LIMITED", true);
      }
      if (httpError === "AUTH_EXPIRED") {
        return Fail("Steam session expired \u2014 reload before changing listings", "AUTH_EXPIRED", false);
      }
      if (!resp.ok) {
        return Fail(`Steam HTTP ${resp.status}`, httpError ?? "NETWORK_ERROR", httpError === "NETWORK_ERROR");
      }
      const raw = await resp.text();
      if (looksLikeSteamLoginHtml2(raw)) {
        return Fail("Steam session expired \u2014 reload before changing listings", "AUTH_EXPIRED", false);
      }
      if (raw.trim()) {
        try {
          const parsed = JSON.parse(raw);
          if (parsed.success === false || parsed.success === 0) {
            const message = parsed.message?.trim() || "Steam refused to remove the listing";
            const code = classifyMarketRefusalMessage(message);
            return Fail(message, code, false);
          }
        } catch {
          return Fail("Steam returned an invalid remove-listing response", "API_ERROR", true);
        }
      }
      return Ok(true);
    } catch (err) {
      return Fail(err instanceof Error ? err.message : String(err), "NETWORK_ERROR", true);
    }
  }

  // src/content-scripts/steam/market-home.ts
  var logger5 = createLogger("market-home");
  var OVERPRICED_THRESHOLD_PCT = 5;
  var wallet = getWalletFeeInfo();
  var flagged = /* @__PURE__ */ new Set();
  function listingContainer() {
    return document.getElementById("tabContentsMyActiveMarketListingsRows") ?? document.getElementById("tabContentsMyListings");
  }
  function readListingRow(el) {
    const listingId = el.id.startsWith("mylisting_") ? el.id.slice("mylisting_".length) : "";
    if (!listingId) return null;
    const nameEl = el.querySelector(".market_listing_item_name");
    const marketHashName = nameEl?.textContent?.trim() ?? "";
    if (!marketHashName) return null;
    const priceCell = el.querySelector(".market_listing_price") ?? el.querySelector(".market_listing_my_price") ?? el.querySelector(".market_table_value");
    if (!priceCell) return null;
    const figures = [];
    for (const raw of (priceCell.textContent ?? "").split(/\s{2,}|\n/)) {
      const parsed = parseWalletAmount(raw);
      if (parsed !== null && parsed > 0) figures.push(parsed);
    }
    if (figures.length === 0) {
      const whole = parseWalletAmount(priceCell.textContent ?? "");
      if (whole === null) return null;
      figures.push(whole);
    }
    const buyerPays = Math.max(...figures);
    const received = figures.length > 1 ? Math.min(...figures) : receivedForBuyerPays(buyerPays, wallet).received;
    return { el, listingId, marketHashName, buyerPays, received };
  }
  function readListings() {
    const container = listingContainer();
    if (!container) return [];
    return Array.from(container.querySelectorAll('[id^="mylisting_"]')).map(readListingRow).filter((r) => r !== null);
  }
  function readBuyOrders() {
    let count = 0;
    let total = 0;
    document.querySelectorAll('[id^="mybuyorder_"]').forEach((el) => {
      const priceEl = el.querySelector(".market_listing_price");
      const price = parseWalletAmount(priceEl?.textContent ?? "");
      const qtyText = el.querySelector(".market_listing_buyorder_qty, .market_listing_num_listings_qty")?.textContent ?? "1";
      const qty = parseInt(qtyText.replace(/[^0-9]/g, ""), 10) || 1;
      if (price !== null) {
        count += qty;
        total += price * qty;
      }
    });
    return { count, total };
  }
  function ensurePanel() {
    let panel = document.getElementById("csboard-market-home");
    if (panel?.isConnected) return panel;
    panel = document.createElement("div");
    panel.id = "csboard-market-home";
    panel.className = "csboard-market-home";
    const tabWell = document.getElementById("myMarketTabs");
    if (tabWell) {
      tabWell.insertAdjacentElement("afterend", panel);
      return panel;
    }
    const anchor = document.querySelector(".market_header_text") ?? document.querySelector("#mainContents");
    if (!anchor) return null;
    anchor.insertAdjacentElement("afterbegin", panel);
    return panel;
  }
  function renderPanel() {
    const panel = ensurePanel();
    if (!panel) return;
    const listings = readListings();
    const buyOrders = readBuyOrders();
    const buyerTotal = listings.reduce((sum, l) => sum + l.buyerPays, 0);
    const netTotal = listings.reduce((sum, l) => sum + l.received, 0);
    panel.innerHTML = `
    <div class="csboard-mh-row">
      <span class="csboard-logo">CSBOARD</span>
      <span class="csboard-mh-stat">Listings <strong>${listings.length}</strong></span>
      <span class="csboard-mh-stat">Buyers pay <strong>${formatWalletAmount(buyerTotal, wallet)}</strong></span>
      <span class="csboard-mh-stat">You receive <strong class="csboard-mh-net">${formatWalletAmount(netTotal, wallet)}</strong></span>
      <span class="csboard-mh-stat">Fees <strong>${formatWalletAmount(buyerTotal - netTotal, wallet)}</strong></span>
      <span class="csboard-mh-stat">Buy orders <strong>${buyOrders.count}</strong> \xB7 ${formatWalletAmount(buyOrders.total, wallet)}</span>
    </div>
    <div class="csboard-mh-row">
      <label class="csboard-mh-label">Sort
        <select id="csboard-mh-sort">
          <option value="default">Steam order</option>
          <option value="price_desc">Price (high \u2192 low)</option>
          <option value="price_asc">Price (low \u2192 high)</option>
          <option value="name_asc">Name (A \u2192 Z)</option>
        </select>
      </label>
      <button id="csboard-mh-scan" class="csboard-mass-btn">Scan Steam prices</button>
      <button id="csboard-mh-remove" class="csboard-sell-btn instant" disabled>Remove flagged</button>
      <span id="csboard-mh-status" class="csboard-mh-status"></span>
    </div>
  `;
    panel.querySelector("#csboard-mh-sort").addEventListener("change", (e) => {
      sortListings(e.target.value);
    });
    panel.querySelector("#csboard-mh-scan").addEventListener("click", () => {
      void scanPrices();
    });
    panel.querySelector("#csboard-mh-remove").addEventListener("click", (event) => {
      if (!event.isTrusted) return;
      if (!wallet.fromPage) {
        setStatus("Steam wallet currency is unavailable \u2014 listing removal is disabled.", "err");
        return;
      }
      const ids = [...flagged];
      const steamId = getCurrentSteamAccountId();
      if (!steamId) {
        setStatus("Cannot verify the active Steam account \u2014 reload before removing listings.", "err");
        return;
      }
      const authorization = authorizeListingRemovalFromUserGesture(event, ids, steamId);
      if (!authorization.ok) {
        setStatus(authorization.error.message, "err");
        return;
      }
      if (!window.confirm(`Remove ${ids.length} reviewed Steam listing(s)? Already removed listings cannot be restored automatically.`)) {
        return;
      }
      void removeFlagged(ids, authorization.value);
    });
    updateRemoveButton();
  }
  function setStatus(text, kind = "info") {
    const el = document.getElementById("csboard-mh-status");
    if (!el) return;
    el.textContent = text;
    el.className = `csboard-mh-status ${kind}`;
  }
  function updateRemoveButton() {
    const btn = document.getElementById("csboard-mh-remove");
    if (!btn) return;
    btn.disabled = flagged.size === 0;
    btn.textContent = flagged.size === 0 ? "Remove flagged" : `Remove flagged (${flagged.size})`;
  }
  function sortListings(mode) {
    const container = listingContainer();
    if (!container) return;
    const rows = readListings();
    if (rows.length === 0) return;
    const sorted = [...rows].sort((a, b) => {
      if (mode === "price_desc") return b.buyerPays - a.buyerPays;
      if (mode === "price_asc") return a.buyerPays - b.buyerPays;
      if (mode === "name_asc") return a.marketHashName.localeCompare(b.marketHashName);
      return 0;
    });
    if (mode === "default") return;
    for (const row of sorted) container.appendChild(row.el);
  }
  function annotate(row, cheapestAsk) {
    row.el.querySelectorAll(".csboard-mh-diff").forEach((el) => el.remove());
    row.el.classList.remove("csboard-mh-flagged");
    const tag = document.createElement("span");
    tag.className = "csboard-mh-diff";
    if (cheapestAsk === null) {
      tag.textContent = "no ask";
      tag.classList.add("neutral");
    } else {
      const diffPct = Math.round((row.buyerPays - cheapestAsk) / cheapestAsk * 100);
      tag.textContent = `${diffPct > 0 ? "+" : ""}${diffPct}% vs ${formatWalletAmount(cheapestAsk, wallet)}`;
      if (diffPct > OVERPRICED_THRESHOLD_PCT) {
        tag.classList.add("over");
        row.el.classList.add("csboard-mh-flagged");
        flagged.add(row.listingId);
      } else if (diffPct < 0) {
        tag.classList.add("under");
        flagged.delete(row.listingId);
      } else {
        tag.classList.add("neutral");
        flagged.delete(row.listingId);
      }
    }
    const host = row.el.querySelector(".market_listing_item_name_block") ?? row.el.querySelector(".market_listing_item_name") ?? row.el;
    host.appendChild(tag);
  }
  async function scanPrices() {
    const rows = readListings();
    if (rows.length === 0) {
      setStatus("No active listings on this page", "info");
      return;
    }
    const scanBtn = document.getElementById("csboard-mh-scan");
    if (scanBtn) scanBtn.disabled = true;
    flagged.clear();
    const uniqueNames = [...new Set(rows.map((r) => r.marketHashName))];
    const asks = /* @__PURE__ */ new Map();
    for (let i = 0; i < uniqueNames.length; i += 1) {
      const name = uniqueNames[i];
      setStatus(`Scanning ${i + 1}/${uniqueNames.length}\u2026`);
      const result = await getOrderBook(name, wallet);
      if (!result.ok) {
        if (result.error.code === "RATE_LIMITED") {
          setStatus(`Stopped \u2014 Steam rate limit. Retry in ${rateLimitSecondsLeft()}s`, "err");
          break;
        }
        asks.set(name, null);
        continue;
      }
      asks.set(name, result.value.lowestSellOrder);
    }
    for (const row of rows) {
      if (!asks.has(row.marketHashName)) continue;
      annotate(row, asks.get(row.marketHashName) ?? null);
    }
    if (scanBtn) scanBtn.disabled = false;
    updateRemoveButton();
    const scanned = asks.size;
    setStatus(
      `Scanned ${scanned}/${uniqueNames.length} items \xB7 ${flagged.size} listing(s) above the cheapest ask`,
      flagged.size > 0 ? "err" : "ok"
    );
  }
  async function removeFlagged(ids, authorization) {
    if (ids.length === 0) return;
    const btn = document.getElementById("csboard-mh-remove");
    if (btn) btn.disabled = true;
    let removed = 0;
    let failed = 0;
    for (let i = 0; i < ids.length; i += 1) {
      const id = ids[i];
      setStatus(`Removing ${i + 1}/${ids.length}\u2026`);
      const result = await removeListing(id, authorization);
      if (!result.ok) {
        failed += 1;
        const stopReason = batchStopReasonForError(result.error);
        if (stopReason) {
          setStatus(`Stopped (${stopReason.replace(/_/g, " ")}). ${removed} removed.`, "err");
          break;
        }
        logger5.warn("removeListing failed", { listingId: id, error: result.error.message });
        continue;
      }
      removed += 1;
      flagged.delete(id);
      const row = document.getElementById(`mylisting_${id}`);
      row?.classList.add("csboard-mh-removed");
    }
    updateRemoveButton();
    renderPanel();
    setStatus(
      `${removed} removed${failed > 0 ? `, ${failed} failed` : ""} \u2014 items are back in your inventory, relist them there`,
      failed > 0 ? "err" : "ok"
    );
  }
  function init() {
    wallet = getWalletFeeInfo();
    renderPanel();
    const container = listingContainer();
    if (container) {
      let scheduled = false;
      const obs = new MutationObserver(() => {
        if (scheduled) return;
        scheduled = true;
        setTimeout(() => {
          scheduled = false;
          renderPanel();
        }, 250);
      });
      obs.observe(container, { childList: true });
    } else {
      setTimeout(init, 1e3);
      return;
    }
    logger5.info("Market home ready", { walletFromPage: wallet.fromPage });
  }
  var bootstrap = () => {
    init();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => whenSiteEnabled("steam", bootstrap));
  } else {
    whenSiteEnabled("steam", bootstrap);
  }
})();

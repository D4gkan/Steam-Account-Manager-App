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

  // src/shared/price-engine.ts
  var logger = createLogger("price-engine");
  var COMPACT_KEY_MAP = {
    buff163: "b",
    buff163_buy: "bo",
    steam: "s",
    skinport: "sp",
    dmarket: "dm",
    csfloat: "cf",
    youpin: "yp",
    lisskins: "ls"
  };
  var PHASE_SOURCE_FALLBACK = ["b", "cf", "dm", "sp", "yp", "ls", "s"];
  function pickPhaseCents(row, preferred) {
    const p = row[preferred];
    if (p && p > 0) return p;
    for (const k of PHASE_SOURCE_FALLBACK) {
      const c = row[k];
      if (c && c > 0) return c;
    }
    return null;
  }
  var CURRENCIES = {
    USD: { short: "USD", sign: "$" },
    EUR: { short: "EUR", sign: "\u20AC" },
    GBP: { short: "GBP", sign: "\xA3" },
    CNY: { short: "CNY", sign: "\xA5" },
    RUB: { short: "RUB", sign: "\u20BD" },
    UAH: { short: "UAH", sign: "\u20B4" },
    BRL: { short: "BRL", sign: "R$" },
    TRY: { short: "TRY", sign: "\u20BA" },
    PLN: { short: "PLN", sign: "z\u0142" },
    KZT: { short: "KZT", sign: "\u20B8" },
    CAD: { short: "CAD", sign: "C$" },
    AUD: { short: "AUD", sign: "A$" },
    JPY: { short: "JPY", sign: "\xA5" },
    KRW: { short: "KRW", sign: "\u20A9" },
    INR: { short: "INR", sign: "\u20B9" }
  };
  var PRICES_STORAGE_KEY = "csboard_all_prices";
  var RATES_STORAGE_KEY = "csboard_exchange_rates";
  var PRICES_META_KEY = "csboard_prices_meta";
  var SETTINGS_KEY = "csboard_settings";
  var DEFAULT_SETTINGS = {
    currency: "USD",
    priceSource: "buff163"
  };
  function pickPriceSettings(raw) {
    const record = raw && typeof raw === "object" ? raw : {};
    return {
      currency: typeof record["currency"] === "string" ? record["currency"] : DEFAULT_SETTINGS.currency,
      priceSource: typeof record["priceSource"] === "string" ? record["priceSource"] : DEFAULT_SETTINGS.priceSource
    };
  }
  function stripVariantPrefix(name) {
    if (name.startsWith("\u2605 StatTrak\u2122 ")) return "\u2605 " + name.slice("\u2605 StatTrak\u2122 ".length);
    if (name.startsWith("StatTrak\u2122 ")) return name.slice("StatTrak\u2122 ".length);
    if (name.startsWith("Souvenir ")) return name.slice("Souvenir ".length);
    return name;
  }
  var PriceEngine = class {
    prices = {};
    exchangeRates = {};
    settings = DEFAULT_SETTINGS;
    loaded = false;
    loading = null;
    /** Initialize — load from chrome.storage */
    async init() {
      if (this.loaded) return;
      if (this.loading) return this.loading;
      this.loading = this._doInit();
      await this.loading;
      this.loading = null;
    }
    async _doInit() {
      try {
        const data = await chrome.storage.local.get([
          PRICES_STORAGE_KEY,
          RATES_STORAGE_KEY,
          SETTINGS_KEY
        ]);
        this.prices = data[PRICES_STORAGE_KEY] || {};
        this.exchangeRates = data[RATES_STORAGE_KEY] || {};
        this.settings = pickPriceSettings(data[SETTINGS_KEY]);
        this.loaded = true;
        logger.info("Price engine loaded", {
          items: Object.keys(this.prices).length,
          currency: this.settings.currency,
          source: this.settings.priceSource
        });
      } catch (err) {
        logger.error("Failed to load prices", { error: String(err) });
        this.loaded = true;
      }
    }
    /** Force reload settings from chrome.storage (e.g. after currency change) */
    async reload() {
      this.loaded = false;
      this.loading = null;
      await this.init();
    }
    /** Check if prices are loaded */
    get isLoaded() {
      return this.loaded;
    }
    /** Get number of cached items */
    get itemCount() {
      return Object.keys(this.prices).length;
    }
    /** Get current settings */
    getSettings() {
      return { ...this.settings };
    }
    /** Update settings */
    async updateSettings(partial) {
      this.settings = { ...this.settings, ...partial };
      const stored = await chrome.storage.local.get(SETTINGS_KEY);
      await chrome.storage.local.set({
        [SETTINGS_KEY]: {
          ...stored[SETTINGS_KEY] || {},
          // Write back the two keys this engine owns, never a whole snapshot.
          currency: this.settings.currency,
          priceSource: this.settings.priceSource
        }
      });
    }
    /**
     * Get price for an item using the user's primary source + currency.
     * For Doppler items, pass dopplerPhase (e.g. "Phase 2", "Sapphire") to get phase-specific price.
     * Keys in price cache: "★ Flip Knife | Doppler (FN) - Phase 2"
     *
     * Fallback: if exact name misses (common for new skins where PE is missing the
     * StatTrak™/Souvenir variant), strip the variant prefix and retry with the base
     * name. Pricing will be slightly off (ST items trade at a premium) but better than
     * a blank overlay. Use `getPriceWithFallback` suffix in meta if callers need to
     * know whether the hit was exact.
     */
    getPrice(marketHashName, dopplerPhase) {
      const key = COMPACT_KEY_MAP[this.settings.priceSource];
      if (dopplerPhase) {
        const phaseItem = this.prices[`${marketHashName} - ${dopplerPhase}`];
        if (phaseItem) {
          const cents = pickPhaseCents(phaseItem, key);
          if (cents) return this.formatPrice(cents);
        }
      }
      const exact = this.prices[marketHashName];
      if (exact) {
        const cents = exact[key];
        if (cents && cents > 0) return this.formatPrice(cents);
      }
      const base = stripVariantPrefix(marketHashName);
      if (base && base !== marketHashName) {
        const baseItem = this.prices[base];
        if (baseItem) {
          const cents = baseItem[key];
          if (cents && cents > 0) return this.formatPrice(cents);
        }
      }
      return null;
    }
    /**
     * Get price from a specific source.
     */
    getPriceFromSource(marketHashName, source) {
      const item = this.prices[marketHashName];
      if (!item) return null;
      const key = COMPACT_KEY_MAP[source];
      const cents = item[key];
      if (!cents || cents <= 0) return null;
      return this.formatPrice(cents);
    }
    /**
     * Get ALL prices for an item (all sources).
     */
    getAllPrices(marketHashName) {
      const item = this.prices[marketHashName];
      if (!item) return null;
      const result = {};
      for (const [source, key] of Object.entries(COMPACT_KEY_MAP)) {
        const cents = item[key];
        result[source] = cents && cents > 0 ? this.formatPrice(cents) : null;
      }
      return result;
    }
    /**
     * Get buff163 bid (sell order) and buy order prices for an item.
     * Used for the BuffBid + BuffBuyOrder display.
     */
    getBuffPrices(marketHashName, dopplerPhase) {
      let item = dopplerPhase ? this.prices[`${marketHashName} - ${dopplerPhase}`] : null;
      if (!item) item = this.prices[marketHashName];
      if (!item) {
        const base = stripVariantPrefix(marketHashName);
        if (base && base !== marketHashName) item = this.prices[base];
      }
      if (!item) return { bid: null, buyOrder: null };
      return {
        bid: item.b && item.b > 0 ? this.formatPrice(item.b) : null,
        buyOrder: item.bo && item.bo > 0 ? this.formatPrice(item.bo) : null
      };
    }
    /**
     * Get liquidity score for an item (0-100).
     */
    getLiquidity(marketHashName) {
      return this.prices[marketHashName]?.l ?? 0;
    }
    /**
     * Calculate total value of a list of items.
     */
    getTotalValue(marketHashNames) {
      let totalCents = 0;
      for (const name of marketHashNames) {
        const item = this.prices[name];
        if (!item) continue;
        const key = COMPACT_KEY_MAP[this.settings.priceSource];
        const cents = item[key];
        if (cents && cents > 0) totalCents += cents;
      }
      return this.formatPrice(totalCents);
    }
    /** Format cents to user's currency */
    formatPrice(usdCents) {
      const rate = this.exchangeRates[this.settings.currency] || 1;
      const converted = usdCents / 100 * rate;
      const currencyInfo = CURRENCIES[this.settings.currency] || CURRENCIES["USD"];
      const nf = new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
      return {
        raw: converted,
        display: `${currencyInfo.sign}${nf.format(converted)}`,
        cents: usdCents
      };
    }
    // --- Data Loading (called from service worker) ---
    /** Store new prices blob from API */
    async storePrices(prices, etag) {
      this.prices = prices;
      await chrome.storage.local.set({
        [PRICES_STORAGE_KEY]: prices,
        [PRICES_META_KEY]: { etag, lastFetched: Date.now(), count: Object.keys(prices).length }
      });
      logger.info("Prices stored", { count: Object.keys(prices).length, etag });
    }
    /** Store exchange rates */
    async storeExchangeRates(rates) {
      this.exchangeRates = rates;
      await chrome.storage.local.set({ [RATES_STORAGE_KEY]: rates });
    }
    /** Get stored ETag for conditional requests */
    async getStoredEtag() {
      const meta = await chrome.storage.local.get(PRICES_META_KEY);
      return meta[PRICES_META_KEY]?.etag ?? null;
    }
    /** Get last fetch timestamp */
    async getLastFetched() {
      const meta = await chrome.storage.local.get(PRICES_META_KEY);
      return meta[PRICES_META_KEY]?.lastFetched ?? 0;
    }
  };
  var priceEngine = new PriceEngine();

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
  var DEFAULT_SETTINGS2 = {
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

  // src/shared/storage.ts
  var logger2 = createLogger("storage");
  async function storageGet(key) {
    try {
      const result = await chrome.storage.local.get(key);
      return result[key];
    } catch (err) {
      logger2.error("Storage get failed", { key, error: String(err) });
      return void 0;
    }
  }
  async function getSettings() {
    const settings = await storageGet(STORAGE_KEYS.SETTINGS);
    return {
      ...DEFAULT_SETTINGS2,
      ...settings,
      portfolioSources: {
        ...DEFAULT_SETTINGS2.portfolioSources,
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

  // src/content-scripts/steam/market-search.ts
  var logger3 = createLogger("market-search");
  var MarketSearchScript = class {
    observer = null;
    initialized = false;
    async init() {
      if (this.initialized) return;
      this.initialized = true;
      logger3.info("Initializing market search page");
      await priceEngine.init();
      logger3.info("Price engine initialized", {
        loaded: priceEngine.isLoaded,
        itemCount: priceEngine.itemCount
      });
      this.setupObserver();
      this.processExistingResults();
    }
    destroy() {
      this.observer?.disconnect();
      this.observer = null;
      logger3.debug("Market search script destroyed");
    }
    // --- MutationObserver ---
    setupObserver() {
      const resultsContainer = document.getElementById("searchResultsRows") || document.querySelector(".market_listing_table");
      if (!resultsContainer) {
        logger3.warn("Search results container not found");
        return;
      }
      this.observer = new MutationObserver(() => {
        this.processExistingResults();
      });
      this.observer.observe(resultsContainer, { childList: true, subtree: true });
      logger3.debug("Market search observer started");
    }
    processExistingResults() {
      const results = document.querySelectorAll(".market_listing_row");
      results.forEach((result) => this.processResult(result));
    }
    // --- Per-Result Processing ---
    processResult(resultEl) {
      if (resultEl.hasAttribute("data-csboard-processed")) return;
      const itemName = this.getItemName(resultEl);
      if (!itemName) {
        resultEl.setAttribute("data-csboard-processed", "true");
        return;
      }
      const price = priceEngine.getPrice(itemName);
      if (!price) {
        logger3.debug("No price data available for item", { itemName });
        resultEl.setAttribute("data-csboard-processed", "true");
        return;
      }
      const steamPrice = this.getSteamPrice(resultEl);
      if (!steamPrice) {
        logger3.debug("Could not extract Steam price from listing", { itemName });
        resultEl.setAttribute("data-csboard-processed", "true");
        return;
      }
      const spread = Math.round((steamPrice - price.raw) / steamPrice * 100);
      const spreadClass = spread > 20 ? "good-deal" : spread > 10 ? "fair" : "pricey";
      const priceTag = document.createElement("span");
      priceTag.className = `csboard-search-price csboard-${spreadClass}`;
      priceTag.innerHTML = `
      <span class="csboard-source-price">${price.display}</span>
      <span class="csboard-spread" title="% savings from Steam price">${spread > 0 ? "Save " : ""}${Math.abs(spread)}%</span>
    `;
      const steamPriceEl = resultEl.querySelector(
        ".market_listing_price, .market_table_value"
      );
      if (steamPriceEl) {
        steamPriceEl.insertAdjacentElement("afterend", priceTag);
      } else {
        resultEl.insertAdjacentElement("afterbegin", priceTag);
      }
      resultEl.setAttribute("data-csboard-processed", "true");
    }
    // --- Helpers ---
    getItemName(resultEl) {
      const link = resultEl.querySelector('a[href*="/market/listings/"]');
      if (link?.href) {
        const match = link.href.match(/\/listings\/730\/(.+)$/);
        if (match && match[1]) return decodeURIComponent(match[1]);
      }
      const nameEl = resultEl.querySelector(".market_listing_item_name, .market_item_name");
      if (nameEl?.textContent) return nameEl.textContent.trim();
      return null;
    }
    getSteamPrice(resultEl) {
      const priceEl = resultEl.querySelector(
        ".market_listing_price, .market_table_value .normal_price"
      );
      if (!priceEl) return null;
      const text = priceEl.textContent?.trim() ?? "";
      return this.parseSteamPrice(text);
    }
    parseSteamPrice(text) {
      const cleaned = text.replace(/[^0-9.,]/g, "");
      const normalized = cleaned.includes(",") && !cleaned.includes(".") ? cleaned.replace(",", ".") : cleaned.replace(",", "");
      const value = parseFloat(normalized);
      return isNaN(value) ? null : value;
    }
  };
  var script = new MarketSearchScript();
  function init() {
    script.init().catch((err) => {
      logger3.error("Failed to initialize market search", { error: String(err) });
    });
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

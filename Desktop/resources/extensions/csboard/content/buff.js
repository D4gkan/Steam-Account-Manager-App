(() => {
  // src/shared/buff-enhancer.ts
  var CSBOARD_BUFF_EVENT_NAME = "CSBOARD_BUFF_API_RESPONSE_V1";
  var CSBOARD_BUFF_EVENT_VERSION = 1;
  var MAX_BUFF_EVENT_JSON_BYTES = 15e5;
  var isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  var isBuffHostname = (hostname) => hostname === "buff.163.com" || hostname.endsWith(".buff.163.com");
  function classifyBuffApiUrl(rawUrl) {
    let url;
    try {
      url = new URL(rawUrl);
    } catch {
      return null;
    }
    if (url.protocol !== "https:" || !isBuffHostname(url.hostname)) return null;
    const path = url.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "");
    if (path === "/api/market/goods/sell_order") return "sell_order";
    if (path === "/api/market/goods/buy_order") return "buy_order";
    if (path === "/api/market/goods/bundle_inventory") return "bundle_inventory";
    if (path.startsWith("/api/market/bundle_overview/")) return "bundle_overview";
    if (path === "/api/market/goods/buying") return "market_buying";
    if (path === "/api/market/goods") return "market_goods";
    if (path === "/api/market/sell_order/top_bookmarked") return "top_bookmarked";
    if (/^\/api\/market\/shop\/[^/]+\/sell_order$/.test(path)) return "shop_sell_order";
    if (/^\/api\/market\/shop\/[^/]+\/bill_order$/.test(path)) return "shop_bill_order";
    if (/^\/api\/market\/shop\/[^/]+\/featured$/.test(path)) return "shop_featured";
    if (path === "/api/market/item_desc_detail") return "item_detail";
    if (path === "/api/market/goods/price_history") return "price_history";
    return null;
  }
  function serializedSizeWithinLimit(value) {
    try {
      const json = JSON.stringify(value);
      return typeof json === "string" && new TextEncoder().encode(json).byteLength <= MAX_BUFF_EVENT_JSON_BYTES;
    } catch {
      return false;
    }
  }
  function normalizeBuffInterceptEvent(value) {
    if (!isRecord(value) || value.version !== CSBOARD_BUFF_EVENT_VERSION || typeof value.url !== "string" || value.url.length > 2048 || typeof value.status !== "number" || !Number.isInteger(value.status) || value.status < 200 || value.status > 299 || !isRecord(value.data)) {
      return null;
    }
    const kind = classifyBuffApiUrl(value.url);
    if (!kind || !serializedSizeWithinLimit(value.data)) return null;
    return {
      version: CSBOARD_BUFF_EVENT_VERSION,
      status: value.status,
      url: value.url,
      kind,
      data: value.data
    };
  }
  function formatBuffRelativeAge(createdAtSeconds, nowMs = Date.now()) {
    if (!Number.isFinite(createdAtSeconds) || createdAtSeconds <= 0) return "unknown";
    const elapsedMs = Math.max(0, nowMs - createdAtSeconds * 1e3);
    const minutes = Math.floor(elapsedMs / 6e4);
    if (minutes < 1) return "just now";
    if (minutes < 120) return `${minutes}m ago`;
    const hours = Math.floor(elapsedMs / 36e5);
    if (hours <= 48) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  }
  var roundTwo = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
  function computeBuffListingDifference(listingPriceCny, referencePriceCny) {
    if (!Number.isFinite(listingPriceCny) || listingPriceCny < 0 || !Number.isFinite(referencePriceCny) || referencePriceCny <= 0) {
      return null;
    }
    const differenceCny = roundTwo(listingPriceCny - referencePriceCny);
    const percentage = roundTwo(differenceCny / referencePriceCny * 100);
    return {
      differenceCny,
      percentage,
      direction: differenceCny < 0 ? "cheaper" : differenceCny > 0 ? "more_expensive" : "equal"
    };
  }
  var numericId = (value) => {
    const text = String(value);
    return /^\d{1,32}$/.test(text) ? text : null;
  };
  function buildBuffShareUrl(identity) {
    const goodsId = numericId(identity.goodsId);
    const classId = numericId(identity.classId);
    const instanceId = numericId(identity.instanceId);
    const assetId = numericId(identity.assetId);
    const sellOrderId = String(identity.sellOrderId);
    if (!goodsId || !classId || !instanceId || !assetId || !/^[A-Za-z0-9_-]{1,128}$/.test(sellOrderId)) {
      return null;
    }
    const url = new URL(`https://buff.163.com/goods/${goodsId}`);
    url.searchParams.set("appid", "730");
    url.searchParams.set("classid", classId);
    url.searchParams.set("instanceid", instanceId);
    url.searchParams.set("assetid", assetId);
    url.searchParams.set("contextid", "2");
    url.searchParams.set("sell_order_id", sellOrderId);
    return url.toString();
  }

  // src/shared/csfloat-lookup.ts
  var CSFLOAT_SEARCH_URL = "https://csfloat.com/search";
  var WEAR_RANGES = {
    "Factory New": { min: 0, max: 0.07 },
    "Minimal Wear": { min: 0.07, max: 0.15 },
    "Field-Tested": { min: 0.15, max: 0.38 },
    "Well-Worn": { min: 0.38, max: 0.45 },
    "Battle-Scarred": { min: 0.45, max: 1 }
  };
  var WEARS = Object.keys(WEAR_RANGES);
  var isPositiveIndex = (value) => Number.isInteger(value) && Number(value) > 0;
  var isWear = (value) => typeof value === "string" && WEARS.includes(value);
  var tagText = (tag) => [
    tag.category,
    tag.category_name,
    tag.internal_name,
    tag.localized_category_name,
    tag.localized_tag_name,
    tag.name
  ].filter((value) => typeof value === "string").join(" ");
  var parseWear = (item) => {
    if (isWear(item.wear)) return item.wear;
    const nameMatch = item.marketHashName.match(
      /\((Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\)\s*$/
    );
    if (nameMatch?.[1] && isWear(nameMatch[1])) return nameMatch[1];
    for (const tag of item.tags ?? []) {
      const text = tagText(tag);
      const wear = WEARS.find((candidate) => text.includes(candidate));
      if (wear) return wear;
    }
    return null;
  };
  var classifyItem = (item, wear) => {
    const name = item.marketHashName.trim();
    const typeText = [item.itemType ?? "", ...(item.tags ?? []).map(tagText)].join(" ");
    const isGlove = item.isGlove === true || /\bgloves?\b|\bhand wraps?\b/i.test(typeText) || /\bgloves?\b|\bhand wraps?\b/i.test(name);
    const isKnife = item.isKnife === true || /\bknife\b|\bbayonet\b/i.test(typeText) || /^★(?:\s+StatTrak™?)?\s+/u.test(name) && !isGlove;
    const hasPaintIdentity = isPositiveIndex(item.defIndex) && isPositiveIndex(item.paintIndex);
    const isPainted = wear !== null || hasPaintIdentity || isKnife || isGlove;
    const isSouvenir = item.isSouvenir === true || /\bSouvenir\b/i.test(name);
    const isStatTrak = item.isStatTrak === true || /\bStatTrak(?:™)?(?=\s|$)/i.test(name);
    return { hasPaintIdentity, isGlove, isKnife, isPainted, isSouvenir, isStatTrak };
  };
  var decimalString = (value) => {
    if (value === 0 || value === 1) return String(value);
    return value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
  };
  var withDopplerPhase = (marketHashName, dopplerPhase) => {
    const name = marketHashName.trim();
    const phase = dopplerPhase?.trim().replace(/\s+/g, " ");
    if (!phase) return name;
    const lowerName = name.toLocaleLowerCase("en-US");
    const lowerPhase = phase.toLocaleLowerCase("en-US");
    if (lowerName.includes(`[${lowerPhase}]`) || lowerName.includes(lowerPhase)) return name;
    return `${name} [${phase}]`;
  };
  var buildCsfloatSearchUrl = (item, options = {}) => {
    const mode = options.mode ?? "comparable";
    const url = new URL(CSFLOAT_SEARCH_URL);
    const wear = parseWear(item);
    const classification = classifyItem(item, wear);
    if (mode === "comparable") {
      if (classification.isPainted) {
        const category = classification.isSouvenir ? 3 : classification.isStatTrak ? 2 : 1;
        url.searchParams.set("category", String(category));
      }
      url.searchParams.set("sort_by", "lowest_price");
      if (wear) {
        const range = WEAR_RANGES[wear];
        let maxFloat = range.max;
        const floatValue = item.floatValue;
        const canNarrow = options.dynamicFloatForGloves !== false && classification.isGlove && typeof floatValue === "number" && Number.isFinite(floatValue) && floatValue >= range.min && floatValue <= range.max;
        if (canNarrow) {
          const roundedUp = Math.ceil(floatValue * 100) / 100;
          maxFloat = Math.min(range.max, roundedUp);
          if (maxFloat <= range.min) {
            maxFloat = Math.min(range.max, range.min + 0.01);
          }
        }
        url.searchParams.set("min_float", decimalString(range.min));
        url.searchParams.set("max_float", decimalString(maxFloat));
      }
      url.searchParams.set("type", "buy_now");
      if (classification.hasPaintIdentity) {
        url.searchParams.set("def_index", String(item.defIndex));
        url.searchParams.set("paint_index", String(item.paintIndex));
      } else {
        const fallbackName = withDopplerPhase(item.marketHashName, item.dopplerPhase);
        if (fallbackName) url.searchParams.set("market_hash_name", fallbackName);
      }
    } else {
      const fallbackName = withDopplerPhase(item.marketHashName, item.dopplerPhase);
      if (fallbackName) url.searchParams.set("market_hash_name", fallbackName);
    }
    return url.toString();
  };

  // src/content-scripts/buff/model.ts
  var PRICE_SOURCE_KEYS = {
    buff163: "b",
    buff163_buy: "bo",
    steam: "s",
    skinport: "sp",
    dmarket: "dm",
    csfloat: "cf",
    youpin: "yp",
    lisskins: "ls"
  };
  var SELL_KINDS = /* @__PURE__ */ new Set([
    "sell_order",
    "bundle_inventory",
    "bundle_overview",
    "top_bookmarked",
    "shop_sell_order",
    "shop_featured"
  ]);
  var isRecord2 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  var firstRecord = (...values) => {
    for (const value of values) {
      if (isRecord2(value)) return value;
    }
    return {};
  };
  var finiteNumber = (value) => {
    if (typeof value === "string" && value.trim() === "") return null;
    const number = typeof value === "number" ? value : Number(value);
    return Number.isFinite(number) ? number : null;
  };
  var money = (value) => {
    const number = finiteNumber(value);
    return number !== null && number > 0 ? number : null;
  };
  var boundedFloat = (value) => {
    const number = finiteNumber(value);
    return number !== null && number >= 0 && number <= 1 ? number : null;
  };
  var integer = (value) => {
    const number = finiteNumber(value);
    return number !== null && Number.isInteger(number) && number >= 0 ? number : null;
  };
  var safeId = (value) => {
    if (typeof value !== "string" && typeof value !== "number") return null;
    const text = String(value).trim();
    return /^[A-Za-z0-9_-]{1,128}$/.test(text) ? text : null;
  };
  var safeNumericId = (value) => {
    const text = safeId(value);
    return text && /^\d{1,32}$/.test(text) ? text : null;
  };
  var nonEmptyText = (...values) => {
    for (const value of values) {
      if (typeof value !== "string") continue;
      const text = value.trim();
      if (text && text.length <= 512) return text;
    }
    return null;
  };
  var timestampSeconds = (value) => {
    const numeric = finiteNumber(value);
    if (numeric !== null && numeric > 0) {
      return numeric > 1e10 ? Math.floor(numeric / 1e3) : Math.floor(numeric);
    }
    if (typeof value === "string") {
      const parsed = Date.parse(value);
      if (Number.isFinite(parsed) && parsed > 0) return Math.floor(parsed / 1e3);
    }
    return null;
  };
  var responseData = (payload) => isRecord2(payload.data) ? payload.data : payload;
  var responseItems = (root, kind) => {
    if (kind === "bundle_overview" || kind === "item_detail") return [root];
    if (!Array.isArray(root.items)) return [];
    return root.items.filter(isRecord2);
  };
  var goodsInfoMap = (root) => isRecord2(root.goods_infos) ? root.goods_infos : {};
  var goodsInfoFor = (root, record, goodsId) => {
    const inline = firstRecord(record.goods_info, record.goodsInfo);
    if (Object.keys(inline).length > 0) return inline;
    const infos = goodsInfoMap(root);
    if (goodsId && isRecord2(infos[goodsId])) return infos[goodsId];
    return {};
  };
  var tagsFrom = (value) => {
    const candidates = Array.isArray(value) ? value : isRecord2(value) ? Object.values(value) : [];
    const tags = [];
    for (const candidate of candidates) {
      if (!isRecord2(candidate)) continue;
      const tag = {};
      for (const key of [
        "category",
        "category_name",
        "internal_name",
        "localized_category_name",
        "localized_tag_name",
        "name"
      ]) {
        if (typeof candidate[key] === "string") tag[key] = candidate[key];
      }
      if (Object.keys(tag).length > 0) tags.push(tag);
    }
    return tags;
  };
  var defIndexFromDescriptions = (value) => {
    if (!Array.isArray(value)) return null;
    for (const entry of value) {
      if (!isRecord2(entry) || !isRecord2(entry.app_data)) continue;
      const value2 = integer(entry.app_data.def_index);
      if (value2 !== null) return value2;
    }
    return null;
  };
  var urlParam = (rawUrl, key) => {
    if (!rawUrl) return null;
    try {
      return safeId(new URL(rawUrl).searchParams.get(key));
    } catch {
      return null;
    }
  };
  var normalizeItem = (kind, root, record, index, rawUrl) => {
    const asset = firstRecord(record.asset_info, record.assetInfo, root.steam_asset_info);
    const assetInfo = firstRecord(asset.info, root.steam_asset_info);
    const marketGoodsId = kind === "market_goods" || kind === "market_buying" ? record.id : null;
    const goodsId = safeNumericId(
      record.goods_id ?? asset.goods_id ?? root.goods_id ?? marketGoodsId ?? urlParam(rawUrl, "goods_id")
    );
    const goodsInfo = goodsInfoFor(root, record, goodsId);
    const orderId = safeId(
      kind === "market_goods" || kind === "market_buying" ? urlParam(rawUrl, "sell_order_id") : record.id ?? root.id ?? urlParam(rawUrl, "sell_order_id")
    );
    const name = nonEmptyText(
      record.market_hash_name,
      record.marketHashName,
      goodsInfo.market_hash_name,
      record.name,
      goodsInfo.name,
      firstRecord(root.asset_info).market_hash_name
    );
    const rawOrderPrice = money(record.price ?? root.price);
    const sellMin = money(record.sell_min_price ?? root.sell_min_price);
    const buyMax = money(record.buy_max_price ?? root.buy_max_price);
    const buffReference = money(
      record.sell_reference_price ?? record.reference_price ?? root.sell_reference_price ?? root.reference_price
    );
    const steamPrice = money(
      record.steam_price_cny ?? goodsInfo.steam_price_cny ?? root.steam_price_cny
    );
    const listingPriceCny = kind === "market_goods" || kind === "market_buying" ? sellMin : rawOrderPrice;
    const liveSellPriceCny = SELL_KINDS.has(kind) ? rawOrderPrice : sellMin;
    const liveBuyPriceCny = kind === "buy_order" ? rawOrderPrice : buyMax;
    const bargainFloor = money(record.lowest_bargain_price ?? root.lowest_bargain_price);
    const allowBargain = (record.allow_bargain ?? root.allow_bargain) === true && bargainFloor !== null;
    const assetId = safeNumericId(asset.assetid ?? asset.asset_id);
    const classId = safeNumericId(asset.classid ?? asset.class_id);
    const instanceId = safeNumericId(asset.instanceid ?? asset.instance_id);
    const floatValue = boundedFloat(asset.paintwear ?? assetInfo.paintwear ?? record.paintwear);
    const paintIndex = integer(assetInfo.paintindex ?? asset.paintindex);
    const paintSeed = integer(assetInfo.paintseed ?? asset.paintseed);
    const defIndex = integer(assetInfo.def_index) ?? defIndexFromDescriptions(root.descriptions);
    const dopplerPhase = nonEmptyText(record.phase_name, root.phase_name);
    const goodsInfoDetails = firstRecord(goodsInfo.info);
    return {
      key: [kind, orderId ?? "", goodsId ?? "", assetId ?? "", index].join(":"),
      kind,
      goodsId,
      orderId,
      name,
      listingPriceCny,
      unitPriceCny: money(record.unit_price ?? root.unit_price),
      liveSellPriceCny,
      liveBuyPriceCny,
      buffReferencePriceCny: buffReference,
      steamPriceCny: steamPrice,
      createdAtSeconds: timestampSeconds(record.created_at ?? root.created_at),
      allowBargain,
      lowestBargainPriceCny: allowBargain ? bargainFloor : null,
      assetId,
      classId,
      instanceId,
      floatValue,
      paintIndex,
      paintSeed,
      defIndex,
      dopplerPhase,
      tags: tagsFrom(goodsInfo.tags ?? goodsInfoDetails.tags)
    };
  };
  var priceHistorySummary = (root) => {
    if (!Array.isArray(root.lines)) return null;
    const points = [];
    for (const line of root.lines) {
      if (!isRecord2(line) || line.chart_type !== "price" || line.allow === false || !Array.isArray(line.points)) {
        continue;
      }
      for (const point of line.points) {
        if (!Array.isArray(point) || point.length < 2) continue;
        const time = finiteNumber(point[0]);
        const price = money(point[1]);
        if (time !== null && price !== null) points.push([time, price]);
      }
    }
    if (points.length === 0) return null;
    points.sort((a, b) => a[0] - b[0]);
    const prices = points.map((point) => point[1]);
    return {
      days: integer(root.days),
      latest: prices[prices.length - 1],
      minimum: Math.min(...prices),
      maximum: Math.max(...prices),
      currency: nonEmptyText(root.currency) ?? "CNY",
      currencySymbol: nonEmptyText(root.currency_symbol) ?? "CN\xA5"
    };
  };
  function extractBuffApiModels(kind, payload, rawUrl) {
    const root = responseData(payload);
    if (kind === "price_history") {
      return { items: [], priceHistory: priceHistorySummary(root) };
    }
    return {
      items: responseItems(root, kind).map((record, index) => normalizeItem(kind, root, record, index, rawUrl)),
      priceHistory: null
    };
  }
  function convertCnyToCurrency(amountCny, currency, exchangeRates) {
    if (!Number.isFinite(amountCny) || amountCny < 0) return null;
    const target = currency.trim().toUpperCase();
    if (target === "CNY") return amountCny;
    const cnyPerUsd = finiteNumber(exchangeRates.CNY);
    const targetPerUsd = finiteNumber(exchangeRates[target]);
    if (cnyPerUsd === null || cnyPerUsd <= 0 || targetPerUsd === null || targetPerUsd <= 0) {
      return null;
    }
    return amountCny / cnyPerUsd * targetPerUsd;
  }
  function formatCurrencyAmount(amount, currency) {
    const normalized = currency.trim().toUpperCase();
    if (!Number.isFinite(amount)) return "\u2014";
    if (normalized === "CNY") {
      const sign = amount < 0 ? "-" : "";
      return `${sign}CN\xA5${Math.abs(amount).toFixed(2)}`;
    }
    try {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: normalized,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    } catch {
      return `${normalized || "USD"} ${amount.toFixed(2)}`;
    }
  }
  function formatCnyWithSelected(amountCny, currency, exchangeRates) {
    const cny = formatCurrencyAmount(amountCny, "CNY");
    if (currency.trim().toUpperCase() === "CNY") return cny;
    const converted = convertCnyToCurrency(amountCny, currency, exchangeRates);
    return converted === null ? cny : `${cny} \xB7 ${formatCurrencyAmount(converted, currency)}`;
  }
  function resolveLocalReferencePrice(marketHashName, state) {
    const name = marketHashName.trim();
    if (!name) return null;
    let cents = null;
    const source = state.priceSource.trim().toLowerCase();
    if (source === "csboard") {
      cents = money(state.csboardPrices[`${name}|`]);
    } else {
      const compactKey = PRICE_SOURCE_KEYS[source];
      const row = state.allPrices[name];
      if (compactKey && isRecord2(row)) cents = money(row[compactKey]);
    }
    const cnyPerUsd = finiteNumber(state.exchangeRates.CNY);
    if (cents === null || cnyPerUsd === null || cnyPerUsd <= 0) return null;
    return {
      cny: cents / 100 * cnyPerUsd,
      source,
      usdCents: cents
    };
  }
  var canonicalGoodsUrl = (goodsId) => {
    if (!goodsId || !/^\d{1,32}$/.test(goodsId)) return null;
    const url = new URL(`https://buff.163.com/goods/${goodsId}`);
    url.searchParams.set("from", "market");
    return url.toString();
  };
  function buildBuffActionLinks(model) {
    const name = model.name?.trim() ?? "";
    const goods = canonicalGoodsUrl(model.goodsId);
    let share = null;
    if (model.goodsId && model.classId && model.instanceId && model.assetId && model.orderId) {
      share = buildBuffShareUrl({
        goodsId: model.goodsId,
        classId: model.classId,
        instanceId: model.instanceId,
        assetId: model.assetId,
        sellOrderId: model.orderId
      });
    }
    if (!name) {
      return { csfloat: null, steamMarket: null, findSimilar: null, goods, share };
    }
    const steamMarket = new URL(`https://steamcommunity.com/market/listings/730/${encodeURIComponent(name)}`);
    const similar = new URL("https://buff.163.com/market/csgo");
    const similarHash = new URLSearchParams({
      tab: "selling",
      page_num: "1",
      search: name
    });
    similar.hash = similarHash.toString();
    return {
      csfloat: buildCsfloatSearchUrl({
        marketHashName: name,
        defIndex: model.defIndex,
        paintIndex: model.paintIndex,
        paintSeed: model.paintSeed,
        floatValue: model.floatValue,
        dopplerPhase: model.dopplerPhase,
        tags: model.tags
      }),
      steamMarket: steamMarket.toString(),
      findSimilar: similar.toString(),
      goods,
      share
    };
  }
  function createStaticBuffModel(input) {
    const bargainFloor = money(input.lowestBargainPrice);
    const allowBargain = input.allowBargain === true && bargainFloor !== null;
    const goodsId = safeNumericId(input.goodsId);
    const orderId = safeId(input.orderId);
    const assetId = safeNumericId(input.assetId);
    const price = money(input.price);
    return {
      key: ["static", orderId ?? "", goodsId ?? "", assetId ?? ""].join(":"),
      kind: "static",
      goodsId,
      orderId,
      name: nonEmptyText(input.name),
      listingPriceCny: price,
      unitPriceCny: null,
      liveSellPriceCny: price,
      liveBuyPriceCny: null,
      buffReferencePriceCny: null,
      steamPriceCny: null,
      createdAtSeconds: timestampSeconds(input.createdAt),
      allowBargain,
      lowestBargainPriceCny: allowBargain ? bargainFloor : null,
      assetId,
      classId: safeNumericId(input.classId),
      instanceId: safeNumericId(input.instanceId),
      floatValue: boundedFloat(input.floatValue),
      paintIndex: integer(input.paintIndex),
      paintSeed: integer(input.paintSeed),
      defIndex: null,
      dopplerPhase: null,
      tags: []
    };
  }

  // src/content-scripts/buff/buff.ts
  var CONTROL_EVENT = "CSBOARD_BUFF_CONTROL_V1";
  var NAVIGATION_EVENT = "CSBOARD_BUFF_NAVIGATION_V1";
  var EVENT_VERSION = 1;
  var SETTINGS_KEY = "csboard_settings";
  var RATES_KEY = "csboard_exchange_rates";
  var PRICES_KEY = "csboard_all_prices";
  var CSBOARD_PRICES_KEY = "csboard_prices";
  var OWNED_SELECTOR = '[data-csboard-buff-owned="true"]';
  var STATIC_DATASET_LIMIT = 1e5;
  var isRecord3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  var recordMap = (value) => {
    if (!isRecord3(value)) return {};
    const result = {};
    for (const [key, entry] of Object.entries(value)) {
      if (isRecord3(entry)) result[key] = entry;
    }
    return result;
  };
  var numberMap = (value) => {
    if (!isRecord3(value)) return {};
    const result = {};
    for (const [key, entry] of Object.entries(value)) {
      if (typeof entry === "number" && Number.isFinite(entry) && entry > 0) result[key] = entry;
    }
    return result;
  };
  var defaultPriceState = () => ({
    currency: "USD",
    priceSource: "buff163",
    exchangeRates: {},
    allPrices: {},
    csboardPrices: {}
  });
  var enabled = false;
  var bridgeLoaded = false;
  var observer = null;
  var renderTimer = null;
  var renderSequence = 0;
  var stateGeneration = 0;
  var localPriceState = defaultPriceState();
  var latestHistory = null;
  var batches = /* @__PURE__ */ new Map();
  var knownByGoodsId = /* @__PURE__ */ new Map();
  var knownByOrderId = /* @__PURE__ */ new Map();
  var isBuffUrl = (rawUrl) => {
    try {
      const url = new URL(rawUrl);
      return url.protocol === "https:" && (url.hostname === "buff.163.com" || url.hostname.endsWith(".buff.163.com"));
    } catch {
      return false;
    }
  };
  function emitControlState() {
    if (!bridgeLoaded) return;
    document.dispatchEvent(new CustomEvent(CONTROL_EVENT, {
      detail: { version: EVENT_VERSION, enabled }
    }));
  }
  function injectPageBridge() {
    const inject = () => {
      const root = document.documentElement;
      if (!root) return false;
      const script = document.createElement("script");
      script.id = "csboard-buff-interceptor-loader";
      script.src = chrome.runtime.getURL("injectToPage/buffInterceptor.js");
      script.addEventListener("load", () => {
        bridgeLoaded = true;
        script.remove();
        emitControlState();
      }, { once: true });
      script.addEventListener("error", () => script.remove(), { once: true });
      root.appendChild(script);
      return true;
    };
    if (inject()) return;
    const earlyObserver = new MutationObserver(() => {
      if (!inject()) return;
      earlyObserver.disconnect();
    });
    earlyObserver.observe(document, { childList: true, subtree: true });
  }
  function clearRuntimeData() {
    batches.clear();
    knownByGoodsId.clear();
    knownByOrderId.clear();
    latestHistory = null;
  }
  function removeOwnedNodes() {
    document.querySelectorAll(OWNED_SELECTOR).forEach((node) => node.remove());
  }
  function disableEnhancements() {
    enabled = false;
    emitControlState();
    observer?.disconnect();
    observer = null;
    if (renderTimer !== null) window.clearTimeout(renderTimer);
    renderTimer = null;
    removeOwnedNodes();
    clearRuntimeData();
  }
  function nodeIsOwned(node) {
    return node instanceof Element && (node.matches(OWNED_SELECTOR) || node.closest(OWNED_SELECTOR) !== null);
  }
  function ensureObserver() {
    if (!enabled || observer || !document.documentElement) return;
    observer = new MutationObserver((mutations) => {
      const hasBuffMutation = mutations.some((mutation) => {
        if (nodeIsOwned(mutation.target)) return false;
        const changed = [...mutation.addedNodes, ...mutation.removedNodes];
        return changed.length === 0 || changed.some((node) => !nodeIsOwned(node));
      });
      if (hasBuffMutation) scheduleRender();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }
  function enableEnhancements() {
    if (enabled) {
      scheduleRender();
      return;
    }
    enabled = true;
    emitControlState();
    ensureObserver();
    scheduleRender();
  }
  async function reloadLocalState() {
    const generation = ++stateGeneration;
    try {
      const values = await chrome.storage.local.get([
        SETTINGS_KEY,
        RATES_KEY,
        PRICES_KEY,
        CSBOARD_PRICES_KEY
      ]);
      if (generation !== stateGeneration) return;
      const settings = isRecord3(values[SETTINGS_KEY]) ? values[SETTINGS_KEY] : {};
      localPriceState = {
        currency: typeof settings.currency === "string" ? settings.currency : "USD",
        priceSource: typeof settings.priceSource === "string" ? settings.priceSource : "buff163",
        exchangeRates: numberMap(values[RATES_KEY]),
        allPrices: recordMap(values[PRICES_KEY]),
        csboardPrices: numberMap(values[CSBOARD_PRICES_KEY])
      };
      const enhancementsOn = settings.enhancementsEnabled !== false;
      if (enhancementsOn && settings.showBetterBuffOnBuff === true) enableEnhancements();
      else disableEnhancements();
    } catch {
      if (generation === stateGeneration) disableEnhancements();
    }
  }
  function scheduleRender(delayMs = 40) {
    if (!enabled) return;
    if (renderTimer !== null) window.clearTimeout(renderTimer);
    renderTimer = window.setTimeout(() => {
      renderTimer = null;
      renderAll();
    }, delayMs);
  }
  function cacheKnownModel(model) {
    if (model.goodsId) knownByGoodsId.set(model.goodsId, model);
    if (model.orderId) knownByOrderId.set(model.orderId, model);
  }
  function enrichKnownModel(model, row) {
    const known = (model.orderId ? knownByOrderId.get(model.orderId) : void 0) ?? (model.goodsId ? knownByGoodsId.get(model.goodsId) : void 0);
    const domName = row ? findItemName(row) : findPageItemName();
    const name = model.name ?? known?.name ?? domName;
    if (name === model.name) return model;
    return { ...model, name };
  }
  function onApiEvent(event) {
    if (!enabled || !(event instanceof CustomEvent)) return;
    const normalized = normalizeBuffInterceptEvent(event.detail);
    if (!normalized) return;
    const models = extractBuffApiModels(normalized.kind, normalized.data, normalized.url);
    for (const model of models.items) cacheKnownModel(model);
    if (models.priceHistory) latestHistory = models.priceHistory;
    batches.set(normalized.kind, { sequence: ++renderSequence, models });
    scheduleRender();
  }
  function onNavigation(event) {
    if (!enabled || !(event instanceof CustomEvent) || !isRecord3(event.detail)) return;
    if (event.detail.version !== EVENT_VERSION || typeof event.detail.url !== "string" || !isBuffUrl(event.detail.url)) return;
    removeOwnedNodes();
    clearRuntimeData();
    scheduleRender(80);
  }
  function uniqueElements(selectors) {
    const seen = /* @__PURE__ */ new Set();
    const result = [];
    for (const selector of selectors) {
      document.querySelectorAll(selector).forEach((element) => {
        if (seen.has(element)) return;
        seen.add(element);
        result.push(element);
      });
    }
    return result;
  }
  function rowsForKind(kind) {
    switch (kind) {
      case "sell_order":
        return uniqueElements(["tr.selling"]);
      case "buy_order":
        return uniqueElements([".list_tb_csgo > tr", ".list_tb_csgo > tbody > tr"]).filter((row) => row.querySelector("td") !== null && !row.classList.contains("tr_gallery") && !row.classList.contains("selling"));
      case "bundle_inventory":
        return uniqueElements([".list_tb_csgo > tr", ".list_tb_csgo > tbody > tr"]).filter((row) => row.querySelector("td") !== null && !row.classList.contains("tr_gallery"));
      case "bundle_overview":
        return uniqueElements([".list_tb_csgo > tr.tr_gallery", ".list_tb_csgo > tbody > tr.tr_gallery"]);
      case "market_goods":
      case "market_buying":
      case "top_bookmarked":
        return uniqueElements(["#j_list_card li"]);
      case "shop_sell_order":
        return uniqueElements(["li.my_shop_selling"]);
      case "shop_bill_order":
        return uniqueElements(["#recent-deal-container li"]);
      case "shop_featured":
        return uniqueElements(["#j_recommend li"]);
      case "item_detail":
        return uniqueElements([".popup-inspect-cont"]);
      case "price_history":
        return [];
    }
  }
  function hrefsIn(element) {
    const anchors = element.matches("a[href]") ? [element] : Array.from(element.querySelectorAll("a[href]"));
    const urls = [];
    for (const anchor of anchors.slice(0, 30)) {
      try {
        urls.push(new URL(anchor.href, location.href));
      } catch {
      }
    }
    return urls;
  }
  function rowContainsOrderId(row, orderId) {
    const direct = [
      row.getAttribute("data-orderid"),
      row.getAttribute("data-order-id"),
      row.getAttribute("data-sell-order-id"),
      row.querySelector("[data-orderid]")?.getAttribute("data-orderid"),
      row.querySelector("[data-order-id]")?.getAttribute("data-order-id"),
      row.querySelector("[data-sell-order-id]")?.getAttribute("data-sell-order-id")
    ];
    if (direct.some((value) => value === orderId)) return true;
    return hrefsIn(row).some((url) => url.searchParams.get("sell_order_id") === orderId || url.searchParams.get("order_id") === orderId);
  }
  function rowContainsGoodsId(row, goodsId) {
    if (row.getAttribute("data-goods-id") === goodsId || row.querySelector("[data-goods-id]")?.getAttribute("data-goods-id") === goodsId) {
      return true;
    }
    return hrefsIn(row).some((url) => new RegExp(`^/goods/${goodsId}(?:/|$)`).test(url.pathname) || url.searchParams.get("goods_id") === goodsId);
  }
  function matchRows(models, rows) {
    const used = /* @__PURE__ */ new Set();
    const pairs = [];
    models.forEach((model) => {
      let row = model.orderId ? rows.find((candidate) => !used.has(candidate) && rowContainsOrderId(candidate, model.orderId)) : void 0;
      if (!row && model.goodsId) {
        row = rows.find((candidate) => !used.has(candidate) && rowContainsGoodsId(candidate, model.goodsId));
      }
      if (!row) return;
      used.add(row);
      pairs.push([model, row]);
    });
    return pairs;
  }
  function resolvePanelHost(row) {
    if (row.tagName === "TR") {
      return row.querySelector("td:last-child") ?? row.querySelector("td") ?? row;
    }
    return row;
  }
  function ownedElement(tagName, className) {
    const element = document.createElement(tagName);
    element.className = className;
    element.dataset.csboardBuffOwned = "true";
    return element;
  }
  function makeExternalLink(label, href, className = "csboard-buff-action") {
    const link = ownedElement("a", className);
    link.textContent = label;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }
  function appendPriceLine(container, label, priceCny, reference = null) {
    const line = ownedElement("div", "csboard-buff-price-line");
    const name = ownedElement("span", "csboard-buff-price-label");
    name.textContent = label;
    const value = ownedElement("strong", "csboard-buff-price-value");
    value.textContent = formatCnyWithSelected(
      priceCny,
      localPriceState.currency,
      localPriceState.exchangeRates
    );
    line.append(name, value);
    if (reference) {
      const difference = computeBuffListingDifference(priceCny, reference.cny);
      if (difference) {
        const delta = ownedElement("span", `csboard-buff-difference csboard-buff-${difference.direction}`);
        const sign = difference.differenceCny > 0 ? "+" : "";
        const percentSign = difference.percentage > 0 ? "+" : "";
        delta.textContent = `${sign}${formatCurrencyAmount(difference.differenceCny, "CNY")} (${percentSign}${difference.percentage.toFixed(2)}%) vs ${reference.label}`;
        line.appendChild(delta);
      }
    }
    container.appendChild(line);
  }
  function appendMetadata(panel, model) {
    const values = [];
    if (model.floatValue !== null) values.push(`Float ${model.floatValue.toFixed(8)}`);
    if (model.paintSeed !== null) values.push(`Seed ${model.paintSeed}`);
    if (model.paintIndex !== null) values.push(`Paint ${model.paintIndex}`);
    if (values.length === 0) return;
    const metadata = ownedElement("div", "csboard-buff-metadata");
    metadata.textContent = values.join(" \xB7 ");
    panel.appendChild(metadata);
  }
  function appendActions(panel, model) {
    const links = buildBuffActionLinks(model);
    const actions = ownedElement("div", "csboard-buff-actions");
    if (links.csfloat) actions.appendChild(makeExternalLink("CSFloat", links.csfloat));
    if (links.steamMarket) actions.appendChild(makeExternalLink("Steam Market", links.steamMarket));
    if (links.findSimilar) actions.appendChild(makeExternalLink("Find similar", links.findSimilar));
    if (links.goods) actions.appendChild(makeExternalLink("BUFF item", links.goods));
    if (links.share) {
      const share = ownedElement("button", "csboard-buff-action csboard-buff-share");
      share.type = "button";
      share.textContent = "Share";
      share.title = "Copy the exact, credential-free BUFF listing URL";
      share.addEventListener("click", () => {
        void navigator.clipboard.writeText(links.share).then(() => {
          share.textContent = "Copied";
          window.setTimeout(() => {
            share.textContent = "Share";
          }, 1500);
        }).catch(() => {
          share.textContent = "Copy failed";
          window.setTimeout(() => {
            share.textContent = "Share";
          }, 1500);
        });
      });
      actions.appendChild(share);
    }
    if (model.allowBargain && model.lowestBargainPriceCny !== null) {
      const bargainTarget = links.share ?? links.goods;
      if (bargainTarget) {
        const bargain = makeExternalLink(
          `Open \xB7 BUFF-reported floor \u2265 ${formatCnyWithSelected(
            model.lowestBargainPriceCny,
            localPriceState.currency,
            localPriceState.exchangeRates
          )}`,
          bargainTarget,
          "csboard-buff-action csboard-buff-bargain"
        );
        bargain.title = "BUFF supplied this exact bargain floor. Opening the listing does not submit an offer.";
        actions.appendChild(bargain);
      }
    }
    if (actions.childElementCount > 0) panel.appendChild(actions);
  }
  function renderPanel(row, rawModel, source) {
    const host = resolvePanelHost(row);
    const model = enrichKnownModel(rawModel, row);
    const existing = Array.from(host.children).find((child) => child instanceof HTMLElement && child.classList.contains("csboard-buff-panel"));
    if (existing instanceof HTMLElement) {
      if (source === "static" && existing.dataset.csboardBuffSource === "api") return;
      existing.remove();
    }
    const panel = ownedElement("section", "csboard-buff-panel");
    panel.dataset.csboardBuffSource = source;
    panel.dataset.csboardBuffKey = model.key;
    const header = ownedElement("div", "csboard-buff-header");
    const brand = ownedElement("strong", "csboard-buff-brand");
    brand.textContent = source === "api" ? "CSBOARD \xB7 BUFF-reported" : "CSBOARD \xB7 page-derived";
    brand.title = source === "api" ? "Marketplace data reported by the visited BUFF page; not independently authenticated by CSBOARD." : "Marketplace data read from the visible BUFF page.";
    header.appendChild(brand);
    if (model.createdAtSeconds !== null) {
      const age = ownedElement("span", "csboard-buff-age");
      age.textContent = `Listed ${formatBuffRelativeAge(model.createdAtSeconds)}`;
      header.appendChild(age);
    }
    panel.appendChild(header);
    if (model.name) {
      const title = ownedElement("div", "csboard-buff-name");
      title.textContent = model.name;
      panel.appendChild(title);
    }
    const prices = ownedElement("div", "csboard-buff-prices");
    const localReference = model.name ? resolveLocalReferencePrice(model.name, localPriceState) : null;
    const comparisonReference = localReference ? { cny: localReference.cny, label: `CSBOARD ${localReference.source}` } : model.buffReferencePriceCny !== null ? { cny: model.buffReferencePriceCny, label: "BUFF reference" } : null;
    const listingEqualsSell = model.listingPriceCny !== null && model.liveSellPriceCny !== null && Math.abs(model.listingPriceCny - model.liveSellPriceCny) < 1e-4;
    if (model.listingPriceCny !== null) {
      appendPriceLine(
        prices,
        listingEqualsSell ? "Live sell / listing" : "Listing",
        model.listingPriceCny,
        comparisonReference
      );
    }
    if (model.liveSellPriceCny !== null && !listingEqualsSell) {
      appendPriceLine(prices, "Live sell", model.liveSellPriceCny, comparisonReference);
    }
    if (model.liveBuyPriceCny !== null) {
      appendPriceLine(prices, "Live buy", model.liveBuyPriceCny, comparisonReference);
    }
    if (model.unitPriceCny !== null && model.unitPriceCny !== model.listingPriceCny) {
      appendPriceLine(prices, "Unit price", model.unitPriceCny, comparisonReference);
    }
    if (model.buffReferencePriceCny !== null) {
      appendPriceLine(prices, "BUFF reference", model.buffReferencePriceCny);
    }
    if (localReference) {
      appendPriceLine(prices, `CSBOARD reference (${localReference.source})`, localReference.cny);
    }
    if (model.steamPriceCny !== null) {
      appendPriceLine(prices, "Steam reference", model.steamPriceCny, comparisonReference);
    }
    if (prices.childElementCount > 0) panel.appendChild(prices);
    appendMetadata(panel, model);
    appendActions(panel, model);
    if (panel.childElementCount > 1) host.appendChild(panel);
  }
  function renderBatch(kind, models) {
    if (models.items.length === 0) return;
    const rows = rowsForKind(kind);
    if (rows.length === 0) return;
    for (const [model, row] of matchRows(models.items, rows)) renderPanel(row, model, "api");
  }
  function priceFromText(value) {
    if (!value) return null;
    const normalized = value.replace(/,/g, "");
    const match = normalized.match(/(?:CN¥|¥|元)?\s*(\d+(?:\.\d+)?)/);
    if (!match?.[1]) return null;
    const number = Number(match[1]);
    return Number.isFinite(number) && number > 0 ? number : null;
  }
  function parseBoundedDatasetJson(raw) {
    if (!raw || raw.length > STATIC_DATASET_LIMIT) return {};
    try {
      const parsed = JSON.parse(raw);
      return isRecord3(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  function findPageItemName() {
    for (const selector of ["h1", ".detail-header h1", ".name-cont h3"]) {
      const text = document.querySelector(selector)?.textContent?.trim();
      if (text && text.length <= 512) return text;
    }
    return null;
  }
  function findItemName(row) {
    const explicit = row.getAttribute("data-market-hash-name");
    if (explicit?.trim()) return explicit.trim().slice(0, 512);
    for (const selector of [".name-cont h3", "h3", "h5", "[title]"]) {
      const element = row.querySelector(selector);
      const text = (element?.getAttribute("title") || element?.textContent)?.trim();
      if (text && text.length <= 512) return text;
    }
    return null;
  }
  function idsFromRow(row) {
    let goodsId = row.dataset.goodsId ?? null;
    let orderId = row.dataset.orderid ?? row.dataset.orderId ?? row.dataset.sellOrderId ?? null;
    for (const url of hrefsIn(row)) {
      if (!goodsId) goodsId = url.pathname.match(/^\/goods\/(\d{1,32})(?:\/|$)/)?.[1] ?? url.searchParams.get("goods_id");
      if (!orderId) orderId = url.searchParams.get("sell_order_id") ?? url.searchParams.get("order_id");
    }
    return { goodsId, orderId };
  }
  function staticModelFromRow(row) {
    const assetInfo = parseBoundedDatasetJson(row.dataset.assetInfo);
    const goodsInfo = parseBoundedDatasetJson(row.dataset.goodsInfo);
    const itemInfo = parseBoundedDatasetJson(row.dataset.itemInfo);
    const assetDetails = isRecord3(assetInfo.info) ? assetInfo.info : {};
    const ids = idsFromRow(row);
    return createStaticBuffModel({
      goodsId: ids.goodsId ?? goodsInfo.goods_id,
      orderId: ids.orderId ?? itemInfo.sell_order_id,
      name: findItemName(row) ?? goodsInfo.market_hash_name ?? goodsInfo.name,
      price: row.dataset.price ?? itemInfo.price ?? priceFromText(row.querySelector("strong.f_Strong, p.hide-cny, [data-price]")?.textContent),
      createdAt: row.dataset.createdAt ?? itemInfo.created_at,
      allowBargain: itemInfo.allow_bargain,
      lowestBargainPrice: itemInfo.lowest_bargain_price,
      assetId: assetInfo.assetid,
      classId: assetInfo.classid,
      instanceId: assetInfo.instanceid,
      floatValue: assetInfo.paintwear,
      paintIndex: assetDetails.paintindex,
      paintSeed: assetDetails.paintseed
    });
  }
  function renderStaticPages() {
    const rows = uniqueElements([
      "tr.bookmark_order",
      "#j_list_card li.my_inventory",
      "#j_list_card li.my_selling"
    ]).filter((element) => element instanceof HTMLElement);
    for (const row of rows) renderPanel(row, staticModelFromRow(row), "static");
  }
  function renderPriceHistory() {
    if (!latestHistory) return;
    const anchor = document.querySelector("#price-history-days");
    if (!anchor) return;
    anchor.parentElement?.querySelector(".csboard-buff-price-history")?.remove();
    const panel = ownedElement("section", "csboard-buff-price-history");
    const title = ownedElement("strong", "csboard-buff-history-title");
    title.textContent = `CSBOARD price history${latestHistory.days ? ` \xB7 ${latestHistory.days}d` : ""}`;
    panel.appendChild(title);
    const latest = ownedElement("span", "csboard-buff-history-value");
    const isCny = latestHistory.currency.toUpperCase() === "CNY" || latestHistory.currencySymbol.includes("\xA5");
    latest.textContent = isCny ? `Latest ${formatCnyWithSelected(
      latestHistory.latest,
      localPriceState.currency,
      localPriceState.exchangeRates
    )} \xB7 range ${formatCurrencyAmount(latestHistory.minimum, "CNY")} \u2013 ${formatCurrencyAmount(latestHistory.maximum, "CNY")}` : `Latest ${latestHistory.currencySymbol}${latestHistory.latest.toFixed(2)} \xB7 range ${latestHistory.currencySymbol}${latestHistory.minimum.toFixed(2)} \u2013 ${latestHistory.currencySymbol}${latestHistory.maximum.toFixed(2)}`;
    panel.appendChild(latest);
    anchor.insertAdjacentElement("afterend", panel);
  }
  function forceNewestListings() {
    const params = new URLSearchParams(location.hash.replace(/^#/, ""));
    params.set("page", "1");
    params.set("sort_by", "created.desc");
    params.set("csboard_reload", String(Date.now()));
    location.hash = params.toString();
  }
  function renderPageToolbar() {
    document.querySelector(".csboard-buff-toolbar")?.remove();
    const host = document.querySelector(".criteria > .l_Left") ?? document.querySelector("#j_list_card")?.parentElement ?? document.querySelector(".detail-pic .icon-list");
    if (!host) return;
    const toolbar = ownedElement("div", "csboard-buff-toolbar");
    const label = ownedElement("span", "csboard-buff-toolbar-label");
    label.textContent = `CSBOARD \xB7 ${localPriceState.currency} \xB7 ${localPriceState.priceSource}`;
    toolbar.appendChild(label);
    const newest = ownedElement("button", "csboard-buff-action csboard-buff-newest");
    newest.type = "button";
    newest.textContent = "Newest listings";
    newest.title = "Reload page 1 sorted by Buff creation time";
    newest.addEventListener("click", forceNewestListings);
    toolbar.appendChild(newest);
    const pageName = findPageItemName();
    if (pageName) {
      const model = createStaticBuffModel({ name: pageName });
      const links = buildBuffActionLinks(model);
      if (links.csfloat) toolbar.appendChild(makeExternalLink("CSFloat", links.csfloat));
      if (links.steamMarket) toolbar.appendChild(makeExternalLink("Steam Market", links.steamMarket));
      if (links.findSimilar) toolbar.appendChild(makeExternalLink("Find similar", links.findSimilar));
    }
    host.appendChild(toolbar);
  }
  function renderAll() {
    if (!enabled) return;
    const ordered = [...batches.entries()].sort((a, b) => a[1].sequence - b[1].sequence);
    for (const [kind, batch] of ordered) renderBatch(kind, batch.models);
    renderStaticPages();
    renderPriceHistory();
    renderPageToolbar();
  }
  document.addEventListener(CSBOARD_BUFF_EVENT_NAME, onApiEvent);
  document.addEventListener(NAVIGATION_EVENT, onNavigation);
  document.addEventListener("DOMContentLoaded", () => {
    ensureObserver();
    scheduleRender();
  }, { once: true });
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    if (changes[SETTINGS_KEY] || changes[RATES_KEY] || changes[PRICES_KEY] || changes[CSBOARD_PRICES_KEY]) {
      void reloadLocalState();
    }
  });
  injectPageBridge();
  void reloadLocalState();
})();

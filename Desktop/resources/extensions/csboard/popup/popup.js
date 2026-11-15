(() => {
  // src/shared/config.ts
  var DOMAINS = {
    com: "https://csboard.com",
    trade: "https://csboard.trade"
  };
  var CACHE_TTL_MS = 24 * 60 * 60 * 1e3;
  var SITE_BASE = DOMAINS.com;

  // src/shared/locales/en.ts
  var en = {
    // Header
    "lang.label": "Language",
    "lang.auto": "Auto",
    "status.checking": "Checking\u2026",
    "status.connected": "Connected",
    "status.signedOut": "Signed out",
    "status.offline": "Offline",
    // Account strip
    "account.signIn": "Sign in",
    "account.open": "Open csboard",
    "account.premium": "Premium",
    "account.signedOut": "Not signed in",
    "account.offline": "csboard unreachable",
    // Sites + notifications
    "sites.eyebrow": "Show csboard on",
    "sites.steam": "Steam",
    "sites.csfloat": "CSFloat",
    "sites.buff": "Buff163",
    "notifications.sales": "Sale alerts",
    "gifts.title": "Accept gifts",
    "gifts.hint": "Your csboard purchases, while this browser is open.",
    // Steam login in this browser (popup banner + toolbar tooltip)
    "steamSession.title": "Log into Steam in this browser",
    "steamSession.body": "The extension sends and checks trades through this browser's Steam login.",
    "steamSession.action": "Log into Steam",
    "steamRefresh.title": "Keep Steam signed in",
    "steamRefresh.body": "Allow access to steampowered.com and the extension renews your Steam login by itself when it expires.",
    "steamRefresh.action": "Allow",
    // Incoming offer asking for an item sold on csboard (notification + Steam pages)
    "p2pScam.title": "Careful: this is not your CSBoard buyer",
    "p2pScam.body": "This item is already sold on CSBoard, and this offer is not from the buyer. CSBoard never sends you trades: you always send the offer. If you give the item here, you cannot deliver the CSBoard sale.",
    "p2pScam.label": "Not your CSBoard buyer",
    "p2pScam.confirmAgain": "Click again if you are sure",
    // Incoming offer asking for skins in a live buyout, not from its vendor (Steam pages)
    "buyoutScam.title": "Careful: this is not the CSBoard buyout bot",
    "buyoutScam.body": "This trade asks for items from your CSBoard sale, but it was sent by the wrong bot. This is what the stolen Steam API key scam looks like: decline the trade and revoke your key at steamcommunity.com/dev/apikey.",
    "buyoutScam.label": "Not the CSBoard buyout bot",
    // Prices
    "prices.title": "Prices",
    "prices.pull": "Sync",
    "prices.currency": "Currency",
    "prices.source": "Source",
    "prices.follow": "Follow csboard settings",
    "prices.refresh": "Refresh",
    "prices.refreshing": "Refreshing\u2026",
    "prices.cache": "{count} prices",
    "prices.cacheEmpty": "No prices cached",
    "prices.cacheUnknown": "Cache unavailable",
    "prices.updated": "updated {ago}",
    "prices.updatedNever": "never fetched",
    "sync.off": "Off \u2014 local values are kept",
    "sync.syncing": "Syncing\u2026",
    "sync.following": "Following csboard",
    "sync.followingAgo": "Following csboard \xB7 synced {ago}",
    "sync.warning": "Synced with a warning: {code}",
    "sync.error": "Sync failed \u2014 last values kept",
    "sync.signedOut": "Sign in to csboard to sync",
    "sync.unavailable": "Unavailable in this build",
    // CSFolder portfolio
    "portfolio.eyebrow": "CSFolder",
    "portfolio.title": "Portfolio sync",
    "portfolio.badge.checking": "Checking",
    "portfolio.badge.unavailable": "Unavailable",
    "portfolio.badge.unpaired": "Unpaired",
    "portfolio.badge.paired": "Paired",
    "portfolio.badge.enabled": "Enabled",
    "portfolio.badge.revoked": "Revoked",
    "portfolio.badge.mismatch": "Mismatch",
    "portfolio.badge.error": "Error",
    "portfolio.state.checking": "Checking pairing\u2026",
    "portfolio.state.unavailable": "Unavailable in this build. Nothing is uploaded.",
    "portfolio.state.unpaired": "Not paired. Installing never enables uploads.",
    "portfolio.state.pairedOff": "Paired. Uploads are off.",
    "portfolio.state.pairedOn": "Enabled sources sync automatically about once per hour.",
    "portfolio.state.paused": "Paused by the connector. Retry manually.",
    "portfolio.state.revoked": "Device revoked. Unpair, then pair again.",
    "portfolio.state.mismatch": "Active Steam account is not the paired one. Sync blocked.",
    "portfolio.state.error": "Connection error: {code}",
    "portfolio.pairLink": "Pair in your CSFolder portfolio",
    "portfolio.steamId": "Steam ID {id}",
    "portfolio.enable": "Upload portfolio",
    "portfolio.sources.legend": "Portfolio data sources",
    "portfolio.sources.inventory": "Inventory",
    "portfolio.sources.tradeHistory": "Trade history",
    "portfolio.src.off": "Off",
    "portfolio.src.ready": "Ready",
    "portfolio.src.queued": "Queued",
    "portfolio.src.running": "Syncing",
    "portfolio.src.synced": "Synced",
    "portfolio.src.error": "Error",
    "portfolio.src.on": "On",
    "portfolio.src.unavailable": "Not available",
    "portfolio.metric.lastOk": "Last ok",
    "portfolio.metric.lastTry": "Last try",
    "portfolio.metric.queued": "Queued",
    "portfolio.syncNow": "Sync now",
    "portfolio.syncing": "Syncing\u2026",
    "portfolio.unpair": "Unpair",
    "portfolio.unpairConfirm": "Unpair this browser from CSFolder? Queued data will not upload.",
    "portfolio.disclosure.summary": "What gets uploaded",
    "portfolio.disclosure.body": "Uploaded when you switch it on: inventory facts and up to 100 most recent Steam trades from the sources you pick, plus, for accepted offers from the last 30 days, a completed trade ID and an optional Buff163 or CSFloat hint. Never uploaded: active offers, raw Steam notes, Steam Market history, Steam credentials. Automatic sync runs about once per hour.",
    // Notices
    "notice.saveFailed": "Could not save. Previous value restored.",
    "notice.reloadTab": "Saved. Reload an open tab to apply.",
    "notice.notifyOn": "You will be notified when a sale needs you.",
    "notice.notifyOff": "Notifications off. The icon still shows the count.",
    "notice.giftsOn": "Your csboard purchases will be accepted while this browser is open.",
    "notice.giftsOff": "Gifts are no longer accepted automatically.",
    "notice.prefsSynced": "csboard price preferences synced.",
    "notice.pricesLoaded": "Loaded {count} price rows.",
    "notice.pricesFailed": "Refresh failed. Cached prices kept.",
    "notice.uploadsOn": "Portfolio uploads enabled.",
    "notice.uploadsOff": "Portfolio uploads paused.",
    "notice.unpaired": "Device unpaired. Uploads disabled.",
    "notice.unpairFailed": "Could not unpair. Nothing was deleted locally.",
    "notice.syncDone": "Portfolio sync finished.",
    "notice.syncPartial": "Some Steam sources were unavailable. The rest uploaded.",
    "notice.syncTruncated": "Trade history partially synced \u2014 newest records only.",
    "notice.syncOversized": "Finished, but oversized records were skipped.",
    "notice.syncWarning": "Finished with a source warning. Check the source status.",
    "notice.syncFailed": "Sync did not finish{cause}. Queued records will retry.",
    // Relative time
    "time.never": "Never",
    "time.now": "just now",
    "time.seconds": "{n}s ago",
    "time.minutes": "{n}m ago",
    "time.hours": "{n}h ago",
    "time.days": "{n}d ago",
    // Sanitized status codes the background reports
    "code.STEAM_SESSION_REQUIRED": "sign in to Steam, or open a signed-in Steam tab",
    "code.STEAM_ACCOUNT_MISMATCH": "active Steam account is not the paired one",
    "code.STEAM_RATE_LIMITED": "Steam rate limit reached, retry later",
    "code.STEAM_UNAVAILABLE": "Steam is temporarily unavailable",
    "code.STEAM_RESPONSE_INVALID": "Steam returned an unsupported response",
    "code.STEAM_READ_FAILED": "Steam read failed",
    "code.TRADE_HISTORY_TRUNCATED": "partial, newest records only",
    "code.OVERSIZED_RECORDS_DROPPED": "oversized records were skipped"
  };

  // src/shared/locales/ru.ts
  var ru = {
    // Шапка
    "lang.label": "\u042F\u0437\u044B\u043A",
    "lang.auto": "\u0410\u0432\u0442\u043E",
    "status.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C\u2026",
    "status.connected": "\u041D\u0430 \u0441\u0432\u044F\u0437\u0438",
    "status.signedOut": "\u041D\u0435 \u0432\u043E\u0448\u043B\u0438",
    "status.offline": "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438",
    // Аккаунт
    "account.signIn": "\u0412\u043E\u0439\u0442\u0438",
    "account.open": "\u041E\u0442\u043A\u0440\u044B\u0442\u044C csboard",
    "account.premium": "\u041F\u0440\u0435\u043C\u0438\u0443\u043C",
    "account.signedOut": "\u0412\u0445\u043E\u0434 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D",
    "account.offline": "csboard \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    // Сайты и уведомления
    "sites.eyebrow": "\u041F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C csboard \u043D\u0430",
    "sites.steam": "Steam",
    "sites.csfloat": "CSFloat",
    "sites.buff": "Buff163",
    "notifications.sales": "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u044F\u0442\u044C \u043E \u043F\u0440\u043E\u0434\u0430\u0436\u0430\u0445",
    "gifts.title": "\u041F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C \u043F\u043E\u0434\u0430\u0440\u043A\u0438",
    "gifts.hint": "\u0412\u0430\u0448\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0430 csboard, \u043F\u043E\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.",
    // Вход в Steam в этом браузере (баннер в попапе + подсказка на иконке)
    "steamSession.title": "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 Steam \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435",
    "steamSession.body": "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u043E\u0431\u043C\u0435\u043D\u044B \u0447\u0435\u0440\u0435\u0437 \u0432\u0445\u043E\u0434 \u0432 Steam \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435.",
    "steamSession.action": "\u0412\u043E\u0439\u0442\u0438 \u0432 Steam",
    "steamRefresh.title": "\u041D\u0435 \u0432\u044B\u0445\u043E\u0434\u0438\u0442\u044C \u0438\u0437 Steam",
    "steamRefresh.body": "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u0435 \u0434\u043E\u0441\u0442\u0443\u043F \u043A steampowered.com \u2014 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u0438\u0435 \u0441\u0430\u043C\u043E \u043F\u0440\u043E\u0434\u043B\u0438\u0442 \u0432\u0445\u043E\u0434 \u0432 Steam, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D \u0438\u0441\u0442\u0435\u0447\u0451\u0442.",
    "steamRefresh.action": "\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C",
    // Входящий трейд с предметом, проданным на csboard (уведомление + страницы Steam)
    "p2pScam.title": "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E: \u044D\u0442\u043E \u043D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C CSBoard",
    "p2pScam.body": "\u042D\u0442\u043E\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0443\u0436\u0435 \u043F\u0440\u043E\u0434\u0430\u043D \u043D\u0430 CSBoard, \u0430 \u0442\u0440\u0435\u0439\u0434 \u043F\u0440\u0438\u0441\u043B\u0430\u043B \u043D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C. CSBoard \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u043F\u0440\u0438\u0441\u044B\u043B\u0430\u0435\u0442 \u0432\u0430\u043C \u0442\u0440\u0435\u0439\u0434\u044B: \u043E\u0431\u043C\u0435\u043D \u0432\u0441\u0435\u0433\u0434\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0435 \u0432\u044B. \u0415\u0441\u043B\u0438 \u043E\u0442\u0434\u0430\u0434\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0437\u0434\u0435\u0441\u044C, \u0441\u0434\u0435\u043B\u043A\u0443 \u043D\u0430 CSBoard \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u0441\u044F.",
    "p2pScam.label": "\u041D\u0435 \u043F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C CSBoard",
    "p2pScam.confirmAgain": "\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437, \u0435\u0441\u043B\u0438 \u0443\u0432\u0435\u0440\u0435\u043D\u044B",
    // Входящий трейд с предметами из живой скупки, не от её бота (страницы Steam)
    "buyoutScam.title": "\u041E\u0441\u0442\u043E\u0440\u043E\u0436\u043D\u043E: \u044D\u0442\u043E \u043D\u0435 \u0431\u043E\u0442 \u0441\u043A\u0443\u043F\u043A\u0438 CSBoard",
    "buyoutScam.body": "\u042D\u0442\u043E\u0442 \u043E\u0431\u043C\u0435\u043D \u043F\u0440\u043E\u0441\u0438\u0442 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u044B \u0438\u0437 \u0432\u0430\u0448\u0435\u0439 \u043F\u0440\u043E\u0434\u0430\u0436\u0438 \u043D\u0430 CSBoard, \u043D\u043E \u043F\u0440\u0438\u0441\u043B\u0430\u043D \u043D\u0435 \u0442\u0435\u043C \u0431\u043E\u0442\u043E\u043C. \u0422\u0430\u043A \u0432\u044B\u0433\u043B\u044F\u0434\u0438\u0442 \u0441\u043A\u0430\u043C \u0441 \u0443\u043A\u0440\u0430\u0434\u0435\u043D\u043D\u044B\u043C API-\u043A\u043B\u044E\u0447\u043E\u043C Steam: \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u0442\u0435 \u043E\u0431\u043C\u0435\u043D \u0438 \u043E\u0442\u0437\u043E\u0432\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 \u043D\u0430 steamcommunity.com/dev/apikey.",
    "buyoutScam.label": "\u041D\u0435 \u0431\u043E\u0442 \u0441\u043A\u0443\u043F\u043A\u0438 CSBoard",
    // Цены
    "prices.title": "\u0426\u0435\u043D\u044B",
    "prices.pull": "\u0421\u0438\u043D\u0445\u0440.",
    "prices.currency": "\u0412\u0430\u043B\u044E\u0442\u0430",
    "prices.source": "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A",
    "prices.follow": "\u0411\u0440\u0430\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0437 csboard",
    "prices.refresh": "\u041E\u0431\u043D\u043E\u0432\u0438\u0442\u044C",
    "prices.refreshing": "\u041E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u043C\u2026",
    "prices.cache": "{count} \u0446\u0435\u043D",
    "prices.cacheEmpty": "\u0426\u0435\u043D\u044B \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u044B",
    "prices.cacheUnknown": "\u041A\u044D\u0448 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    "prices.updated": "\u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u043E {ago}",
    "prices.updatedNever": "\u043D\u0438 \u0440\u0430\u0437\u0443 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0430\u043B\u0438",
    "sync.off": "\u0412\u044B\u043A\u043B \u2014 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F",
    "sync.syncing": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u043C\u2026",
    "sync.following": "\u0421\u043B\u0435\u0434\u0443\u0435\u043C \u0437\u0430 csboard",
    "sync.followingAgo": "\u0421\u043B\u0435\u0434\u0443\u0435\u043C \u0437\u0430 csboard \xB7 {ago}",
    "sync.warning": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E \u0441 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435\u043C: {code}",
    "sync.error": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u0430 \u2014 \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0438 \u043F\u0440\u0435\u0436\u043D\u0438\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F",
    "sync.signedOut": "\u0412\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 csboard, \u0447\u0442\u043E\u0431\u044B \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
    "sync.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435",
    // Портфель CSFolder
    "portfolio.eyebrow": "CSFolder",
    "portfolio.title": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F",
    "portfolio.badge.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430",
    "portfolio.badge.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    "portfolio.badge.unpaired": "\u041D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
    "portfolio.badge.paired": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D",
    "portfolio.badge.enabled": "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
    "portfolio.badge.revoked": "\u041E\u0442\u043E\u0437\u0432\u0430\u043D",
    "portfolio.badge.mismatch": "\u041D\u0435 \u0442\u043E\u0442 \u0430\u043A\u043A\u0430\u0443\u043D\u0442",
    "portfolio.badge.error": "\u041E\u0448\u0438\u0431\u043A\u0430",
    "portfolio.state.checking": "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0443\u2026",
    "portfolio.state.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E \u0432 \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0435. \u041D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F.",
    "portfolio.state.unpaired": "\u041D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D. \u0423\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0441\u0430\u043C\u0430 \u043F\u043E \u0441\u0435\u0431\u0435 \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442.",
    "portfolio.state.pairedOff": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u043D. \u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
    "portfolio.state.pairedOn": "\u0412\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u044B\u0435 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0440\u0430\u0437 \u0432 \u0447\u0430\u0441.",
    "portfolio.state.paused": "\u041F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",
    "portfolio.state.revoked": "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043E\u0442\u043E\u0437\u0432\u0430\u043D\u043E. \u041E\u0442\u0432\u044F\u0436\u0438\u0442\u0435 \u0438 \u043F\u0440\u0438\u0432\u044F\u0436\u0438\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E.",
    "portfolio.state.mismatch": "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Steam \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C. \u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D\u0430.",
    "portfolio.state.error": "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F: {code}",
    "portfolio.pairLink": "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u0432 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u0435 CSFolder",
    "portfolio.steamId": "Steam ID {id}",
    "portfolio.enable": "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0442\u044C \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044C",
    "portfolio.sources.legend": "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F",
    "portfolio.sources.inventory": "\u0418\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044C",
    "portfolio.sources.tradeHistory": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0431\u043C\u0435\u043D\u043E\u0432",
    "portfolio.src.off": "\u0412\u044B\u043A\u043B",
    "portfolio.src.ready": "\u0413\u043E\u0442\u043E\u0432\u043E",
    "portfolio.src.queued": "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438",
    "portfolio.src.running": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F",
    "portfolio.src.synced": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u043E",
    "portfolio.src.error": "\u041E\u0448\u0438\u0431\u043A\u0430",
    "portfolio.src.on": "\u0412\u043A\u043B",
    "portfolio.src.unavailable": "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E",
    "portfolio.metric.lastOk": "\u0423\u0441\u043F\u0435\u0445",
    "portfolio.metric.lastTry": "\u041F\u043E\u043F\u044B\u0442\u043A\u0430",
    "portfolio.metric.queued": "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438",
    "portfolio.syncNow": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
    "portfolio.syncing": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u0443\u0435\u043C\u2026",
    "portfolio.unpair": "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C",
    "portfolio.unpairConfirm": "\u041E\u0442\u0432\u044F\u0437\u0430\u0442\u044C \u044D\u0442\u043E\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440 \u043E\u0442 CSFolder? \u0414\u0430\u043D\u043D\u044B\u0435 \u0438\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043D\u0435 \u0443\u0439\u0434\u0443\u0442.",
    "portfolio.disclosure.summary": "\u0427\u0442\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F",
    "portfolio.disclosure.body": "\u041A\u043E\u0433\u0434\u0430 \u0432\u044B \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0443, \u0443\u0445\u043E\u0434\u044F\u0442 \u0434\u0430\u043D\u043D\u044B\u0435 \u0438\u043D\u0432\u0435\u043D\u0442\u0430\u0440\u044F \u0438 \u0434\u043E 100 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0445 \u043E\u0431\u043C\u0435\u043D\u043E\u0432 Steam \u0438\u0437 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432, \u0430 \u0434\u043B\u044F \u043F\u0440\u0438\u043D\u044F\u0442\u044B\u0445 \u043E\u0431\u043C\u0435\u043D\u043E\u0432 \u0437\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 30 \u0434\u043D\u0435\u0439 \u2014 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043D\u043D\u043E\u0433\u043E \u043E\u0431\u043C\u0435\u043D\u0430 \u0438 \u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u043A\u0430 Buff163 \u0438\u043B\u0438 CSFloat. \u041D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0443\u0445\u043E\u0434\u044F\u0442: \u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0435\u043D\u0438\u044F, \u0441\u044B\u0440\u044B\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 Steam, \u0438\u0441\u0442\u043E\u0440\u0438\u044F Steam Market, \u0443\u0447\u0451\u0442\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 Steam. \u0410\u0432\u0442\u043E\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u2014 \u043F\u0440\u0438\u043C\u0435\u0440\u043D\u043E \u0440\u0430\u0437 \u0432 \u0447\u0430\u0441.",
    // Сообщения
    "notice.saveFailed": "\u041D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0438. \u0412\u0435\u0440\u043D\u0443\u043B\u0438 \u043F\u0440\u0435\u0436\u043D\u0435\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u0435.",
    "notice.reloadTab": "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E. \u041F\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443.",
    "notice.notifyOn": "\u0421\u043E\u043E\u0431\u0449\u0438\u043C, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u043E\u0434\u0430\u0436\u0430 \u043F\u043E\u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0432\u0430\u0441.",
    "notice.notifyOff": "\u0423\u0432\u0435\u0434\u043E\u043C\u043B\u0435\u043D\u0438\u044F \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B. \u0421\u0447\u0451\u0442\u0447\u0438\u043A \u043D\u0430 \u0438\u043A\u043E\u043D\u043A\u0435 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F.",
    "notice.giftsOn": "\u0412\u0430\u0448\u0438 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u043D\u0430 csboard \u0431\u0443\u0434\u0443\u0442 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0442\u044C\u0441\u044F, \u043F\u043E\u043A\u0430 \u043E\u0442\u043A\u0440\u044B\u0442 \u0431\u0440\u0430\u0443\u0437\u0435\u0440.",
    "notice.giftsOff": "\u041F\u043E\u0434\u0430\u0440\u043A\u0438 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u044E\u0442\u0441\u044F \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438.",
    "notice.prefsSynced": "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0446\u0435\u043D \u0438\u0437 csboard \u043F\u0440\u0438\u043C\u0435\u043D\u0435\u043D\u044B.",
    "notice.pricesLoaded": "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E {count} \u0441\u0442\u0440\u043E\u043A \u0446\u0435\u043D.",
    "notice.pricesFailed": "\u041E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u0440\u043E\u0448\u043B\u043E. \u041A\u044D\u0448 \u0446\u0435\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D.",
    "notice.uploadsOn": "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
    "notice.uploadsOff": "\u041E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u043F\u0440\u0438\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430.",
    "notice.unpaired": "\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043E\u0442\u0432\u044F\u0437\u0430\u043D\u043E, \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u0430.",
    "notice.unpairFailed": "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u0432\u044F\u0437\u0430\u0442\u044C. \u041B\u043E\u043A\u0430\u043B\u044C\u043D\u043E \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u043E.",
    "notice.syncDone": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043F\u043E\u0440\u0442\u0444\u0435\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430.",
    "notice.syncPartial": "\u0427\u0430\u0441\u0442\u044C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 Steam \u0431\u044B\u043B\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u0443\u0448\u043B\u043E.",
    "notice.syncTruncated": "\u0418\u0441\u0442\u043E\u0440\u0438\u044F \u043E\u0431\u043C\u0435\u043D\u043E\u0432 \u0441\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0438\u0440\u043E\u0432\u0430\u043D\u0430 \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u0435\u0436\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438.",
    "notice.syncOversized": "\u0413\u043E\u0442\u043E\u0432\u043E, \u043D\u043E \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B.",
    "notice.syncWarning": "\u0413\u043E\u0442\u043E\u0432\u043E \u0441 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u0435\u043C \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0441\u0442\u0430\u0442\u0443\u0441 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0430.",
    "notice.syncFailed": "\u0421\u0438\u043D\u0445\u0440\u043E\u043D\u0438\u0437\u0430\u0446\u0438\u044F \u043D\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u0430\u0441\u044C{cause}. \u0417\u0430\u043F\u0438\u0441\u0438 \u0438\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0442\u0441\u044F.",
    // Относительное время
    "time.never": "\u041D\u0438\u043A\u043E\u0433\u0434\u0430",
    "time.now": "\u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0442\u043E",
    "time.seconds": "{n} \u0441 \u043D\u0430\u0437\u0430\u0434",
    "time.minutes": "{n} \u043C\u0438\u043D \u043D\u0430\u0437\u0430\u0434",
    "time.hours": "{n} \u0447 \u043D\u0430\u0437\u0430\u0434",
    "time.days": "{n} \u0434\u043D \u043D\u0430\u0437\u0430\u0434",
    // Коды состояния из фонового процесса
    "code.STEAM_SESSION_REQUIRED": "\u0432\u043E\u0439\u0434\u0438\u0442\u0435 \u0432 Steam \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0443 Steam \u0441 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0441\u0435\u0441\u0441\u0438\u0435\u0439",
    "code.STEAM_ACCOUNT_MISMATCH": "\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0430\u043A\u043A\u0430\u0443\u043D\u0442 Steam \u043D\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u043C",
    "code.STEAM_RATE_LIMITED": "Steam \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u043B \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u0432, \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u0437\u0436\u0435",
    "code.STEAM_UNAVAILABLE": "Steam \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
    "code.STEAM_RESPONSE_INVALID": "Steam \u0432\u0435\u0440\u043D\u0443\u043B \u043D\u0435\u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u043C\u044B\u0439 \u043E\u0442\u0432\u0435\u0442",
    "code.STEAM_READ_FAILED": "\u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u0442\u044C \u0434\u0430\u043D\u043D\u044B\u0435 Steam",
    "code.TRADE_HISTORY_TRUNCATED": "\u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E, \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0432\u0435\u0436\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438",
    "code.OVERSIZED_RECORDS_DROPPED": "\u0441\u043B\u0438\u0448\u043A\u043E\u043C \u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u0440\u043E\u043F\u0443\u0449\u0435\u043D\u044B"
  };

  // src/shared/i18n.ts
  var SUPPORTED_LOCALES = ["en", "ru"];
  var LOCALE_STORAGE_KEY = "csboard_ui_language";
  var DICTIONARIES = {
    en,
    ru
  };
  var FALLBACK_LOCALE = "en";
  var activeLocale = FALLBACK_LOCALE;
  function isLocale(value) {
    return typeof value === "string" && SUPPORTED_LOCALES.includes(value);
  }
  function localeFromTag(tag) {
    if (typeof tag !== "string" || tag.length === 0) return null;
    const primary = tag.toLowerCase().replace("_", "-").split("-")[0] ?? "";
    return isLocale(primary) ? primary : null;
  }
  function browserLanguageTags() {
    const tags = [];
    try {
      const uiLanguage = globalThis.chrome?.i18n?.getUILanguage?.();
      if (uiLanguage) tags.push(uiLanguage);
    } catch {
    }
    if (typeof navigator !== "undefined") {
      if (Array.isArray(navigator.languages)) tags.push(...navigator.languages);
      if (navigator.language) tags.push(navigator.language);
    }
    return tags;
  }
  function detectLocale() {
    for (const tag of browserLanguageTags()) {
      const locale = localeFromTag(tag);
      if (locale) return locale;
    }
    return FALLBACK_LOCALE;
  }
  function normalizeLocalePreference(value) {
    return isLocale(value) ? value : "auto";
  }
  function resolveLocale(preference) {
    return preference === "auto" ? detectLocale() : preference;
  }
  async function loadLocalePreference() {
    try {
      const stored = await chrome.storage.local.get(LOCALE_STORAGE_KEY);
      return normalizeLocalePreference(stored[LOCALE_STORAGE_KEY]);
    } catch {
      return "auto";
    }
  }
  async function saveLocalePreference(preference) {
    try {
      await chrome.storage.local.set({ [LOCALE_STORAGE_KEY]: preference });
    } catch {
    }
  }
  function activateLocale(locale) {
    activeLocale = locale;
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }
  async function initI18n() {
    const locale = resolveLocale(await loadLocalePreference());
    activateLocale(locale);
    return locale;
  }
  function interpolate(template, vars) {
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) => {
      const value = vars[name];
      return value === void 0 ? match : String(value);
    });
  }
  function t(key, vars) {
    return tFor(activeLocale, key, vars);
  }
  function tFor(locale, key, vars) {
    const dictionary = DICTIONARIES[locale] ?? DICTIONARIES[FALLBACK_LOCALE];
    const template = dictionary[key] ?? DICTIONARIES[FALLBACK_LOCALE][key] ?? key;
    return interpolate(template, vars);
  }
  function isMessageKey(key) {
    return Object.prototype.hasOwnProperty.call(en, key);
  }
  function applyTranslations(root = document) {
    for (const node of root.querySelectorAll("[data-i18n]")) {
      const key = node.dataset["i18n"];
      if (key && isMessageKey(key)) node.textContent = t(key);
    }
    for (const node of root.querySelectorAll("[data-i18n-label]")) {
      const key = node.dataset["i18nLabel"];
      if (key && isMessageKey(key)) node.setAttribute("aria-label", t(key));
    }
    for (const node of root.querySelectorAll("[data-i18n-title]")) {
      const key = node.dataset["i18nTitle"];
      if (key && isMessageKey(key)) node.title = t(key);
    }
  }

  // src/shared/types.ts
  function normalizeAvatarUrl(value) {
    if (typeof value !== "string") return null;
    const candidate = value.trim();
    if (!candidate || candidate.length > 2048 || /[\u0000-\u001f\u007f]/.test(candidate)) {
      return null;
    }
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== "https:" || !parsed.hostname || parsed.username || parsed.password) {
        return null;
      }
      return parsed.href;
    } catch {
      return null;
    }
  }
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
  var DEFAULT_TIMEOUT_MS = 1e4;
  async function sendTypedMessage(message, timeoutMs = DEFAULT_TIMEOUT_MS) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        logger.warn("Message timed out", { type: message.type, timeoutMs });
        resolve(Fail(
          `Message ${message.type} timed out after ${timeoutMs}ms`,
          "NETWORK_ERROR",
          true
        ));
      }, timeoutMs);
      try {
        chrome.runtime.sendMessage(message, (response) => {
          clearTimeout(timer);
          if (chrome.runtime.lastError) {
            logger.error("Chrome runtime error", {
              type: message.type,
              error: chrome.runtime.lastError.message
            });
            resolve(Fail(
              chrome.runtime.lastError.message ?? "Unknown chrome runtime error",
              "NETWORK_ERROR",
              true
            ));
            return;
          }
          if (response && typeof response === "object" && "error" in response && !("ok" in response)) {
            resolve(Fail(
              String(response.error),
              "API_ERROR",
              false
            ));
            return;
          }
          resolve(Ok(response));
        });
      } catch (err) {
        clearTimeout(timer);
        const message_ = err instanceof Error ? err.message : String(err);
        logger.error("Failed to send message", { type: message.type, error: message_ });
        resolve(Fail(message_, "NETWORK_ERROR", true));
      }
    });
  }

  // src/shared/steam-session-state.ts
  var STEAM_SESSION_STATE_KEY = "csboard_steam_session";
  var STEAM_LOGIN_REFRESH_ORIGINS = ["*://*.steampowered.com/*"];
  var UNKNOWN_STEAM_SESSION = { state: "unknown", checkedAt: null };
  function normalizeSteamSessionSnapshot(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return UNKNOWN_STEAM_SESSION;
    }
    const record = value;
    const state = record["state"];
    const checkedAt = record["checkedAt"];
    if (state !== "ok" && state !== "missing" || typeof checkedAt !== "number" || !Number.isFinite(checkedAt) || checkedAt <= 0) {
      return UNKNOWN_STEAM_SESSION;
    }
    return { state, checkedAt };
  }
  async function readSteamSessionState() {
    try {
      const stored = await chrome.storage.local.get(STEAM_SESSION_STATE_KEY);
      return normalizeSteamSessionSnapshot(stored?.[STEAM_SESSION_STATE_KEY]);
    } catch {
      return UNKNOWN_STEAM_SESSION;
    }
  }

  // src/popup/contracts.ts
  var POPUP_SETTINGS_SCHEMA_VERSION = 2;
  var POPUP_PORTFOLIO_PROTOCOL_VERSION = 1;
  var SUPPORTED_CURRENCIES = [
    "USD",
    "EUR",
    "GBP",
    "CNY",
    "RUB",
    "UAH",
    "BRL",
    "TRY",
    "PLN",
    "KZT",
    "CAD",
    "AUD",
    "JPY",
    "KRW",
    "INR"
  ];
  var SUPPORTED_PRICE_SOURCES = [
    "buff163",
    "buff163_buy",
    "steam",
    "skinport",
    "dmarket",
    "csfloat",
    "youpin",
    "lisskins"
  ];
  var DEFAULT_POPUP_SETTINGS = {
    schemaVersion: POPUP_SETTINGS_SCHEMA_VERSION,
    currency: "USD",
    priceSource: "buff163",
    // Existing installs currently follow /auth/me. Migration must preserve that
    // behaviour unless the user explicitly turns it off.
    enhancementsEnabled: true,
    salesNotifications: true,
    autoAcceptGifts: false,
    followCsboardSettings: true,
    showOnSteam: true,
    showCsboardPricesOnCsfloat: true,
    showBetterBuffOnBuff: false,
    // Portfolio upload is a separate, explicit opt-in and is never enabled by
    // installing/upgrading the extension or by pairing a device.
    portfolioSyncEnabled: false,
    portfolioSources: {
      inventory: false,
      tradeOffers: false,
      tradeHistory: false,
      marketHistory: false
    }
  };
  var DEFAULT_PORTFOLIO_STATUS = {
    connectionState: "unpaired",
    steamId: null,
    paused: false,
    sources: {
      inventory: { enabled: false, state: "disabled" },
      tradeOffers: { enabled: false, state: "disabled" },
      tradeHistory: { enabled: false, state: "disabled" },
      marketHistory: { enabled: false, state: "disabled" }
    },
    lastAttemptedAt: null,
    lastSuccessfulAt: null,
    queuedRecords: 0,
    retryAt: null
  };
  function isSupportedCurrency(value) {
    return typeof value === "string" && SUPPORTED_CURRENCIES.includes(value);
  }
  function isSupportedPriceSource(value) {
    return typeof value === "string" && SUPPORTED_PRICE_SOURCES.includes(value);
  }

  // src/popup/popup.ts
  var SOURCE_ELEMENT_IDS = {
    inventory: "source-inventory",
    tradeHistory: "source-trade-history"
  };
  var PRICE_SYNC_STATES = /* @__PURE__ */ new Set([
    "idle",
    "syncing",
    "success",
    "warning",
    "error",
    "signed_out"
  ]);
  var PORTFOLIO_RUN_STATES = /* @__PURE__ */ new Set([
    "idle",
    "queued",
    "running",
    "success",
    "error",
    "disabled"
  ]);
  var authState = { kind: "checking" };
  var localePreference = "auto";
  var settings = DEFAULT_POPUP_SETTINGS;
  var preferenceSync = {
    state: "idle",
    lastSyncedAt: null
  };
  var portfolioStatus = DEFAULT_PORTFOLIO_STATUS;
  var steamSession = UNKNOWN_STEAM_SESSION;
  var settingsContractAvailable = false;
  var portfolioContractAvailable = false;
  var settingsBusy = false;
  var portfolioBusy = false;
  var noticeTimer = null;
  function element(selector) {
    const found = document.querySelector(selector);
    if (!found) throw new Error(`Popup element not found: ${selector}`);
    return found;
  }
  function setText(selector, value) {
    element(selector).textContent = value;
  }
  function setHidden(selector, hidden) {
    element(selector).classList.toggle("hidden", hidden);
  }
  function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }
  function finiteTimestamp(value) {
    return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
  }
  function boundedString(value, maxLength = 96) {
    return typeof value === "string" && value.length > 0 ? value.slice(0, maxLength) : void 0;
  }
  async function sendPopupMessage(message, timeoutMs = 1e4) {
    return new Promise((resolve, reject) => {
      const timer = window.setTimeout(() => {
        reject(new Error(`${message.type} timed out`));
      }, timeoutMs);
      try {
        chrome.runtime.sendMessage(message, (response) => {
          window.clearTimeout(timer);
          if (chrome.runtime.lastError) {
            reject(new Error(chrome.runtime.lastError.message ?? "Extension runtime unavailable"));
            return;
          }
          if (isRecord(response) && "error" in response) {
            const rawError = response.error;
            const messageText = typeof rawError === "string" ? rawError : isRecord(rawError) && typeof rawError.message === "string" ? rawError.message : "Background request failed";
            reject(new Error(messageText));
            return;
          }
          resolve(response);
        });
      } catch (error) {
        window.clearTimeout(timer);
        reject(error instanceof Error ? error : new Error(String(error)));
      }
    });
  }
  function normalizeSettings(value, fallback) {
    if (!isRecord(value)) return fallback;
    const rawSources = isRecord(value.portfolioSources) ? value.portfolioSources : {};
    return {
      schemaVersion: POPUP_SETTINGS_SCHEMA_VERSION,
      currency: isSupportedCurrency(value.currency) ? value.currency : fallback.currency,
      priceSource: isSupportedPriceSource(value.priceSource) ? value.priceSource : fallback.priceSource,
      enhancementsEnabled: typeof value.enhancementsEnabled === "boolean" ? value.enhancementsEnabled : fallback.enhancementsEnabled,
      salesNotifications: typeof value.salesNotifications === "boolean" ? value.salesNotifications : fallback.salesNotifications,
      autoAcceptGifts: typeof value.autoAcceptGifts === "boolean" ? value.autoAcceptGifts : fallback.autoAcceptGifts,
      followCsboardSettings: typeof value.followCsboardSettings === "boolean" ? value.followCsboardSettings : fallback.followCsboardSettings,
      showOnSteam: typeof value.showOnSteam === "boolean" ? value.showOnSteam : fallback.showOnSteam,
      showCsboardPricesOnCsfloat: typeof value.showCsboardPricesOnCsfloat === "boolean" ? value.showCsboardPricesOnCsfloat : fallback.showCsboardPricesOnCsfloat,
      showBetterBuffOnBuff: typeof value.showBetterBuffOnBuff === "boolean" ? value.showBetterBuffOnBuff : fallback.showBetterBuffOnBuff,
      portfolioSyncEnabled: typeof value.portfolioSyncEnabled === "boolean" ? value.portfolioSyncEnabled : fallback.portfolioSyncEnabled,
      portfolioSources: {
        inventory: typeof rawSources.inventory === "boolean" ? rawSources.inventory : fallback.portfolioSources.inventory,
        tradeOffers: typeof rawSources.tradeOffers === "boolean" ? rawSources.tradeOffers : fallback.portfolioSources.tradeOffers,
        tradeHistory: typeof rawSources.tradeHistory === "boolean" ? rawSources.tradeHistory : fallback.portfolioSources.tradeHistory,
        marketHistory: typeof rawSources.marketHistory === "boolean" ? rawSources.marketHistory : fallback.portfolioSources.marketHistory
      }
    };
  }
  function normalizePreferenceSync(value, fallback) {
    if (!isRecord(value)) return fallback;
    const syncState = typeof value.state === "string" && PRICE_SYNC_STATES.has(value.state) ? value.state : fallback.state;
    const warningCode = boundedString(value.warningCode);
    return {
      state: syncState,
      lastSyncedAt: finiteTimestamp(value.lastSyncedAt),
      ...warningCode ? { warningCode } : {}
    };
  }
  function normalizeSourceStatus(value, fallback) {
    if (!isRecord(value)) return fallback;
    const runState = typeof value.state === "string" && PORTFOLIO_RUN_STATES.has(value.state) ? value.state : fallback.state;
    const records = typeof value.records === "number" && Number.isInteger(value.records) && value.records >= 0 ? value.records : void 0;
    const errorCode = boundedString(value.errorCode);
    const warningCode = boundedString(value.warningCode);
    return {
      enabled: typeof value.enabled === "boolean" ? value.enabled : fallback.enabled,
      state: runState,
      ...records !== void 0 ? { records } : {},
      ...errorCode ? { errorCode } : {},
      ...warningCode ? { warningCode } : {}
    };
  }
  function normalizePortfolioStatus(value, fallback) {
    if (!isRecord(value)) return fallback;
    const rawSources = isRecord(value.sources) ? value.sources : {};
    const connectionStates = /* @__PURE__ */ new Set(["unpaired", "paired", "revoked", "mismatch", "error"]);
    const connectionState = typeof value.connectionState === "string" && connectionStates.has(value.connectionState) ? value.connectionState : fallback.connectionState;
    const errorCode = boundedString(value.errorCode);
    return {
      connectionState,
      steamId: typeof value.steamId === "string" && /^\d{17}$/.test(value.steamId) ? value.steamId : null,
      paused: typeof value.paused === "boolean" ? value.paused : fallback.paused,
      sources: {
        inventory: normalizeSourceStatus(rawSources.inventory, fallback.sources.inventory),
        tradeOffers: normalizeSourceStatus(rawSources.tradeOffers, fallback.sources.tradeOffers),
        tradeHistory: normalizeSourceStatus(rawSources.tradeHistory, fallback.sources.tradeHistory),
        marketHistory: normalizeSourceStatus(rawSources.marketHistory, fallback.sources.marketHistory)
      },
      lastAttemptedAt: finiteTimestamp(value.lastAttemptedAt),
      lastSuccessfulAt: finiteTimestamp(value.lastSuccessfulAt),
      queuedRecords: typeof value.queuedRecords === "number" && Number.isInteger(value.queuedRecords) && value.queuedRecords >= 0 ? value.queuedRecords : 0,
      retryAt: finiteTimestamp(value.retryAt),
      ...errorCode ? { errorCode } : {}
    };
  }
  function clearNotice() {
    if (noticeTimer !== null) {
      window.clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    const notice = element("#popup-notice");
    notice.classList.add("hidden");
    notice.classList.remove("success", "warning", "error");
    notice.textContent = "";
    notice.setAttribute("role", "status");
  }
  function showNotice(message, kind = "info") {
    clearNotice();
    const notice = element("#popup-notice");
    notice.textContent = message;
    notice.classList.remove("hidden");
    if (kind !== "info") notice.classList.add(kind);
    notice.setAttribute("role", kind === "error" ? "alert" : "status");
    if (kind !== "error") {
      noticeTimer = window.setTimeout(clearNotice, 4e3);
    }
  }
  function humanizeCode(code) {
    const safeCode = code.replace(/[^A-Za-z0-9_-]/g, "").toUpperCase();
    const key = `code.${safeCode}`;
    if (isMessageKey(key)) return t(key);
    return safeCode.replace(/[_-]+/g, " ").toLowerCase();
  }
  function timeAgo(timestamp) {
    if (!timestamp) return t("time.never");
    const seconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1e3));
    if (seconds < 15) return t("time.now");
    if (seconds < 60) return t("time.seconds", { n: seconds });
    if (seconds < 3600) return t("time.minutes", { n: Math.floor(seconds / 60) });
    if (seconds < 86400) return t("time.hours", { n: Math.floor(seconds / 3600) });
    return t("time.days", { n: Math.floor(seconds / 86400) });
  }
  function setConnection(state, label) {
    const dot = element("#status-dot");
    dot.classList.remove("online", "signed-out", "offline");
    dot.classList.add(state);
    setText("#connection-label", label);
  }
  function avatarInitials(name) {
    const parts = name.trim().split(/\s+/u).filter(Boolean);
    const characters = parts.length > 1 ? [Array.from(parts[0] ?? "")[0], Array.from(parts[parts.length - 1] ?? "")[0]] : Array.from(parts[0] ?? "").slice(0, 2);
    const initials = characters.filter((value) => Boolean(value)).join("").toUpperCase();
    return Array.from(initials).slice(0, 2).join("") || "?";
  }
  function renderUserAvatar(user) {
    const avatar = element("#user-avatar");
    const fallback = element("#user-avatar-fallback");
    const safeUrl = normalizeAvatarUrl(user.avatar);
    fallback.textContent = avatarInitials(user.name);
    setHidden("#user-avatar-fallback", false);
    setHidden("#user-avatar", true);
    avatar.alt = "";
    avatar.onload = null;
    avatar.onerror = null;
    avatar.removeAttribute("src");
    if (!safeUrl) return;
    avatar.onload = () => {
      if (avatar.getAttribute("src") !== safeUrl) return;
      avatar.alt = `${user.name} avatar`;
      setHidden("#user-avatar", false);
      setHidden("#user-avatar-fallback", true);
    };
    avatar.onerror = () => {
      if (avatar.getAttribute("src") !== safeUrl) return;
      avatar.onload = null;
      avatar.onerror = null;
      avatar.removeAttribute("src");
      avatar.alt = "";
      setHidden("#user-avatar", true);
      setHidden("#user-avatar-fallback", false);
    };
    avatar.src = safeUrl;
  }
  function renderAuthenticatedUser(user) {
    authState = { kind: "signed-in", user };
    renderAuth();
  }
  function renderAuth() {
    const loginButton = element("#login-btn");
    const avatarFallback = element("#user-avatar-fallback");
    if (authState.kind === "signed-in") {
      renderUserAvatar(authState.user);
      setText("#user-name", authState.user.name);
      setHidden("#user-badge", !authState.user.isPremium);
      loginButton.textContent = t("account.open");
      setConnection("online", t("status.connected"));
      return;
    }
    setHidden("#user-avatar", true);
    setHidden("#user-avatar-fallback", false);
    avatarFallback.textContent = "?";
    setHidden("#user-badge", true);
    loginButton.textContent = authState.kind === "signed-out" ? t("account.signIn") : t("account.open");
    if (authState.kind === "offline") {
      setText("#user-name", t("account.offline"));
      setConnection("offline", t("status.offline"));
      return;
    }
    setText("#user-name", t("account.signedOut"));
    setConnection("signed-out", t("status.signedOut"));
  }
  async function checkAuth() {
    const result = await sendTypedMessage({ type: "GET_AUTH_STATUS" });
    if (!result.ok) {
      authState = { kind: "offline" };
      renderAuth();
      return;
    }
    if (result.value.isLoggedIn) {
      renderAuthenticatedUser(result.value.user);
      return;
    }
    authState = { kind: "signed-out" };
    renderAuth();
  }
  function renderSteamSession() {
    setHidden("#steam-session-alert", steamSession.state !== "missing");
  }
  async function loadSteamSession() {
    steamSession = await readSteamSessionState();
    renderSteamSession();
    if (steamSession.state !== "missing") return;
    const result = await sendTypedMessage({ type: "CHECK_STEAM_SESSION", version: 1 }, 15e3);
    if (result.ok) {
      steamSession = normalizeSteamSessionSnapshot(result.value);
      renderSteamSession();
    }
  }
  function watchSteamSession() {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "local" || !(STEAM_SESSION_STATE_KEY in changes)) return;
      steamSession = normalizeSteamSessionSnapshot(changes[STEAM_SESSION_STATE_KEY]?.newValue);
      renderSteamSession();
    });
  }
  async function loadSteamRefreshAccess() {
    const granted = await chrome.permissions.contains({ origins: STEAM_LOGIN_REFRESH_ORIGINS }).catch(() => false);
    setHidden("#steam-refresh-card", granted);
  }
  async function requestSteamRefreshAccess() {
    const granted = await chrome.permissions.request({ origins: STEAM_LOGIN_REFRESH_ORIGINS }).catch(() => false);
    setHidden("#steam-refresh-card", granted);
  }
  function preferenceSyncDescription() {
    if (!settingsContractAvailable) return t("sync.unavailable");
    if (!settings.followCsboardSettings) return t("sync.off");
    switch (preferenceSync.state) {
      case "syncing":
        return t("sync.syncing");
      case "warning":
        return t("sync.warning", {
          code: preferenceSync.warningCode ? humanizeCode(preferenceSync.warningCode) : "\u2014"
        });
      case "error":
        return t("sync.error");
      case "signed_out":
        return t("sync.signedOut");
      case "success":
      case "idle":
        return preferenceSync.lastSyncedAt ? t("sync.followingAgo", { ago: timeAgo(preferenceSync.lastSyncedAt) }) : t("sync.following");
    }
  }
  var SITE_TOGGLES = [
    { selector: "#steam-overlay-toggle", key: "showOnSteam" },
    { selector: "#csfloat-overlay-toggle", key: "showCsboardPricesOnCsfloat" },
    { selector: "#betterbuff-toggle", key: "showBetterBuffOnBuff" }
  ];
  function renderSettings() {
    const currency = element("#currency-select");
    const priceSource = element("#price-source-select");
    const salesNotifications = element("#sales-notifications-toggle");
    const giftAccept = element("#gift-accept-toggle");
    const follow = element("#sync-preferences-toggle");
    const syncButton = element("#sync-preferences-btn");
    const unavailableOrBusy = !settingsContractAvailable || settingsBusy;
    currency.value = settings.currency;
    priceSource.value = settings.priceSource;
    salesNotifications.checked = settings.salesNotifications;
    giftAccept.checked = settings.autoAcceptGifts;
    follow.checked = settings.followCsboardSettings;
    for (const { selector, key } of SITE_TOGGLES) {
      const toggle = element(selector);
      toggle.checked = settings[key];
      toggle.disabled = unavailableOrBusy;
    }
    currency.disabled = unavailableOrBusy || settings.followCsboardSettings;
    priceSource.disabled = unavailableOrBusy || settings.followCsboardSettings;
    salesNotifications.disabled = unavailableOrBusy;
    giftAccept.disabled = unavailableOrBusy;
    follow.disabled = unavailableOrBusy;
    syncButton.disabled = unavailableOrBusy || !settings.followCsboardSettings;
    setText("#preference-sync-status", preferenceSyncDescription());
  }
  async function loadSettings() {
    try {
      const response = await sendPopupMessage({
        type: "GET_EXTENSION_SETTINGS",
        version: POPUP_SETTINGS_SCHEMA_VERSION
      });
      if (!isRecord(response) || !isRecord(response.settings) || !isRecord(response.sync)) {
        throw new Error("Invalid settings response");
      }
      settings = normalizeSettings(response.settings, settings);
      preferenceSync = normalizePreferenceSync(response.sync, preferenceSync);
      settingsContractAvailable = true;
    } catch {
      const legacy = await sendTypedMessage({ type: "GET_PRICE_ENGINE_STATUS" });
      if (legacy.ok) {
        settings = normalizeSettings({
          ...settings,
          currency: legacy.value.currency,
          priceSource: legacy.value.priceSource
        }, settings);
      }
      settingsContractAvailable = false;
    }
    renderSettings();
  }
  async function updateSettings(patch, options = {}) {
    const previous = settings;
    const optimistic = normalizeSettings({ ...settings, ...patch }, settings);
    settings = optimistic;
    settingsBusy = true;
    clearNotice();
    renderSettings();
    renderPortfolio();
    try {
      const response = await sendPopupMessage({
        type: "UPDATE_EXTENSION_SETTINGS",
        version: POPUP_SETTINGS_SCHEMA_VERSION,
        data: {
          patch,
          ...options.syncFromCsboardNow ? { syncFromCsboardNow: true } : {}
        }
      });
      if (!isRecord(response) || response.success !== true || !isRecord(response.settings)) {
        throw new Error("Invalid settings update response");
      }
      settings = normalizeSettings(response.settings, optimistic);
      if (response.sync !== void 0) {
        preferenceSync = normalizePreferenceSync(response.sync, preferenceSync);
      }
      if (options.successMessage) showNotice(options.successMessage, "success");
      return true;
    } catch {
      settings = previous;
      showNotice(t("notice.saveFailed"), "error");
      return false;
    } finally {
      settingsBusy = false;
      renderSettings();
      renderPortfolio();
    }
  }
  async function syncPreferencesNow() {
    const previousSync = preferenceSync;
    preferenceSync = { ...preferenceSync, state: "syncing" };
    renderSettings();
    const saved = await updateSettings({}, {
      syncFromCsboardNow: true,
      successMessage: t("notice.prefsSynced")
    });
    if (!saved) preferenceSync = { ...previousSync, state: "error" };
    renderSettings();
  }
  function sourceStatusText(source) {
    if (source === "marketHistory") return t("portfolio.src.unavailable");
    if (!settings.portfolioSources[source]) return t("portfolio.src.off");
    const status = portfolioStatus.sources[source];
    const count = status.records !== void 0 ? ` \xB7 ${status.records.toLocaleString()}` : "";
    switch (status.state) {
      case "queued":
        return `${t("portfolio.src.queued")}${count}`;
      case "running":
        return `${t("portfolio.src.running")}${count}`;
      case "success":
        return `${t("portfolio.src.synced")}${count}${status.warningCode ? ` \xB7 ${humanizeCode(status.warningCode)}` : ""}`;
      case "error":
        return `${t("portfolio.src.error")}${status.errorCode ? ` \xB7 ${humanizeCode(status.errorCode)}` : ""}`;
      // The source is switched on but the scheduler has not reached it yet: it
      // will go with the next manual or hourly run.
      case "disabled":
        return t("portfolio.src.on");
      case "idle":
        return `${t("portfolio.src.ready")}${count}`;
    }
  }
  function portfolioSummary() {
    if (!portfolioContractAvailable) return t("portfolio.state.unavailable");
    switch (portfolioStatus.connectionState) {
      case "unpaired":
        return t("portfolio.state.unpaired");
      case "paired":
        if (!settings.portfolioSyncEnabled) return t("portfolio.state.pairedOff");
        if (portfolioStatus.paused) return t("portfolio.state.paused");
        return t("portfolio.state.pairedOn");
      case "revoked":
        return t("portfolio.state.revoked");
      case "mismatch":
        return t("portfolio.state.mismatch");
      case "error":
        return t("portfolio.state.error", {
          code: portfolioStatus.errorCode ? humanizeCode(portfolioStatus.errorCode) : "\u2014"
        });
    }
  }
  function renderPortfolio() {
    const badge = element("#portfolio-state-badge");
    const paired = portfolioStatus.connectionState === "paired";
    const hasPairing = portfolioStatus.connectionState !== "unpaired";
    const sourceFieldset = element("#portfolio-sources");
    const portfolioToggle = element("#portfolio-sync-toggle");
    const syncButton = element("#sync-portfolio-btn");
    const unpairButton = element("#unpair-device-btn");
    badge.classList.remove("neutral", "good", "warn", "bad");
    if (!portfolioContractAvailable) {
      badge.textContent = t("portfolio.badge.unavailable");
      badge.classList.add("neutral");
    } else {
      const badgeConfig = {
        unpaired: ["portfolio.badge.unpaired", "neutral"],
        paired: [
          settings.portfolioSyncEnabled ? "portfolio.badge.enabled" : "portfolio.badge.paired",
          settings.portfolioSyncEnabled ? "good" : "neutral"
        ],
        revoked: ["portfolio.badge.revoked", "bad"],
        mismatch: ["portfolio.badge.mismatch", "bad"],
        error: ["portfolio.badge.error", "bad"]
      };
      const [labelKey, className] = badgeConfig[portfolioStatus.connectionState];
      badge.textContent = t(labelKey);
      badge.classList.add(className);
    }
    setText("#portfolio-summary", portfolioSummary());
    setHidden("#pair-prompt", !portfolioContractAvailable || portfolioStatus.connectionState !== "unpaired");
    setHidden("#portfolio-enable-row", !portfolioContractAvailable || !paired);
    setHidden("#portfolio-account", !portfolioStatus.steamId);
    if (portfolioStatus.steamId) {
      setText("#portfolio-account", t("portfolio.steamId", { id: portfolioStatus.steamId }));
    }
    portfolioToggle.checked = settings.portfolioSyncEnabled;
    portfolioToggle.disabled = !portfolioContractAvailable || !paired || portfolioBusy || settingsBusy;
    sourceFieldset.disabled = !portfolioContractAvailable || !paired || portfolioBusy || settingsBusy;
    for (const [source, id] of Object.entries(SOURCE_ELEMENT_IDS)) {
      const checkbox = element(`#${id}`);
      checkbox.checked = settings.portfolioSources[source];
      setText(`#${id}-status`, sourceStatusText(source));
    }
    const showMetrics = portfolioContractAvailable && hasPairing;
    setHidden("#portfolio-metrics", !showMetrics);
    setText("#portfolio-last-success", timeAgo(portfolioStatus.lastSuccessfulAt));
    setText("#portfolio-last-attempt", timeAgo(portfolioStatus.lastAttemptedAt));
    setText("#portfolio-queued", portfolioStatus.queuedRecords.toLocaleString());
    setHidden("#portfolio-actions", !portfolioContractAvailable || !hasPairing);
    setHidden("#sync-portfolio-btn", !paired);
    syncButton.disabled = portfolioBusy || !settings.portfolioSyncEnabled || !Object.values(settings.portfolioSources).some(Boolean);
    syncButton.textContent = portfolioBusy ? t("portfolio.syncing") : t("portfolio.syncNow");
    unpairButton.textContent = t("portfolio.unpair");
    unpairButton.disabled = portfolioBusy;
  }
  async function loadPortfolioStatus() {
    try {
      const response = await sendPopupMessage({
        type: "GET_PORTFOLIO_SYNC_STATUS",
        version: POPUP_PORTFOLIO_PROTOCOL_VERSION
      });
      if (!isRecord(response) || !isRecord(response.status)) {
        throw new Error("Invalid portfolio status response");
      }
      portfolioStatus = normalizePortfolioStatus(response.status, portfolioStatus);
      portfolioContractAvailable = true;
    } catch {
      portfolioContractAvailable = false;
    }
    renderPortfolio();
  }
  async function unpairDevice() {
    const confirmed = window.confirm(t("portfolio.unpairConfirm"));
    if (!confirmed) return;
    portfolioBusy = true;
    clearNotice();
    renderPortfolio();
    try {
      const response = await sendPopupMessage({
        type: "UNPAIR_DEVICE",
        version: POPUP_PORTFOLIO_PROTOCOL_VERSION
      });
      if (!isRecord(response) || !isRecord(response.status)) {
        throw new Error("Invalid unpair response");
      }
      portfolioStatus = normalizePortfolioStatus(response.status, DEFAULT_PORTFOLIO_STATUS);
      settings = {
        ...settings,
        portfolioSyncEnabled: false,
        portfolioSources: { ...DEFAULT_POPUP_SETTINGS.portfolioSources }
      };
      showNotice(t("notice.unpaired"), "success");
    } catch {
      showNotice(t("notice.unpairFailed"), "error");
    } finally {
      portfolioBusy = false;
      renderSettings();
      renderPortfolio();
    }
  }
  async function runManualSync() {
    portfolioBusy = true;
    clearNotice();
    renderPortfolio();
    try {
      const response = await sendPopupMessage({
        type: "RUN_MANUAL_SYNC",
        version: POPUP_PORTFOLIO_PROTOCOL_VERSION
      }, 6e4);
      if (!isRecord(response) || !isRecord(response.status)) {
        throw new Error("Invalid sync response");
      }
      portfolioStatus = normalizePortfolioStatus(response.status, portfolioStatus);
      const skippedSources = Object.values(portfolioStatus.sources).filter((source) => source.enabled && source.state === "error");
      const warnedSources = Object.values(portfolioStatus.sources).filter((source) => source.enabled && source.warningCode);
      const warningCodes = new Set(warnedSources.map((source) => source.warningCode));
      const warningMessage = warningCodes.has("TRADE_HISTORY_TRUNCATED") ? t("notice.syncTruncated") : warningCodes.has("OVERSIZED_RECORDS_DROPPED") ? t("notice.syncOversized") : t("notice.syncWarning");
      showNotice(
        skippedSources.length > 0 ? t("notice.syncPartial") : warnedSources.length > 0 ? warningMessage : t("notice.syncDone"),
        skippedSources.length > 0 || warnedSources.length > 0 ? "warning" : "success"
      );
    } catch (error) {
      let cause = "";
      try {
        await loadPortfolioStatus();
        if (portfolioStatus?.errorCode) cause = ` (${humanizeCode(portfolioStatus.errorCode)})`;
      } catch {
        cause = error instanceof Error && error.message ? ` (${error.message})` : "";
      }
      showNotice(t("notice.syncFailed", { cause }), "error");
    } finally {
      portfolioBusy = false;
      renderPortfolio();
    }
  }
  async function refreshPrices() {
    const button = element("#refresh-prices-btn");
    clearNotice();
    button.disabled = true;
    button.textContent = t("prices.refreshing");
    const result = await sendTypedMessage({ type: "REFRESH_PRICES" }, 3e4);
    if (result.ok && result.value.success) {
      showNotice(t("notice.pricesLoaded", { count: result.value.count.toLocaleString() }), "success");
      await loadPriceStatus();
    } else {
      showNotice(t("notice.pricesFailed"), "error");
    }
    button.disabled = false;
    button.textContent = t("prices.refresh");
  }
  var priceStatus = null;
  function renderPriceStatus() {
    if (!priceStatus) {
      setText("#prices-count", t("prices.cacheUnknown"));
      setText("#prices-updated", "");
      return;
    }
    setText("#prices-count", priceStatus.count > 0 ? t("prices.cache", { count: priceStatus.count.toLocaleString() }) : t("prices.cacheEmpty"));
    setText("#prices-updated", priceStatus.lastFetched ? t("prices.updated", { ago: timeAgo(priceStatus.lastFetched) }) : t("prices.updatedNever"));
  }
  async function loadPriceStatus() {
    const result = await sendTypedMessage({ type: "GET_PRICE_ENGINE_STATUS" });
    priceStatus = result.ok ? { count: result.value.count, lastFetched: result.value.lastFetched } : null;
    renderPriceStatus();
  }
  function bindEvents() {
    element("#currency-select").addEventListener("change", (event) => {
      const value = event.currentTarget.value;
      if (isSupportedCurrency(value)) void updateSettings({ currency: value });
    });
    element("#price-source-select").addEventListener("change", (event) => {
      const value = event.currentTarget.value;
      if (isSupportedPriceSource(value)) void updateSettings({ priceSource: value });
    });
    element("#gift-accept-toggle").addEventListener("change", (event) => {
      const enabled = event.currentTarget.checked;
      void updateSettings(
        { autoAcceptGifts: enabled },
        { successMessage: enabled ? t("notice.giftsOn") : t("notice.giftsOff") }
      );
    });
    element("#sales-notifications-toggle").addEventListener("change", (event) => {
      const enabled = event.currentTarget.checked;
      void updateSettings(
        { salesNotifications: enabled },
        { successMessage: enabled ? t("notice.notifyOn") : t("notice.notifyOff") }
      );
    });
    for (const { selector, key } of SITE_TOGGLES) {
      element(selector).addEventListener("change", (event) => {
        const enabled = event.currentTarget.checked;
        void updateSettings(
          { [key]: enabled },
          { successMessage: t("notice.reloadTab") }
        );
      });
    }
    element("#language-select").addEventListener("change", (event) => {
      const preference = normalizeLocalePreference(event.currentTarget.value);
      localePreference = preference;
      activateLocale(resolveLocale(preference));
      applyTranslations();
      renderAll();
      void saveLocalePreference(preference);
    });
    element("#sync-preferences-toggle").addEventListener("change", (event) => {
      const enabled = event.currentTarget.checked;
      void (async () => {
        const saved = await updateSettings({ followCsboardSettings: enabled });
        if (saved && enabled) await syncPreferencesNow();
      })();
    });
    element("#sync-preferences-btn").addEventListener("click", () => {
      void syncPreferencesNow();
    });
    element("#portfolio-sync-toggle").addEventListener("change", (event) => {
      const enabled = event.currentTarget.checked;
      void updateSettings(
        { portfolioSyncEnabled: enabled },
        { successMessage: enabled ? t("notice.uploadsOn") : t("notice.uploadsOff") }
      );
    });
    for (const [source, id] of Object.entries(SOURCE_ELEMENT_IDS)) {
      element(`#${id}`).addEventListener("change", (event) => {
        const enabled = event.currentTarget.checked;
        void updateSettings({
          portfolioSources: {
            ...settings.portfolioSources,
            [source]: enabled
          }
        });
      });
    }
    element("#sync-portfolio-btn").addEventListener("click", () => {
      void runManualSync();
    });
    element("#unpair-device-btn").addEventListener("click", () => {
      void unpairDevice();
    });
    element("#refresh-prices-btn").addEventListener("click", () => {
      void refreshPrices();
    });
    element("#steam-refresh-btn").addEventListener("click", () => {
      void requestSteamRefreshAccess();
    });
  }
  function renderAll() {
    renderSteamSession();
    renderAuth();
    renderSettings();
    renderPortfolio();
    renderPriceStatus();
  }
  async function init() {
    const loginButton = element("#login-btn");
    loginButton.href = SITE_BASE;
    localePreference = await loadLocalePreference();
    await initI18n();
    element("#language-select").value = localePreference;
    applyTranslations();
    bindEvents();
    watchSteamSession();
    renderAll();
    await Promise.allSettled([
      loadSteamSession(),
      loadSteamRefreshAccess(),
      checkAuth(),
      loadSettings(),
      loadPortfolioStatus(),
      loadPriceStatus()
    ]);
  }
  document.addEventListener("DOMContentLoaded", () => {
    void init();
  });
})();

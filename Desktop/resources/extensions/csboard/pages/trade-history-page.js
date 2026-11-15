// Trade History Page — runs inside chrome-extension:// context
// Fetches from Steam API via service worker, renders locally

let allTrades = [];
let lastTradeId = '0';
let lastTradeTime = 0;
let hasMore = false;
let loading = false;
let steamTotal = 0;
let failure = '';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Every money figure reaches the DOM through here, so a non-numeric value from
// the worker can only ever print as 0.00.
function usd(value) {
  const amount = Number(value);
  const fixed = (Number.isFinite(amount) ? Math.abs(amount) : 0).toFixed(2);
  return `$${fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

function signedUsd(value) {
  const amount = Number(value) || 0;
  return `${amount >= 0 ? '+' : '−'}${usd(amount)}`;
}

function percent(part, whole) {
  return `${((part / whole) * 100).toFixed(1)}%`.replace('-', '\u2212');
}

function unpricedNote(count) {
  return `${count.toFixed(0)} ${count === 1 ? 'item' : 'items'} without a price`;
}

// Under half a dollar either way is noise between two price feeds, not a result.
function tone(value) {
  return value > 0.5 ? 'pos' : value < -0.5 ? 'neg' : 'flat';
}

async function fetchTrades(maxTrades = 50) {
  loading = true;
  failure = '';
  render();

  try {
    const result = await new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(
        { type: 'FETCH_TRADE_HISTORY', data: { maxTrades, startAfterTime: lastTradeTime, startAfterTradeId: lastTradeId } },
        (resp) => {
          if (chrome.runtime.lastError) { reject(chrome.runtime.lastError.message); return; }
          if (resp?.error) { reject(resp.error); return; }
          resolve(resp);
        }
      );
    });

    if (result.trades && result.trades.length > 0) {
      allTrades = allTrades.concat(result.trades);
      const last = result.trades[result.trades.length - 1];
      lastTradeId = last.tradeId || lastTradeId;
      lastTradeTime = last.occurredAt || lastTradeTime;
    }
    hasMore = result.hasMore === true;
    steamTotal = Number(result.totalTrades) || 0;
  } catch (err) {
    failure = String(err ?? 'unknown error');
  }

  loading = false;
  render();
}

function getFilteredTrades() {
  const excludeEmpty = document.getElementById('excludeEmpty').checked;
  if (!excludeEmpty) return allTrades;
  return allTrades.filter(t => t.itemsGiven.length > 0 && t.itemsReceived.length > 0);
}

// Prices are today's market values at the user's chosen source, so the P/L
// shown is "what this trade would be worth now", not a realised result. The
// label says so rather than dropping the number, which is what people
// actually use this page for.
function renderSummary(trades) {
  let given = 0;
  let received = 0;
  let unpriced = 0;
  for (const trade of trades) {
    given += Number(trade.totalGivenUsd) || 0;
    received += Number(trade.totalReceivedUsd) || 0;
    unpriced += Number(trade.unpricedCount) || 0;
  }
  const totalPL = received - given;
  const pct = given > 0 ? percent(totalPL, given) : '';
  const loaded = steamTotal > 0 ? `of ${steamTotal.toFixed(0)} in Steam` : '';
  const star = unpriced > 0 ? ' *' : '';
  const starNote = unpriced > 0 ? unpricedNote(unpriced) : '';

  document.getElementById('summary').innerHTML = `
    <div class="kpi lead">
      <div class="kpi-label">P/L at today's prices</div>
      <div class="kpi-value num ${tone(totalPL)}">${signedUsd(totalPL)}${star}</div>
      <div class="kpi-sub num">${escapeHtml([pct, starNote].filter(Boolean).join(' · '))}</div>
    </div>
    <div class="kpi">
      <div class="kpi-label">Trades</div>
      <div class="kpi-value num">${trades.length.toFixed(0)}</div>
      <div class="kpi-sub num">${escapeHtml(loaded)}</div>
    </div>
    <div class="kpi">
      <div class="kpi-label">Given</div>
      <div class="kpi-value num">${usd(given)}</div>
      <div class="kpi-sub"></div>
    </div>
    <div class="kpi">
      <div class="kpi-label">Received</div>
      <div class="kpi-value num">${usd(received)}</div>
      <div class="kpi-sub"></div>
    </div>`;
}

const SWAP_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9.5 4.5 13 8l-3.5 3.5"/></svg>';

function renderTrade(trade) {
  const given = trade.itemsGiven || [];
  const received = trade.itemsReceived || [];
  const date = new Date(Number(trade.occurredAt) * 1000);
  const timeStr = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const partnerSteamId = /^7656119\d{10}$/.test(String(trade.partnerSteamId ?? ''))
    ? String(trade.partnerSteamId)
    : '';
  const partner = partnerSteamId
    ? `with <a href="https://steamcommunity.com/profiles/${partnerSteamId}" target="_blank" rel="noopener noreferrer">${partnerSteamId}</a>`
    : 'with an unknown partner';

  const pl = Number(trade.profitLossUsd) || 0;
  const basis = Number(trade.totalGivenUsd) || 0;
  // Percentage only means something against a non-zero basis; an unpriced
  // give side would otherwise render as a confident 0.0%.
  const pct = basis > 0 ? `<small>${percent(pl, basis)}</small>` : '';
  // Same sign the offers list uses: a trailing * means an item had no price
  // and went into the sum as zero.
  const unpriced = Number(trade.unpricedCount) || 0;
  const star = unpriced > 0 ? ' *' : '';
  const plTitle = unpriced > 0 ? ` title="${unpricedNote(unpriced)}"` : '';
  const givenTotal = usd(trade.totalGivenUsd);
  const receivedTotal = usd(trade.totalReceivedUsd);

  return `<article class="trade">
    <header class="trade-head">
      <span class="trade-time num">${escapeHtml(timeStr)}</span>
      <span class="trade-partner num">${partner}</span>
      <span class="pl num ${tone(pl)}"${plTitle}>${signedUsd(pl)}${star}${pct}</span>
    </header>
    <div class="sides">
      <section>
        <div class="side-head">Gave <b class="num">${given.length.toFixed(0)}</b><span class="side-total num">${givenTotal}</span></div>
        ${renderItems(given)}
      </section>
      <div class="swap">${SWAP_ICON}</div>
      <section>
        <div class="side-head">Got <b class="num">${received.length.toFixed(0)}</b><span class="side-total num">${receivedTotal}</span></div>
        ${renderItems(received)}
      </section>
    </div>
  </article>`;
}

function render() {
  const container = document.getElementById('trades');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const trades = getFilteredTrades();

  renderSummary(trades);

  let html = '';
  if (loading && allTrades.length === 0) {
    html = '<div class="skeleton"></div>'.repeat(4);
  } else if (failure && allTrades.length === 0) {
    html = `<div class="state error">Could not read your trade history from Steam: ${escapeHtml(failure)}</div>`;
  } else if (trades.length === 0) {
    html = '<div class="state">No trades here yet</div>';
  } else {
    // Trades arrive newest first; a day header opens every new calendar day.
    const days = [];
    for (const trade of trades) {
      const date = new Date(Number(trade.occurredAt) * 1000);
      const key = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      const day = days[days.length - 1];
      if (day && day.key === key) day.trades.push(trade);
      else days.push({ key, trades: [trade] });
    }
    for (const day of days) {
      const dayPL = day.trades.reduce((sum, trade) => sum + (Number(trade.profitLossUsd) || 0), 0);
      html += `<div class="day">
        <span class="day-date">${escapeHtml(day.key)}</span>
        <span class="day-count num">${day.trades.length.toFixed(0)} ${day.trades.length === 1 ? 'trade' : 'trades'}</span>
        <span class="day-pl num ${tone(dayPL)}">${signedUsd(dayPL)}</span>
      </div>`;
      html += day.trades.map(renderTrade).join('');
    }
    if (failure) {
      html += `<div class="state error">Could not load more: ${escapeHtml(failure)}</div>`;
    }
  }

  container.innerHTML = html;

  // Load more
  loadMoreBtn.style.display = hasMore ? 'inline-block' : 'none';
  loadMoreBtn.textContent = loading && allTrades.length > 0 ? 'Loading…' : 'Load more';
  loadMoreBtn.disabled = loading;
}

const WEAR_SHORT = {
  'Factory New': 'FN',
  'Minimal Wear': 'MW',
  'Field-Tested': 'FT',
  'Well-Worn': 'WW',
  'Battle-Scarred': 'BS',
};
const GEM_PHASES = new Set(['RB', 'SH', 'EM', 'BP']);

// "★ Karambit | Doppler (Factory New)" → weapon, finish and wear on their own,
// so a long name no longer cuts off the part that sets the price.
function splitName(name) {
  const match = /^(.*?) \| (.*) \(([^()]+)\)$/.exec(name);
  if (match && WEAR_SHORT[match[3]]) {
    return { title: match[1], sub: match[2], wear: WEAR_SHORT[match[3]] };
  }
  const bar = name.indexOf(' | ');
  return bar > 0
    ? { title: name.slice(0, bar), sub: name.slice(bar + 3), wear: '' }
    : { title: name, sub: '', wear: '' };
}

function renderItems(items) {
  if (items.length === 0) return '<div class="none">Nothing</div>';
  return `<div class="items">${items.map(item => {
    const name = item.marketHashName || 'Unknown CS2 item';
    const parts = splitName(name);
    const quantity = /^\d{1,4}$/.test(String(item.amount ?? '1'))
      ? String(item.amount ?? '1')
      : '1';
    const price = typeof item.priceDisplay === 'string' ? item.priceDisplay : '';
    // The worker resolves icons to an absolute Steam CDN URL and rejects
    // anything that is not a plain economy-image path, so nothing here can
    // point the <img> at another origin.
    const icon = typeof item.iconUrl === 'string' && item.iconUrl.startsWith('https://')
      ? `<img src="${escapeHtml(item.iconUrl)}" alt="" loading="lazy">`
      : '';
    // Validated as a bare hex colour by the worker before it gets here. It is
    // Steam's rarity colour: a thin line under the picture, not the name's ink.
    const rarity = /^#[0-9a-fA-F]{6}$/.test(String(item.nameColor ?? ''))
      ? ` style="--rar: ${item.nameColor}"`
      : '';
    // The phase comes from the same icon lookup the worker priced the item
    // with, so this badge and the price beside it name one phase.
    const phaseShort = /^[A-Z0-9]{1,3}$/.test(String(item.phase?.short ?? '')) ? item.phase.short : '';
    const phaseChip = phaseShort
      ? `<span class="chip phase${GEM_PHASES.has(phaseShort) ? ` gem-${phaseShort}` : ''}" title="${escapeHtml(item.phase.name)}">${GEM_PHASES.has(phaseShort) ? escapeHtml(item.phase.name) : phaseShort}</span>`
      : '';
    const wearChip = parts.wear ? `<span class="chip">${parts.wear}</span>` : '';
    const qtyChip = quantity === '1' ? '' : `<span class="chip qty num">×${quantity}</span>`;
    return `<div class="item"${rarity} title="${escapeHtml(name)}">
      <div class="thumb">${icon}</div>
      <div class="item-info">
        <div class="item-name">${escapeHtml(parts.title)}</div>
        <div class="item-sub"><span class="item-skin">${escapeHtml(parts.sub)}</span>${phaseChip}${wearChip}${qtyChip}</div>
        <div class="item-price num${price ? '' : ' missing'}">${price ? escapeHtml(price) : 'no price'}</div>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function reload() {
  allTrades = [];
  lastTradeId = '0';
  lastTradeTime = 0;
  hasMore = false;
  fetchTrades(parseInt(document.getElementById('pageSize').value));
}

// Init
document.getElementById('refreshBtn').addEventListener('click', reload);
document.getElementById('pageSize').addEventListener('change', reload);
document.getElementById('excludeEmpty').addEventListener('change', render);
document.getElementById('loadMoreBtn').addEventListener('click', () => {
  fetchTrades(parseInt(document.getElementById('pageSize').value));
});

fetchTrades(50);

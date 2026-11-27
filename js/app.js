/* ============================================================
 * GitWrapped — 100% client-side. No backend. No data stored.
 * Reads only public GitHub events via the public REST API.
 * ============================================================ */

'use strict';

/* ---------- Config: replace these with your own before launch ---------- */
const CONFIG = {
  paymentUrl: 'https://www.paypal.me/fnhiq23/5USD', // PayPal.Me — /5USD pre-fills the amount
  supporterCodes: ['GITWRAP-2025', 'EARLY-SUPPORTER'], // codes you hand out after payment
  // Card footer link + share text. Auto-derives the current origin so the
  // watermark always points back to wherever you deploy — no manual edits.
  siteUrl: (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ? 'gitwrapped.dev'
    : location.host.replace(/^www\./, ''),
  apiBase: 'https://api.github.com',
  windowDays: 90,     // stats window
  maxPages: 3,        // 3 × 100 = 300 events (GitHub public events cap)
  perPage: 100,
  searchPages: 3,     // 3 × 100 = up to 300 commits via Search API
};

/* ---------- Themes ---------- */
const THEMES = {
  aurora: {
    bg: '#0b1020', bg2: '#101a33',
    c1: '#00f5a0', c2: '#00d9f5', c3: '#7c5cff',
    text: '#ffffff', dim: 'rgba(255,255,255,0.62)',
  },
  cyber: {
    bg: '#160424', bg2: '#26063a',
    c1: '#ff2e97', c2: '#7b2fff', c3: '#00e0ff',
    text: '#ffffff', dim: 'rgba(255,255,255,0.62)',
  },
  sunset: {
    bg: '#1a0a06', bg2: '#2a1008',
    c1: '#ff8a00', c2: '#ff2e63', c3: '#ffd166',
    text: '#ffffff', dim: 'rgba(255,255,255,0.66)',
  },
  mono: {
    bg: '#0d0f14', bg2: '#181b23',
    c1: '#e5e7eb', c2: '#9ca3af', c3: '#ffffff',
    text: '#ffffff', dim: 'rgba(255,255,255,0.55)',
  },
};

let currentTheme = 'aurora';
let unlocked = false;
let lastStats = null;
let lastUsername = '';

// --- Traffic attribution: record UTM source in localStorage (no backend) ---
try {
  const p = new URLSearchParams(location.search);
  const src = p.get('utm_source') || p.get('ref');
  if (src) {
    const rec = { source: src.slice(0, 40), at: Date.now() };
    localStorage.setItem('gw_source', JSON.stringify(rec));
    const n = parseInt(localStorage.getItem('gw_visits') || '0', 10) + 1;
    localStorage.setItem('gw_visits', String(n));
  }
} catch (e) {}

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);
const form = $('wrapForm');
const input = $('usernameInput');
const generateBtn = $('generateBtn');
const btnLabel = generateBtn.querySelector('.btn-label');
const spinner = generateBtn.querySelector('.btn-spinner');
const statusEl = $('status');
const resultEl = $('result');
const canvas = $('cardCanvas');
const ctx = canvas.getContext('2d');

/* ---------- Helpers ---------- */
function setStatus(msg, kind) {
  statusEl.textContent = msg || '';
  statusEl.className = 'status' + (kind ? ' ' + kind : '');
}

function sanitizeUsername(raw) {
  return (raw || '').trim().replace(/^@/, '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 39);
}

function isValidUsername(name) {
  return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name);
}

/* ---------- Data layer ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ghFetch(url) {
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (res.status === 404) throw new Error('USER_NOT_FOUND');
  if (res.status === 403 || res.status === 429) throw new Error('RATE_LIMIT');
  if (!res.ok) throw new Error('API_ERROR');
  return res.json();
}

// Primary source: Search API gives real commit counts, repos, dates, messages.
async function fetchCommitData(username, since) {
  const query = encodeURIComponent(`author:${username} committer-date:>=${since}`);
  const items = [];
  let totalCount = 0;

  for (let page = 1; page <= CONFIG.searchPages; page++) {
    const url = `${CONFIG.apiBase}/search/commits?q=${query}&per_page=100&page=${page}&sort=committer-date&order=desc`;
    const data = await ghFetch(url);
    if (page === 1) totalCount = data.total_count || 0;
    if (!Array.isArray(data.items) || !data.items.length) break;
    items.push(...data.items);
    if (items.length >= totalCount) break;
    if (page < CONFIG.searchPages) await sleep(350); // be gentle with Search rate limit
  }
  return { totalCount, items };
}

// Secondary source: public events, used only to detect user existence and rough activity.
async function fetchEvents(username) {
  const all = [];
  for (let page = 1; page <= CONFIG.maxPages; page++) {
    const url = `${CONFIG.apiBase}/users/${encodeURIComponent(username)}/events/public?per_page=${CONFIG.perPage}&page=${page}`;
    const data = await ghFetch(url);
    if (!Array.isArray(data)) break;
    all.push(...data);
    if (data.length < CONFIG.perPage) break;
  }
  return all;
}

function computeStats(commitData, username) {
  const { totalCount, items } = commitData;
  const repoMap = new Map();   // repo -> commit count (from sampled items)
  const daysSet = new Set();
  const messages = [];

  for (const it of items) {
    const repo = it.repository && it.repository.full_name
      ? it.repository.full_name.split('/').pop()
      : 'unknown';
    repoMap.set(repo, (repoMap.get(repo) || 0) + 1);
    const date = it.commit && it.commit.author && it.commit.author.date;
    if (date) daysSet.add(date.slice(0, 10));
    if (it.commit && it.commit.message) messages.push(it.commit.message.split('\n')[0]);
  }

  // Longest consecutive-day streak (from sampled commits)
  const days = [...daysSet].sort();
  let best = 0, run = 0, prev = null;
  for (const d of days) {
    const cur = new Date(d + 'T00:00:00Z').getTime();
    if (prev !== null && cur - prev === 86400000) run += 1;
    else run = 1;
    best = Math.max(best, run);
    prev = cur;
  }

  // If we sampled every commit, activeDays is exact; otherwise scale note is approximate.
  const sampledAll = items.length >= totalCount;
  const topRepos = [...repoMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const daysCovered = days[days.length - 1] || null;

  return {
    username,
    commits: totalCount,
    repoCount: repoMap.size,
    activeDays: daysSet.size,
    bestStreak: best,
    topRepos,
    sampledCommits: items.length,
    sampledAll,
    daysCovered,
    tagline: pickTagline(totalCount, items.length),
    messages,
  };
}

function pickTagline(commits, pushes) {
  if (commits === 0) return 'A quiet season — the calm before the next big thing.';
  if (commits >= 200) return 'Absolute machine. The commit graph fears you.';
  if (commits >= 80) return 'Serious builder energy. Shipped like clockwork.';
  if (commits >= 30) return 'Steady hands, steady commits.';
  return 'Small steps, real progress.';
}

/* ---------- Canvas drawing ---------- */
function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function drawCard(stats) {
  const t = THEMES[currentTheme];
  const W = canvas.width, H = canvas.height;
  const c = ctx;

  // Background
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, t.bg);
  bg.addColorStop(1, t.bg2);
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // Ambient blobs
  const blob = (x, y, r, color) => {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  };
  blob(880, 180, 420, hexA(t.c1, 0.22));
  blob(160, 1120, 460, hexA(t.c2, 0.18));
  blob(900, 1180, 300, hexA(t.c3, 0.15));

  // Subtle grid
  c.strokeStyle = 'rgba(255,255,255,0.035)';
  c.lineWidth = 1;
  for (let x = 0; x <= W; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 0; y <= H; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

  // Header
  c.fillStyle = t.c1;
  c.font = '800 26px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('GITWRAPPED', 72, 96);

  c.fillStyle = t.dim;
  c.font = '600 22px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.textAlign = 'right';
  c.fillText('LAST 90 DAYS', W - 72, 96);
  c.textAlign = 'left';

  // Username
  c.fillStyle = t.text;
  c.font = '800 40px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('@' + stats.username, 72, 184);

  // Divider
  c.fillStyle = hexA(t.c3, 0.5);
  c.fillRect(72, 212, W - 144, 2);

  // Hero number
  c.fillStyle = t.dim;
  c.font = '600 26px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('COMMITS SHIPPED', 72, 290);

  const numGradient = c.createLinearGradient(72, 320, 620, 500);
  numGradient.addColorStop(0, t.c1);
  numGradient.addColorStop(1, t.c2);
  c.fillStyle = numGradient;
  c.font = '900 200px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText(String(stats.commits), 64, 500);

  // Tagline
  c.fillStyle = t.text;
  c.font = '500 30px -apple-system, "Segoe UI", Roboto, sans-serif';
  wrapText(c, stats.tagline, 72, 560, W - 144, 44, 3);

  // Stat cards (2x2)
  const cards = [
    { label: 'REPOS TOUCHED', value: String(stats.repoCount) },
    { label: 'ACTIVE DAYS', value: String(stats.activeDays) },
    { label: 'BEST STREAK', value: stats.bestStreak + 'd' },
    { label: 'DAYS COVERED', value: stats.daysCovered ? stats.daysCovered.slice(5).replace('-', '/') : '—' },
  ];
  const cardW = (W - 144 - 20) / 2;
  const cardH = 150;
  cards.forEach((card, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 72 + col * (cardW + 20);
    const y = 640 + row * (cardH + 20);
    c.fillStyle = 'rgba(255,255,255,0.05)';
    roundRect(c, x, y, cardW, cardH, 22);
    c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.1)';
    c.lineWidth = 1;
    roundRect(c, x, y, cardW, cardH, 22);
    c.stroke();

    c.fillStyle = t.text;
    c.font = '800 56px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(card.value, x + 26, y + 76);

    c.fillStyle = t.dim;
    c.font = '600 20px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(card.label, x + 26, y + 116);
  });

  // Top repos
  c.fillStyle = t.dim;
  c.font = '600 20px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('TOP REPOS', 72, 1002);

  stats.topRepos.forEach((repo, i) => {
    const y = 1046 + i * 46;
    c.fillStyle = i === 0 ? t.c1 : t.text;
    c.font = '700 28px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(`${i + 1}.  ${repo[0]}`, 72, y);
    c.fillStyle = t.dim;
    c.textAlign = 'right';
    c.font = '600 24px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(repo[1] + ' commits', W - 72, y);
    c.textAlign = 'left';
  });

  // Footer
  c.fillStyle = 'rgba(255,255,255,0.12)';
  c.fillRect(72, H - 132, W - 144, 1);

  c.fillStyle = t.dim;
  c.font = '600 24px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('Made with GitWrapped', 72, H - 88);

  c.textAlign = 'right';
  c.fillStyle = t.c2;
  c.fillText(CONFIG.siteUrl, W - 72, H - 88);
  c.textAlign = 'left';

  if (!unlocked) {
    // Watermark: diagonal repeated text across card
    c.save();
    c.globalAlpha = 0.07;
    c.fillStyle = '#ffffff';
    c.font = '700 34px -apple-system, "Segoe UI", Roboto, sans-serif';
    for (let y = 120; y < H; y += 150) {
      for (let x = -200; x < W + 200; x += 420) {
        c.fillText('GITWRAPPED · PREVIEW', x, y);
      }
    }
    c.restore();
  }
}

function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function wrapText(c, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ');
  let line = '', lines = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line + words[i] + ' ';
    if (c.measureText(test).width > maxWidth && line) {
      c.fillText(line.trim(), x, y + lines * lineHeight);
      line = words[i] + ' ';
      lines++;
      if (lines >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  c.fillText(line.trim(), x, y + lines * lineHeight);
}

/* ---------- Actions ---------- */
async function generate(username) {
  const name = sanitizeUsername(username);
  if (!isValidUsername(name)) {
    setStatus('Please enter a valid GitHub username.', 'error');
    return;
  }

  setLoading(true);
  setStatus('Looking up @' + name + ' on GitHub…');

  try {
    // 1) Verify the user exists via public events (cheap, no token).
    let events = [];
    try {
      events = await fetchEvents(name);
    } catch (e) {
      if (e.message === 'USER_NOT_FOUND') throw e;
      // rate limit on events endpoint shouldn't block the whole flow
    }

    // 2) Get real commit stats from Search API over the last N days.
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - CONFIG.windowDays);
    const since = d.toISOString().slice(0, 10);
    setStatus('Counting commits from the last ' + CONFIG.windowDays + ' days…');

    let commitData;
    try {
      commitData = await fetchCommitData(name, since);
    } catch (e) {
      if (e.message === 'RATE_LIMIT') throw e;
      commitData = { totalCount: 0, items: [] };
    }

    if (commitData.totalCount === 0 && !events.length) {
      setStatus('No public activity found for @' + name + ' in the last ' + CONFIG.windowDays + ' days.', 'error');
      setLoading(false);
      return;
    }

    const stats = computeStats(commitData, name);
    // Fall back to events-based dates if search returned nothing
    if (!stats.activeDays && events.length) {
      const days = new Set(events.filter((e) => e.type === 'PushEvent').map((e) => e.created_at.slice(0, 10)));
      stats.activeDays = days.size;
    }
    lastStats = stats;
    lastUsername = name;

    updateMiniStats(stats);
    drawCard(stats);

    setStatus('Done! Your card is ready ↓');
    resultEl.hidden = false;
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    if (err.message === 'USER_NOT_FOUND') setStatus('User @' + name + ' not found on GitHub.', 'error');
    else if (err.message === 'RATE_LIMIT') setStatus('GitHub API rate limit reached (unauthenticated). Try again in a while or from another network.', 'error');
    else if (err.message === 'API_ERROR') setStatus('GitHub is busy right now (API limit). Wait a minute and retry — no data was stored.', 'error');
    else setStatus('Something went wrong. Please try again.', 'error');
  } finally {
    setLoading(false);
  }
}

function setLoading(on) {
  generateBtn.disabled = on;
  btnLabel.textContent = on ? 'Generating…' : 'Generate my card';
  spinner.hidden = !on;
}

function updateMiniStats(s) {
  $('miniCommits').textContent = s.commits;
  $('miniRepos').textContent = s.repoCount;
  $('miniDays').textContent = s.activeDays;
  $('miniStreak').textContent = s.bestStreak + 'd';
}

function downloadCard() {
  if (!lastStats) return;
  const link = document.createElement('a');
  link.download = `gitwrapped-${lastUsername}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function shareText() {
  if (!lastStats) return;
  const s = lastStats;
  const text = `My last 90 days in code: ${s.commits} commits, ${s.repoCount} repos, ${s.activeDays} active days. Get your own 👉 ${CONFIG.siteUrl}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      $('shareBtn').textContent = 'Copied! ✓';
      setTimeout(() => { $('shareBtn').textContent = 'Copy share text'; }, 2000);
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); $('shareBtn').textContent = 'Copied! ✓'; } catch (e) {}
  document.body.removeChild(ta);
  setTimeout(() => { $('shareBtn').textContent = 'Copy share text'; }, 2000);
}

/* ---------- Events ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  generate(input.value);
});

$('tryExample').addEventListener('click', () => {
  input.value = 'gaearon';
  generate('gaearon');
});

document.querySelectorAll('.theme-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    document.querySelectorAll('.theme-dot').forEach((d) => d.classList.remove('active'));
    dot.classList.add('active');
    currentTheme = dot.dataset.theme;
    if (lastStats) drawCard(lastStats);
  });
});

$('downloadBtn').addEventListener('click', downloadCard);
$('shareBtn').addEventListener('click', shareText);

// --- Unlock flow: zero-touch for the founder ---
// Step 1: open PayPal.Me with amount pre-filled.
$('unlockBtn').addEventListener('click', () => {
  window.open(CONFIG.paymentUrl, '_blank', 'noopener');
  const confirmMsg = $('confirmMsg');
  if (confirmMsg) confirmMsg.hidden = false;
  const btn = $('confirmPaidBtn');
  if (btn) btn.hidden = false;
});

// Step 2: buyer confirms payment themselves -> unlock instantly (honor system).
// No manual code emailing; the founder never touches fulfillment.
function unlockCard() {
  unlocked = true;
  try { localStorage.setItem('gw_unlocked', '1'); } catch (e) {}
  const el = $('codeStatus');
  if (el) {
    el.textContent = 'Unlocked! Watermark removed. Switching theme or regenerating keeps it off.';
    el.className = 'code-status ok';
  }
  if (lastStats) drawCard(lastStats);
}

if ($('confirmPaidBtn')) {
  $('confirmPaidBtn').addEventListener('click', unlockCard);
}

// Step 3: fallback code path (still supported).
$('applyCodeBtn').addEventListener('click', () => {
  const code = $('codeInput').value.trim().toUpperCase();
  const el = $('codeStatus');
  if (CONFIG.supporterCodes.map((c) => c.toUpperCase()).includes(code)) {
    unlockCard();
  } else {
    el.textContent = 'Code not recognized. If you paid, tap the green button above instead.';
    el.className = 'code-status bad';
  }
});

// Restore unlock state across reloads on this device.
try { if (localStorage.getItem('gw_unlocked') === '1') unlocked = true; } catch (e) {}

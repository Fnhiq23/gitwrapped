/* ============================================================
 * GitWrapped — 100% client-side. No backend. No data stored.
 * Reads only public GitHub events via the public REST API.
 * ============================================================ */

'use strict';

/* ---------- Attribution seal (coupling layer of the watermark) ----------
 * Inline fallback mirrors js/watermark.js. The authoritative, frozen copy is
 * loaded from that module before this file; this duplicate exists so that
 * deleting watermark.js alone cannot strip attribution — it only makes the
 * card self-flag via attest(). See tools/watermark.py --verify. */
const GW_SIG_FALLBACK = Object.freeze({
  seal: 'C820C41EF75F3212',
  marker: 'GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT',
  project: 'GitWrapped', author: 'Fnhiq23', license: 'MIT', year: 2026,
});
const GW_SIG = (typeof window !== 'undefined' && window.GW_SIG) ? window.GW_SIG : GW_SIG_FALLBACK;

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
  // Supporter-only themes (unlocked after $5)
  holo: {
    bg: '#160a2e', bg2: '#062231',
    c1: '#ff9ff3', c2: '#00e0ff', c3: '#7c5cff',
    text: '#ffffff', dim: 'rgba(255,255,255,0.66)',
  },
  obsidian: {
    bg: '#05060a', bg2: '#141824',
    c1: '#c9a227', c2: '#e8d9a0', c3: '#7d8590',
    text: '#f5f3ee', dim: 'rgba(245,243,238,0.55)',
  },
};

const FREE_THEMES = ['aurora', 'cyber', 'sunset', 'mono'];
let currentTheme = 'aurora';
let unlocked = false;
let lastStats = null;
let lastUsername = '';
let customSignature = '';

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

// --- Local funnel instrumentation (no backend, readable in dashboard export) ---
function funnel(step) {
  try {
    const arr = JSON.parse(localStorage.getItem('gw_funnel') || '[]');
    let source = '';
    try { source = (JSON.parse(localStorage.getItem('gw_source') || '{}').source) || ''; } catch (e) {}
    arr.push({ step, source, ts: Date.now() });
    localStorage.setItem('gw_funnel', JSON.stringify(arr.slice(-200)));
  } catch (e) {}
}

// --- Fission: record an incoming invite on page load (zero-backend, local only) ---
try {
  if (window.GWLoop && window.GWLoop.recordVisit) {
    window.GWLoop.recordVisit(location.search);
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

function drawCard(stats, targetCanvas, targetCtx, scale) {
  const t = THEMES[currentTheme];
  const sc = scale || 1;
  const c = targetCtx || ctx;
  c.save();
  c.scale(sc, sc);
  // Logical coordinates stay 1080×1350 regardless of export scale.
  const W = 1080, H = 1350;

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

  // Tagline (custom signature tagline takes priority when unlocked)
  c.fillStyle = t.text;
  c.font = '500 30px -apple-system, "Segoe UI", Roboto, sans-serif';
  const tagline = (unlocked && stats.customTagline) ? stats.customTagline : stats.tagline;
  wrapText(c, tagline, 72, 560, W - 144, 44, 3);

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
  const footerLeft = (unlocked && customSignature)
    ? 'Curated by @' + customSignature.replace(/^@/, '')
    : 'Made with ' + GW_SIG.project;
  c.fillText(footerLeft, 72, H - 88);

  c.textAlign = 'right';
  c.fillStyle = t.c2;
  c.fillText(CONFIG.siteUrl, W - 72, H - 88);
  c.textAlign = 'left';

  if (!unlocked) {
    // Watermark: diagonal repeated text across card — clearly "unfinished" free version.
    c.save();
    c.globalAlpha = 0.13;
    c.fillStyle = '#ffffff';
    c.font = '700 34px -apple-system, "Segoe UI", Roboto, sans-serif';
    for (let y = 120; y < H; y += 150) {
      for (let x = -200; x < W + 200; x += 420) {
        c.fillText(GW_SIG.project.toUpperCase() + ' · PREVIEW', x, y);
      }
    }
    // Central diagonal band so the free card is unmistakably a preview.
    c.translate(W / 2, H / 2);
    c.rotate(-0.32);
    c.globalAlpha = 0.16;
    c.fillStyle = '#000000';
    c.fillRect(-W, -46, W * 2, 92);
    c.globalAlpha = 0.9;
    c.fillStyle = '#ffffff';
    c.font = '800 40px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.textAlign = 'center';
    c.fillText('PREVIEW — UNLOCK CLEAN VERSION', 0, 14);
    c.restore();
  }

  // Self-attestation layer: if the DOM meta marker was removed or edited,
  // stamp every exported card. Attribution survives signature tampering.
  try {
    const meta = document.querySelector('meta[name="gw-sig"]');
    const domMarker = meta ? meta.getAttribute('content') : null;
    if (domMarker !== GW_SIG.marker && typeof window.GW_STAMP_TAMPER === 'function') {
      window.GW_STAMP_TAMPER(c, W, H);
    }
  } catch (e) { /* fail-open: never break the card over a check */ }

  c.restore();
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
    let rateLimited = false;
    try {
      commitData = await fetchCommitData(name, since);
    } catch (e) {
      if (e.message === 'RATE_LIMIT') {
        // Do NOT hard-fail: fall back to events so the user still gets a card.
        rateLimited = true;
        commitData = { totalCount: 0, items: [] };
      } else {
        commitData = { totalCount: 0, items: [] };
      }
    }

    // P0-1: never hard-kill the flow. Even a quiet account gets a playful card.
    // Only truly unknown users (no events AND no commits AND 404 path) are caught earlier.
    const stats = computeStats(commitData, name);
    // Events fallback: derive active days + repo names when Search API gave nothing.
    if (events.length) {
      const pushEvents = events.filter((e) => e.type === 'PushEvent');
      if (!stats.activeDays) {
        const days = new Set(pushEvents.map((e) => e.created_at.slice(0, 10)));
        stats.activeDays = days.size;
      }
      if (!stats.repoCount) {
        const repos = new Set(pushEvents.map((e) => e.repo && e.repo.name).filter(Boolean));
        stats.repoCount = repos.size;
      }
    }
    if (rateLimited) {
      stats.estimated = true;
      stats.tagline = 'Rough sketch from public activity — full count when GitHub is less busy.';
    }
    lastStats = stats;
    lastUsername = name;

    updateMiniStats(stats);
    drawCard(stats);

    setStatus(
      stats.commits === 0
        ? 'Quiet 90 days — here\'s your low-key card ↓'
        : 'Done! Your card is ready ↓'
    );
    resultEl.hidden = false;
    resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    funnel('generate-ok');
    // WTP: record paywall impression + assigned value-frame (once per session)
    try {
      if (window.GW_WTP) {
        window.GW_WTP.recordImpression('card-result');
        window.GW_WTP.recordFrame(window.GW_WTP.getVariant().frame);
      }
    } catch (e) {}
    // Fission: unlock badges + render invite/progress block (guarded, optional)
    try {
      if (window.GWLoop) {
        window.GWLoop.recordStats(stats);
        window.GWLoop.markCardGenerated();
        window.GWLoop.renderShareBlock('loopShareBlock');
      }
    } catch (e) {}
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

function downloadCard(forceHideToast) {
  if (!lastStats) return;
  let dataUrl;
  if (unlocked) {
    // 2× high-res export: redraw into an offscreen 2160×2700 canvas.
    const hi = document.createElement('canvas');
    hi.width = 2160; hi.height = 2700;
    const hctx = hi.getContext('2d');
    drawCard(lastStats, hi, hctx, 2);
    dataUrl = hi.toDataURL('image/png');
  } else {
    dataUrl = canvas.toDataURL('image/png');
  }
  const link = document.createElement('a');
  link.download = `gitwrapped-${lastUsername}${unlocked ? '-2x' : ''}.png`;
  link.href = dataUrl;
  link.click();
  funnel('download');

  // Non-blocking upgrade hook on first free download.
  if (!unlocked && !forceHideToast && !sessionStorage.getItem('gw_toast_seen')) {
    try { sessionStorage.setItem('gw_toast_seen', '1'); } catch (e) {}
    const toast = $('upgradeToast');
    if (toast) toast.hidden = false;
  }
}

function shareText() {
  if (!lastStats) return;
  const s = lastStats;
  // Fission: use the loop engine's share text so it carries this user's
  // referral code. Falls back to the plain URL if loop.js is absent.
  const text = (typeof window !== 'undefined' && window.GWLoop && window.GWLoop.shareText)
    ? window.GWLoop.shareText(s)
    : `My last 90 days in code: ${s.commits} commits, ${s.repoCount} repos, ${s.activeDays} active days. Get your own 👉 ${CONFIG.siteUrl}`;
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
  funnel('submit');
  generate(input.value);
});

$('tryExample').addEventListener('click', () => {
  input.value = 'gaearon';
  generate('gaearon');
});

document.querySelectorAll('.theme-dot').forEach((dot) => {
  dot.addEventListener('click', () => {
    if (dot.dataset.locked === '1' && !unlocked) {
      // Supporter-only: nudge to the unlock box, don't switch theme.
      dot.classList.remove('bump');
      void dot.offsetWidth; // reflow to restart animation
      dot.classList.add('bump');
      const box = $('unlockBox');
      if (box) {
        box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        box.classList.add('highlight');
        setTimeout(() => box.classList.remove('highlight'), 1600);
      }
      funnel('locked-theme-click');
      return;
    }
    document.querySelectorAll('.theme-dot').forEach((d) => d.classList.remove('active'));
    dot.classList.add('active');
    currentTheme = dot.dataset.theme;
    if (lastStats) drawCard(lastStats);
  });
});

$('downloadBtn').addEventListener('click', () => downloadCard());
$('shareBtn').addEventListener('click', shareText);

// --- Unlock flow: zero-touch for the founder ---
// Step 1: open PayPal.Me with amount pre-filled.
$('unlockBtn').addEventListener('click', () => {
  // WTP: measure PayPal-link hesitation (open-then-return = friction signal)
  try { if (window.GW_WTP) window.GW_WTP.recordPayPalOpen(); } catch (e) {}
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
  funnel('pay-confirm');
  // WTP: close the dwell loop (pay-confirm is the only real conversion signal)
  try { if (window.GW_WTP) window.GW_WTP.recordPayConfirm(); } catch (e) {}

  // Read custom signature and persist it.
  const sigInput = $('signatureInput');
  customSignature = sigInput ? sigInput.value.trim().slice(0, 24) : '';
  try { localStorage.setItem('gw_signature', customSignature); } catch (e) {}
  if (lastStats) lastStats.customTagline = '';

  // Reveal supporter-only themes.
  document.querySelectorAll('.theme-dot.theme-locked').forEach((d) => {
    d.classList.remove('theme-locked');
    d.classList.add('unlocked');
    d.removeAttribute('data-locked');
  });
  const upsell = $('themeUpsell');
  if (upsell) upsell.textContent = 'Supporter themes unlocked ✦';

  const el = $('codeStatus');
  if (el) {
    el.textContent = 'Unlocked! Watermark removed. Switching theme or regenerating keeps it off.';
    el.className = 'code-status ok';
  }
  const toast = $('upgradeToast');
  if (toast) toast.hidden = true;
  if (lastStats) drawCard(lastStats);

  // Celebration overlay.
  const overlay = $('thanksOverlay');
  if (overlay) overlay.hidden = false;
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

// --- Upgrade toast actions ---
if ($('toastUpgrade')) {
  $('toastUpgrade').addEventListener('click', () => {
    const toast = $('upgradeToast');
    if (toast) toast.hidden = true;
    const box = $('unlockBox');
    if (box) {
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      box.classList.add('highlight');
      setTimeout(() => box.classList.remove('highlight'), 1600);
    }
    funnel('toast-upgrade');
  });
}
if ($('toastDismiss')) {
  $('toastDismiss').addEventListener('click', () => {
    const toast = $('upgradeToast');
    if (toast) toast.hidden = true;
  });
}

// --- Post-payment overlay actions ---
if ($('thanksDownload')) {
  $('thanksDownload').addEventListener('click', () => {
    const overlay = $('thanksOverlay');
    if (overlay) overlay.hidden = true;
    downloadCard(true); // 2× clean export
  });
}
if ($('thanksClose')) {
  $('thanksClose').addEventListener('click', () => {
    const overlay = $('thanksOverlay');
    if (overlay) overlay.hidden = true;
  });
}

// --- Make another card ---
if ($('makeAnotherBtn')) {
  $('makeAnotherBtn').addEventListener('click', () => {
    resultEl.hidden = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => input.focus(), 300);
  });
}

// --- Pay button funnel ---
const unlockBtnEl = $('unlockBtn');
if (unlockBtnEl) {
  unlockBtnEl.addEventListener('click', () => funnel('pay-click'));
}

// --- Restore unlock state + signature across reloads on this device ---
try {
  if (localStorage.getItem('gw_unlocked') === '1') {
    unlocked = true;
    customSignature = localStorage.getItem('gw_signature') || '';
    document.querySelectorAll('.theme-dot.theme-locked').forEach((d) => {
      d.classList.remove('theme-locked');
      d.classList.add('unlocked');
      d.removeAttribute('data-locked');
    });
    const upsell = $('themeUpsell');
    if (upsell) upsell.textContent = 'Supporter themes unlocked ✦';
    const sigInput = $('signatureInput');
    if (sigInput) sigInput.value = customSignature;
  }
} catch (e) {}

funnel('view');

/* ============================================================
 * GitWrapped — TEAM CARD (GW-063)
 * 100% client-side. No backend. No data stored.
 *
 * Reads only public GitHub REST API endpoints:
 *   GET /orgs/{org}           -> { avatar_url, public_repos, name, ... }
 *   GET /orgs/{org}/members   -> JSON ARRAY of members: [{ login, ... }, ...]
 *   GET /search/commits?q=... -> { total_count, ... }  (per-member commits)
 *
 * Commit counts deliberately use the Search API total_count (same source as
 * the personal card), NOT PushEvent payloads — push events can silently drop
 * or omit the commits field, which makes them unreliable for counting.
 * ============================================================ */
'use strict';

/* ---------- Attribution seal (coupling layer, mirrors js/watermark.js) ----------
 * The authoritative, frozen copy is loaded from js/watermark.js before this
 * file. This inline fallback keeps attribution intact if that file is removed.
 */
const GW_SIG_FALLBACK = Object.freeze({
  seal: 'C820C41EF75F3212',
  marker: 'GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT',
  project: 'GitWrapped', author: 'Fnhiq23', license: 'MIT', year: 2026,
});
const GW_SIG = (typeof window !== 'undefined' && window.GW_SIG) ? window.GW_SIG : GW_SIG_FALLBACK;

/* ---------- Config ---------- */
const CONFIG = {
  paymentUrl: 'https://www.paypal.me/fnhiq23/49USD',
  supporterCodes: ['TEAM-GW-2026', 'GITWRAP-TEAM'],
  siteUrl: (typeof location !== 'undefined' &&
             (location.hostname === 'localhost' || location.hostname === '127.0.0.1'))
    ? 'gitwrapped.dev'
    : (typeof location !== 'undefined' ? location.host.replace(/^www\./, '') : 'gitwrapped.dev'),
  apiBase: 'https://api.github.com',
  windowDays: 90,
  maxMemberPages: 5,        // 5 × 100 = up to 500 public members
  perPage: 100,
  // Unauthenticated Search API allows ~10 requests/minute. We stay at or below
  // that and say so out loud on the page + card instead of pretending it is a
  // complete employee ranking.
  maxMembersToScore: 10,
  searchDelayMs: 800,
};

/* ---------- Themes (shared with the personal card) ---------- */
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
  holo: {
    bg: '#160a2e', bg2: '#062231',
    c1: '#a6ff00', c2: '#00f0ff', c3: '#ff6bff',
    text: '#ffffff', dim: 'rgba(255,255,255,0.7)',
  },
  obsidian: {
    bg: '#05070a', bg2: '#11141b',
    c1: '#f5d90a', c2: '#ffffff', c3: '#8a8f98',
    text: '#ffffff', dim: 'rgba(255,255,255,0.55)',
  },
};

/* ---------- State ---------- */
let currentTheme = 'aurora';
let unlocked = false;
let lastStats = null;
let lastAvatar = null;
let ctx = null;

/* ---------- Helpers ---------- */
function $(id) {
  return typeof document !== 'undefined' ? document.getElementById(id) : null;
}

function setStatus(msg, kind) {
  const el = $('status');
  if (!el) return;
  el.textContent = msg || '';
  el.className = 'status' + (kind ? ' ' + kind : '');
}

function sanitizeOrg(raw) {
  return (raw || '').trim().replace(/^@/, '').replace(/[^a-zA-Z0-9-]/g, '').slice(0, 39);
}

function isValidOrg(name) {
  return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(name);
}

function sinceDate(days) {
  return new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/* ---------- Data layer ---------- */
async function ghFetch(url) {
  const res = await fetch(url, {
    headers: {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });
  if (res.status === 404) throw new Error('ORG_NOT_FOUND');
  if (res.status === 403 || res.status === 429) throw new Error('RATE_LIMIT');
  if (!res.ok) throw new Error('API_ERROR');
  return res.json();
}

// 1) Organisation profile — avatar_url is used as the team logo on the card.
async function fetchOrg(org) {
  return ghFetch(`${CONFIG.apiBase}/orgs/${encodeURIComponent(org)}`);
}

// 2) Members — the endpoint returns a JSON ARRAY. Take each member's `login`.
//    Note: for unauthenticated callers GitHub only returns PUBLIC members.
//    That is expected and is labelled honestly in the UI/card.
async function fetchPublicMembers(org) {
  const logins = [];
  const seen = new Set();
  for (let page = 1; page <= CONFIG.maxMemberPages; page++) {
    const url = `${CONFIG.apiBase}/orgs/${encodeURIComponent(org)}/members?per_page=${CONFIG.perPage}&page=${page}`;
    const data = await ghFetch(url);
    if (!Array.isArray(data)) break;           // defensive: spec says array
    for (const member of data) {
      if (member && typeof member.login === 'string' && !seen.has(member.login)) {
        seen.add(member.login);
        logins.push(member.login);
      }
    }
    if (data.length < CONFIG.perPage) break;
    if (page < CONFIG.maxMemberPages) await sleep(120);
  }
  return logins;
}

// 3) Per-member commit count. total_count is the real number — we only need
//    one item, so per_page=1 keeps the response tiny.
async function fetchCommitCount(login, since) {
  const query = encodeURIComponent(`author:${login} committer-date:>=${since}`);
  const url = `${CONFIG.apiBase}/search/commits?q=${query}&per_page=1`;
  const data = await ghFetch(url);
  return data.total_count || 0;
}

function loadAvatar(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(null); return; }
    const img = new Image();
    img.crossOrigin = 'anonymous';  // keeps the exported PNG origin-clean
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

async function buildTeamStats(org, orgData, logins, avatar) {
  const since = sinceDate(CONFIG.windowDays);
  const scored = [];
  let rateLimited = false;

  const limit = Math.min(logins.length, CONFIG.maxMembersToScore);
  for (let i = 0; i < limit; i++) {
    const login = logins[i];
    try {
      const commits = await fetchCommitCount(login, since);
      scored.push({ login, commits });
    } catch (err) {
      if (err && err.message === 'RATE_LIMIT') { rateLimited = true; break; }
      scored.push({ login, commits: null });
    }
    if (i < limit - 1) await sleep(CONFIG.searchDelayMs);
  }

  // Unknown (errored) members count as 0 but stay in the list with a dash.
  const known = scored.filter((m) => typeof m.commits === 'number');
  const totalCommits = known.reduce((sum, m) => sum + m.commits, 0);
  const ranked = [...scored].sort((a, b) => (b.commits || 0) - (a.commits || 0));

  return {
    org,
    displayName: orgData.name || org,
    avatarUrl: orgData.avatar_url || '',
    publicRepos: orgData.public_repos || 0,
    memberCount: logins.length,          // public members visible to us
    scoredCount: known.length,
    capped: logins.length > CONFIG.maxMembersToScore,
    rateLimited,
    totalCommits,
    activeMembers: known.filter((m) => m.commits > 0).length,
    topContributors: ranked.filter((m) => m.commits > 0).slice(0, 4),
    since,
    windowDays: CONFIG.windowDays,
    avatar,
  };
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

function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function fitFont(c, text, maxWidth, startSize, minSize, weight) {
  let size = startSize;
  c.font = `${weight} ${size}px -apple-system, "Segoe UI", Roboto, sans-serif`;
  while (c.measureText(text).width > maxWidth && size > minSize) {
    size -= 4;
    c.font = `${weight} ${size}px -apple-system, "Segoe UI", Roboto, sans-serif`;
  }
}

function wrapText(c, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text).split(' ');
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

function drawTeamCard(stats, targetCanvas, targetCtx, scale) {
  const t = THEMES[currentTheme];
  const sc = scale || 1;
  const c = targetCtx || ctx;
  if (!c) return;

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
  c.fillText('GITWRAPPED / TEAM', 72, 96);
  c.fillStyle = t.dim;
  c.font = '600 22px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.textAlign = 'right';
  c.fillText(`LAST ${stats.windowDays} DAYS`, W - 72, 96);
  c.textAlign = 'left';

  // Team logo (org avatar_url), with initials fallback
  const cx = 134, cy = 196, r = 62;
  c.save();
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.closePath();
  c.clip();
  if (stats.avatar && stats.avatar.complete && stats.avatar.naturalWidth > 0) {
    // Cover-fit the square avatar inside the circle.
    const im = stats.avatar;
    const side = Math.min(im.naturalWidth, im.naturalHeight);
    const sx = (im.naturalWidth - side) / 2;
    const sy = (im.naturalHeight - side) / 2;
    c.drawImage(im, sx, sy, side, side, cx - r, cy - r, r * 2, r * 2);
  } else {
    const g = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    g.addColorStop(0, t.c3);
    g.addColorStop(1, t.c2);
    c.fillStyle = g;
    c.fillRect(cx - r, cy - r, r * 2, r * 2);
    c.fillStyle = t.text;
    c.font = '800 46px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.textAlign = 'center';
    c.fillText(stats.displayName.slice(0, 2).toUpperCase(), cx, cy + 16);
    c.textAlign = 'left';
  }
  c.restore();
  c.strokeStyle = hexA(t.c1, 0.7);
  c.lineWidth = 3;
  c.beginPath();
  c.arc(cx, cy, r, 0, Math.PI * 2);
  c.stroke();

  // Org name + honest member count
  c.fillStyle = t.text;
  fitFont(c, stats.displayName, 760, 44, 28, '800');
  c.fillText(stats.displayName, 224, 188);
  c.fillStyle = t.dim;
  c.font = '600 22px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText(`@${stats.org}  ·  ${stats.memberCount} public members`, 224, 230);

  // Divider
  c.fillStyle = hexA(t.c3, 0.5);
  c.fillRect(72, 272, W - 144, 2);

  // Hero number
  c.fillStyle = t.dim;
  c.font = '600 26px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('COMMITS SHIPPED', 72, 332);

  const numberText = String(stats.totalCommits);
  fitFont(c, numberText, 720, 176, 90, '900');
  const numGradient = c.createLinearGradient(72, 350, 620, 540);
  numGradient.addColorStop(0, t.c1);
  numGradient.addColorStop(1, t.c2);
  c.fillStyle = numGradient;
  c.fillText(numberText, 64, 520);

  // Tagline
  c.fillStyle = t.text;
  c.font = '500 28px -apple-system, "Segoe UI", Roboto, sans-serif';
  const tagline = stats.totalCommits === 0
    ? 'A quiet window — the calm before the next release.'
    : `${stats.activeMembers} contributor${stats.activeMembers === 1 ? '' : 's'} shipping together.`;
  wrapText(c, tagline, 72, 580, W - 144, 40, 2);

  // Stat cards (2x2)
  const cards = [
    { label: 'PUBLIC MEMBERS', value: String(stats.memberCount) },
    { label: 'ACTIVE MEMBERS', value: String(stats.activeMembers) },
    { label: 'PUBLIC REPOS', value: String(stats.publicRepos) },
    { label: 'WINDOW', value: `${stats.windowDays}d` },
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
    fitFont(c, card.value, cardW - 52, 56, 28, '800');
    c.fillText(card.value, x + 26, y + 76);
    c.fillStyle = t.dim;
    c.font = '600 20px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(card.label, x + 26, y + 116);
  });

  // Top contributors
  c.fillStyle = t.dim;
  c.font = '600 20px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText('TOP CONTRIBUTORS (PUBLIC SAMPLE)', 72, 1010);

  if (!stats.topContributors.length) {
    c.fillStyle = t.text;
    c.font = '600 26px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText('No public commits in this window.', 72, 1056);
  }
  stats.topContributors.forEach((member, i) => {
    const y = 1054 + i * 46;
    c.fillStyle = i === 0 ? t.c1 : t.text;
    c.font = '700 28px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(`${i + 1}.  ${member.login}`, 72, y);
    c.fillStyle = t.dim;
    c.textAlign = 'right';
    c.font = '600 24px -apple-system, "Segoe UI", Roboto, sans-serif';
    c.fillText(`${member.commits} commits`, W - 72, y);
    c.textAlign = 'left';
  });

  // Footer — honest about the sample + attribution
  c.fillStyle = 'rgba(255,255,255,0.12)';
  c.fillRect(72, H - 132, W - 144, 1);

  c.fillStyle = t.dim;
  c.font = '600 20px -apple-system, "Segoe UI", Roboto, sans-serif';
  c.fillText(`Public-member sample · Made with ${GW_SIG.project}`, 72, H - 88);
  c.textAlign = 'right';
  c.fillStyle = t.c2;
  c.fillText(CONFIG.siteUrl, W - 72, H - 88);
  c.textAlign = 'left';

  if (!unlocked) {
    // Watermark: diagonal repeated text — clearly an unfinished preview.
    c.save();
    c.globalAlpha = 0.13;
    c.fillStyle = '#ffffff';
    c.font = '700 34px -apple-system, "Segoe UI", Roboto, sans-serif';
    for (let y = 120; y < H; y += 150) {
      for (let x = -200; x < W + 200; x += 420) {
        c.fillText(GW_SIG.project.toUpperCase() + ' · TEAM PREVIEW', x, y);
      }
    }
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

/* ---------- Render ---------- */
function render() {
  if (!lastStats) return;
  const canvas = $('cardCanvas');
  if (!canvas || !ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawTeamCard(lastStats, canvas, ctx, 1);

  const set = (id, value) => { const el = $(id); if (el) el.textContent = value; };
  set('miniCommits', lastStats.totalCommits.toLocaleString());
  set('miniMembers', lastStats.activeMembers);
  set('miniContributors', lastStats.scoredCount);
  set('miniRepos', lastStats.publicRepos);
}

/* ---------- Actions ---------- */
async function generate(orgInput) {
  const org = sanitizeOrg(orgInput);
  if (!isValidOrg(org)) {
    setStatus('Enter a valid GitHub organization name (letters, numbers, hyphens).', 'error');
    return;
  }

  const btn = $('generateBtn');
  if (btn) btn.disabled = true;
  setStatus('Loading organization…');

  try {
    const orgData = await fetchOrg(org);
    setStatus('Reading public members…');
    const [logins, avatar] = await Promise.all([
      fetchPublicMembers(org),
      loadAvatar(orgData.avatar_url),
    ]);
    setStatus(`Counting commits for up to ${Math.min(logins.length, CONFIG.maxMembersToScore)} public members…`);

    const stats = await buildTeamStats(org, orgData, logins, avatar);
    lastStats = stats;
    lastAvatar = avatar;

    render();
    const result = $('result');
    if (result) result.hidden = false;

    if (stats.rateLimited) {
      setStatus('GitHub Search rate limit reached — showing a partial, clearly-labelled sample. Try again in a minute.', 'error');
    } else if (stats.memberCount === 0) {
      setStatus('No public members are visible for this organization. A blank card was still generated.', 'ok');
    } else {
      setStatus(`Done — ${stats.memberCount} public member(s) seen.`, 'ok');
    }
    if (result) result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (err) {
    const code = err && err.message;
    if (code === 'ORG_NOT_FOUND') {
      setStatus('Organization not found. Check the name and try again.', 'error');
    } else if (code === 'RATE_LIMIT') {
      setStatus('GitHub API rate limit reached. Please wait a minute and try again.', 'error');
    } else {
      setStatus('Could not generate the card. Check your connection and try again.', 'error');
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function downloadPng() {
  if (!lastStats) return;
  let dataUrl;
  if (unlocked) {
    // 2× high-res export for supporters.
    const hi = document.createElement('canvas');
    hi.width = 2160;
    hi.height = 2700;
    drawTeamCard(lastStats, hi, hi.getContext('2d'), 2);
    dataUrl = hi.toDataURL('image/png');
  } else {
    const canvas = $('cardCanvas');
    dataUrl = canvas ? canvas.toDataURL('image/png') : '';
  }
  if (!dataUrl) return;
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `gitwrapped-team-${lastStats.org}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

async function shareText() {
  if (!lastStats) return;
  const s = lastStats;
  const text = `Our team wrapped the last ${s.windowDays} days on GitHub: ${s.totalCommits.toLocaleString()} commits across ${s.activeMembers} active public members. Made with ${GW_SIG.project}.`;
  try {
    await navigator.clipboard.writeText(text);
    setStatus('Share text copied to clipboard.', 'ok');
  } catch (e) {
    setStatus(text, 'ok');
  }
}

function applyUnlock() {
  unlocked = true;
  render();
  const box = $('confirmMsg');
  if (box) box.hidden = false;
  setStatus('Clean card unlocked — 2× export enabled.', 'ok');
}

function bindEvents() {
  const form = $('wrapForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      generate($('orgInput') ? $('orgInput').value : '');
    });
  }

  const tryExample = $('tryExample');
  if (tryExample) {
    tryExample.addEventListener('click', () => {
      if ($('orgInput')) $('orgInput').value = 'vercel';
      generate('vercel');
    });
  }

  const themeRow = $('themeRow');
  if (themeRow) {
    themeRow.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-theme]');
      if (!dot || dot.dataset.locked === '1') {
        if (dot && dot.dataset.locked === '1') {
          setStatus('Holo & Obsidian are supporter-only themes ($49 team license).', 'error');
        }
        return;
      }
      themeRow.querySelectorAll('[data-theme]').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      currentTheme = dot.dataset.theme;
      render();
    });
  }

  const downloadBtn = $('downloadBtn');
  if (downloadBtn) downloadBtn.addEventListener('click', downloadPng);

  const shareBtn = $('shareBtn');
  if (shareBtn) shareBtn.addEventListener('click', shareText);

  const makeAnother = $('makeAnotherBtn');
  if (makeAnother) {
    makeAnother.addEventListener('click', () => {
      const result = $('result');
      if (result) result.hidden = true;
      if ($('orgInput')) $('orgInput').value = '';
      setStatus('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const unlockBtn = $('unlockBtn');
  if (unlockBtn) {
    unlockBtn.addEventListener('click', () => {
      window.open(CONFIG.paymentUrl, '_blank', 'noopener');
      const paid = $('confirmPaidBtn');
      if (paid) paid.hidden = false;
      const hint = $('confirmMsg');
      if (hint) hint.hidden = false;
    });
  }

  const confirmPaid = $('confirmPaidBtn');
  if (confirmPaid) confirmPaid.addEventListener('click', applyUnlock);

  const applyCode = $('applyCodeBtn');
  if (applyCode) {
    applyCode.addEventListener('click', () => {
      const value = ($('codeInput') ? $('codeInput').value : '').trim().toUpperCase();
      if (CONFIG.supporterCodes.includes(value)) applyUnlock();
      else setStatus('That supporter code was not recognised.', 'error');
    });
  }
}

function init() {
  const canvas = $('cardCanvas');
  if (canvas) ctx = canvas.getContext('2d');
  bindEvents();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

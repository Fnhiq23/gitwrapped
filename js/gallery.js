/*
 * GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
 * Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
 * Removing this marker is a license violation and is caught by verification.
 */
/* ============================================================
 * GitWrapped — Community gallery.
 * All cards are drawn locally with Canvas. No external images,
 * no network requests, no data stored.
 * ============================================================ */

'use strict';

/* ---------- Themes (kept in sync with the generator) ---------- */
const THEMES = {
  aurora: { bg: '#0b1020', bg2: '#101a33', c1: '#00f5a0', c2: '#00d9f5', c3: '#7c5cff' },
  cyber: { bg: '#160424', bg2: '#26063a', c1: '#ff2e97', c2: '#7b2fff', c3: '#00e0ff' },
  sunset: { bg: '#1a0a06', bg2: '#2a1008', c1: '#ff8a00', c2: '#ff2e63', c3: '#ffd166' },
  mono: { bg: '#0d0f14', bg2: '#181b23', c1: '#e5e7eb', c2: '#9ca3af', c3: '#ffffff' },
};

/* ---------- Example cards ---------- */
const SAMPLES = [
  {
    username: 'gaearon', commits: 312, repos: 18, days: 84, streak: 21,
    covered: '2026-11-24', theme: 'aurora',
    tagline: 'Absolute machine. The commit graph fears you.',
    topRepos: [['react', 142], ['next.js', 63], ['overreacted', 29]],
  },
  {
    username: 'sindresorhus', commits: 486, repos: 34, days: 89, streak: 38,
    covered: '2026-11-27', theme: 'cyber',
    tagline: 'Serious builder energy. Shipped like clockwork.',
    topRepos: [['awesome', 121], ['p-map', 88], ['ora', 47]],
  },
  {
    username: 'kentcdodds', commits: 158, repos: 12, days: 71, streak: 14,
    covered: '2026-11-20', theme: 'sunset',
    tagline: 'Steady hands, steady commits.',
    topRepos: [['epic-react', 56], ['testing-library', 41], ['remix', 22]],
  },
  {
    username: 'dan_abramov', commits: 94, repos: 9, days: 52, streak: 11,
    covered: '2026-11-18', theme: 'mono',
    tagline: 'Small steps, real progress.',
    topRepos: [['react', 38], ['react-dom', 25], ['blog', 14]],
  },
  {
    username: 'yyx990803', commits: 267, repos: 21, days: 80, streak: 26,
    covered: '2026-11-26', theme: 'aurora',
    tagline: 'Serious builder energy. Shipped like clockwork.',
    topRepos: [['vue', 133], ['vite', 71], ['vue-router', 30]],
  },
  {
    username: 'tj', commits: 73, repos: 15, days: 44, streak: 9,
    covered: '2026-11-12', theme: 'cyber',
    tagline: 'Steady hands, steady commits.',
    topRepos: [['koa', 28], ['commander', 19], ['superagent', 11]],
  },
  {
    username: 'sarah_edo', commits: 41, repos: 7, days: 33, streak: 7,
    covered: '2026-11-09', theme: 'sunset',
    tagline: 'Small steps, real progress.',
    topRepos: [['egghead', 18], ['react-challenges', 12], ['blog', 6]],
  },
  {
    username: 'addyosmani', commits: 129, repos: 11, days: 61, streak: 16,
    covered: '2026-11-22', theme: 'mono',
    tagline: 'Steady hands, steady commits.',
    topRepos: [['web.dev', 49], ['lighthouse', 37], ['image-min', 18]],
  },
];

/* ---------- Canvas helpers ---------- */
function hexA(hex, alpha) {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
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

function renderCard(canvas, s) {
  const t = THEMES[s.theme] || THEMES.aurora;
  const c = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const font = '-apple-system, "Segoe UI", Roboto, sans-serif';

  c.textAlign = 'left';
  c.textBaseline = 'alphabetic';

  // Background gradient
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, t.bg);
  bg.addColorStop(1, t.bg2);
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // Ambient light blobs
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
  for (let x = 0; x <= W; x += 60) {
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke();
  }
  for (let y = 0; y <= H; y += 60) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  }

  // Header
  c.fillStyle = t.c1;
  c.font = '800 26px ' + font;
  c.fillText('GITWRAPPED', 72, 96);

  c.fillStyle = 'rgba(255,255,255,0.62)';
  c.font = '600 22px ' + font;
  c.textAlign = 'right';
  c.fillText('LAST 90 DAYS', W - 72, 96);
  c.textAlign = 'left';

  // Username
  c.fillStyle = '#ffffff';
  c.font = '800 40px ' + font;
  c.fillText('@' + s.username, 72, 184);

  // Divider
  c.fillStyle = hexA(t.c3, 0.5);
  c.fillRect(72, 212, W - 144, 2);

  // Hero number
  c.fillStyle = 'rgba(255,255,255,0.62)';
  c.font = '600 26px ' + font;
  c.fillText('COMMITS SHIPPED', 72, 290);

  const numGradient = c.createLinearGradient(72, 320, 620, 500);
  numGradient.addColorStop(0, t.c1);
  numGradient.addColorStop(1, t.c2);
  c.fillStyle = numGradient;
  c.font = '900 200px ' + font;
  c.fillText(String(s.commits), 64, 500);

  // Tagline
  c.fillStyle = '#ffffff';
  c.font = '500 30px ' + font;
  wrapText(c, s.tagline, 72, 560, W - 144, 44, 3);

  // 2x2 stat cards
  const cards = [
    { label: 'REPOS TOUCHED', value: String(s.repos) },
    { label: 'ACTIVE DAYS', value: String(s.days) },
    { label: 'BEST STREAK', value: s.streak + 'd' },
    { label: 'DAYS COVERED', value: s.covered.slice(5).replace('-', '/') },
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

    c.fillStyle = '#ffffff';
    c.font = '800 56px ' + font;
    c.fillText(card.value, x + 26, y + 76);

    c.fillStyle = 'rgba(255,255,255,0.62)';
    c.font = '600 20px ' + font;
    c.fillText(card.label, x + 26, y + 116);
  });

  // Top repos
  c.fillStyle = 'rgba(255,255,255,0.62)';
  c.font = '600 20px ' + font;
  c.fillText('TOP REPOS', 72, 1002);

  s.topRepos.forEach((repo, i) => {
    const y = 1046 + i * 46;
    c.fillStyle = i === 0 ? t.c1 : '#ffffff';
    c.font = '700 28px ' + font;
    c.fillText((i + 1) + '.  ' + repo[0], 72, y);
    c.fillStyle = 'rgba(255,255,255,0.62)';
    c.textAlign = 'right';
    c.font = '600 24px ' + font;
    c.fillText(repo[1] + ' commits', W - 72, y);
    c.textAlign = 'left';
  });

  // Footer
  c.fillStyle = 'rgba(255,255,255,0.12)';
  c.fillRect(72, H - 132, W - 144, 1);

  c.fillStyle = 'rgba(255,255,255,0.62)';
  c.font = '600 24px ' + font;
  c.fillText('Made with GitWrapped', 72, H - 88);

  c.textAlign = 'right';
  c.fillStyle = t.c2;
  c.fillText('gitwrapped.dev', W - 72, H - 88);
  c.textAlign = 'left';

  // Watermark
  c.save();
  c.globalAlpha = 0.07;
  c.fillStyle = '#ffffff';
  c.font = '700 34px ' + font;
  for (let y = 120; y < H; y += 150) {
    for (let x = -200; x < W + 200; x += 420) {
      c.fillText('GITWRAPPED · PREVIEW', x, y);
    }
  }
  c.restore();
}

/* ---------- DOM building ---------- */
function downloadCanvas(canvas, username) {
  const link = document.createElement('a');
  link.download = 'gitwrapped-' + username + '.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function buildCard(sample) {
  const card = document.createElement('div');
  card.className = 'gallery-card';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', 'Preview @' + sample.username + ' card');

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  renderCard(canvas, sample);
  card.appendChild(canvas);

  const foot = document.createElement('div');
  foot.className = 'gallery-card-foot';

  const meta = document.createElement('div');
  const user = document.createElement('div');
  user.className = 'gallery-card-user';
  user.textContent = '@' + sample.username;
  const tag = document.createElement('div');
  tag.className = 'gallery-card-tag';
  tag.textContent = sample.commits + ' commits · ' + sample.theme;
  meta.appendChild(user);
  meta.appendChild(tag);

  const dl = document.createElement('button');
  dl.type = 'button';
  dl.className = 'card-download';
  dl.textContent = 'Download';
  dl.addEventListener('click', (e) => {
    e.stopPropagation();
    downloadCanvas(canvas, sample.username);
  });

  foot.appendChild(meta);
  foot.appendChild(dl);
  card.appendChild(foot);

  card.addEventListener('click', () => openLightbox(sample));
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(sample);
    }
  });

  return card;
}

/* ---------- Lightbox ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxCanvas = document.getElementById('lightboxCanvas');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDl = document.getElementById('lightboxDownload');
let activeSample = null;

function openLightbox(sample) {
  activeSample = sample;
  renderCard(lightboxCanvas, sample);
  lightboxTitle.textContent = '@' + sample.username + ' · ' + sample.commits + ' commits';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  activeSample = null;
  document.body.style.overflow = '';
}

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightboxDl.addEventListener('click', () => {
  if (activeSample) downloadCanvas(lightboxCanvas, activeSample.username);
});
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

/* ---------- Init ---------- */
const grid = document.getElementById('galleryGrid');
SAMPLES.forEach((sample) => grid.appendChild(buildCard(sample)));

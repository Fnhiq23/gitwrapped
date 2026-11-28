/*
 * GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
 * Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
 * Removing this marker is a license violation and is caught by verification.
 * ============================================================
 * GW-2026-050-CFG · GitWrapped 裂变引擎（loop.js）
 * 100% client-side. No backend, no database, no login, no network, no upload.
 * All state lives in the visitor's own localStorage. See archive/DEV-50-loop.md.
 * ============================================================
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';
  var SIG = 'GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT';
  var DEFAULT_SITE = 'https://fnhiq23.github.io/gitwrapped/';

  // Own namespace only. Never write gw_source / gw_funnel / gw_visits /
  // gw_signature — those belong to app.js. gw_unlocked is READ ONLY (paid gate).
  var K = Object.freeze({
    CODE: 'gw_loop_code',
    PARENT: 'gw_loop_parent',
    CHAIN: 'gw_loop_chain',
    VISITS: 'gw_loop_visits',
    EVENTS: 'gw_loop_events',
    STATS: 'gw_loop_stats',
    CARD_AT: 'gw_loop_card_at',
    BADGES: 'gw_loop_badges',
    REWARDS: 'gw_loop_rewards',
    PROOFS: 'gw_loop_proofs'
  });
  var PAID_KEY = 'gw_unlocked'; // compatibility: read only, never written here

  var ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I/O/0/1 confusion
  var CODE_RE = /^GW-[A-HJ-NP-Z2-9]{5}$/;
  var mem = {}; // graceful fallback when localStorage is unavailable (private mode / Node)

  /* ---------- storage ---------- */
  function lsGet(k) {
    try {
      if (root.localStorage) {
        var v = root.localStorage.getItem(k);
        if (v !== null) return v;
      }
    } catch (e) { /* private mode: fall through to memory */ }
    return mem[k] === undefined ? null : mem[k];
  }

  function lsSet(k, v) {
    var s = String(v);
    mem[k] = s;
    try {
      if (root.localStorage) { root.localStorage.setItem(k, s); return true; }
    } catch (e) { /* stay in memory */ }
    return false;
  }

  function lsDel(k) {
    delete mem[k];
    try { if (root.localStorage) root.localStorage.removeItem(k); } catch (e) {}
  }

  function getJSON(k, fb) {
    var s = lsGet(k);
    if (!s) return fb;
    try { return JSON.parse(s); } catch (e) { return fb; }
  }

  function setJSON(k, v) { return lsSet(k, JSON.stringify(v)); }

  function num(v) {
    var n = parseInt(v, 10);
    return isFinite(n) && n > 0 ? n : 0;
  }

  /* ---------- small helpers ---------- */
  function randomChars(n) {
    var out = '', i, buf;
    try {
      if (root.crypto && root.crypto.getRandomValues) {
        buf = new Uint32Array(n);
        root.crypto.getRandomValues(buf);
        for (i = 0; i < n; i++) out += ALPHABET.charAt(buf[i] % ALPHABET.length);
        return out;
      }
    } catch (e) { /* fall through */ }
    for (i = 0; i < n; i++) out += ALPHABET.charAt(Math.floor(Math.random() * ALPHABET.length));
    return out;
  }

  function validCode(c) {
    return typeof c === 'string' && CODE_RE.test(String(c).trim().toUpperCase());
  }

  function cleanCode(c) {
    if (typeof c !== 'string') return '';
    var s = c.trim().toUpperCase();
    return validCode(s) ? s : '';
  }

  function readParamFrom(search, name) {
    try {
      var q = String(search || '');
      var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(q);
      if (!m) return '';
      return decodeURIComponent(m[1].replace(/\+/g, ' '));
    } catch (e) { return ''; }
  }

  function currentSearch() {
    return typeof root.location !== 'undefined' ? (root.location.search || '') : '';
  }

  function escapeHtml(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function b64enc(str) {
    var raw = unescape(encodeURIComponent(String(str)));
    var b = typeof root.btoa === 'function' ? root.btoa(raw) : raw;
    return b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function b64dec(s) {
    var b = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) { b += '='; }
    return decodeURIComponent(escape(typeof root.atob === 'function' ? root.atob(b) : b));
  }

  function hashStr(s) {
    var h = 2166136261, str = String(s);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h.toString(36);
  }

  function pushEvent(type, source) {
    var ev = getJSON(K.EVENTS, []);
    if (!Array.isArray(ev)) ev = [];
    ev.push({ t: String(type).slice(0, 24), s: String(source || '').slice(0, 40), at: Date.now() });
    setJSON(K.EVENTS, ev.slice(-100));
  }

  /* ---------- 1. invitation code ---------- */
  function getCode() {
    var saved = lsGet(K.CODE);
    if (validCode(saved)) return String(saved).trim().toUpperCase();
    var code = 'GW-' + randomChars(5);
    lsSet(K.CODE, code);
    pushEvent('code-created', code);
    return code;
  }

  function appendRef(url, code) {
    var s = String(url || DEFAULT_SITE);
    var hashAt = s.indexOf('#');
    var hash = hashAt >= 0 ? s.slice(hashAt) : '';
    var main = hashAt >= 0 ? s.slice(0, hashAt) : s;
    var qAt = main.indexOf('?');
    var path = qAt >= 0 ? main.slice(0, qAt) : main;
    var query = qAt >= 0 ? main.slice(qAt + 1) : '';
    var parts = [];
    query.split('&').forEach(function (p) {
      if (p && !/^ref=/i.test(p)) parts.push(p);
    });
    parts.push('ref=' + encodeURIComponent(code));
    return path + '?' + parts.join('&') + hash;
  }

  // base defaults to the current URL; shareText() passes DEFAULT_SITE explicitly.
  function getInviteUrl(base) {
    return appendRef(base || (typeof root.location !== 'undefined' ? root.location.href : DEFAULT_SITE), getCode());
  }

  /* ---------- 2. fission counting (honest local approximation) ----------
   * A referred visitor can only write to THIS device. Cross-device writeback
   * is impossible without a server, so the inviter counts invites by importing
   * proof strings the visitor sends back (addInviteProof). No auto credit.
   */
  function recordVisit(search) {
    var q = typeof search === 'string' ? search : currentSearch();
    var ref = cleanCode(readParamFrom(q, 'ref'));
    if (!ref) return { recorded: false, reason: 'no-ref' };

    var me = getCode();
    if (ref === me) return { recorded: false, reason: 'self', code: ref };

    var visits = getJSON(K.VISITS, []);
    if (!Array.isArray(visits)) visits = [];
    var day = new Date().toISOString().slice(0, 10);
    var key = ref + '|' + day;
    var seen = false;
    for (var i = 0; i < visits.length; i++) {
      if (visits[i] && visits[i].key === key) { seen = true; break; }
    }
    if (!seen) {
      visits.push({ key: key, code: ref, at: Date.now() });
      setJSON(K.VISITS, visits.slice(-100));
    }

    var parent = lsGet(K.PARENT) || '';
    if (!parent) lsSet(K.PARENT, ref); // first inviter wins, never overwritten

    var chainRaw = readParamFrom(q, 'chain'); // optional multi-level: ?chain=GW-A,GW-B
    if (chainRaw) {
      var chain = chainRaw.split(',').map(cleanCode).filter(function (c) { return !!c; }).slice(0, 8);
      if (chain.length) setJSON(K.CHAIN, chain);
    }

    pushEvent('ref-visit', ref);
    return {
      recorded: !seen, code: ref, parent: parent || ref,
      first: !parent, deviceSeenRefs: visits.length
    };
  }

  // A visitor hands this string back to the inviter; the inviter imports it.
  function getProofText() {
    var payload = {
      v: 1,
      code: getCode(),
      parent: lsGet(K.PARENT) || '',
      chain: getJSON(K.CHAIN, []),
      at: Date.now(),
      nonce: randomChars(8)
    };
    return 'GWPROOF:' + b64enc(JSON.stringify(payload));
  }

  function normalizeProof(o, seed) {
    if (!o || typeof o !== 'object') return null;
    // Normalize dashboard.html payloads: rec.source / src rows carry the ref.
    var loop = o.loop && typeof o.loop === 'object' ? o.loop : {};
    var row = (Array.isArray(o.src) && o.src.length && Array.isArray(o.src[0])) ? o.src[0] : null;
    return {
      code: cleanCode(loop.code || o.code || o.sender),
      parent: cleanCode(loop.parent || o.parent || (o.rec && o.rec.source) || o.source || (row && row[0])),
      at: num(loop.at || o.at || (o.rec && o.rec.at) || (row && row[1])) || Date.now(),
      nonce: String(o.nonce || '') || hashStr(seed)
    };
  }

  function decodeProof(blob) {
    if (!blob) return null;
    if (typeof blob === 'object') return normalizeProof(blob, JSON.stringify(blob));
    var s = String(blob).trim();
    var o;
    try {
      if (s.indexOf('GWPROOF:') === 0) {
        o = JSON.parse(b64dec(s.slice(8)));
      } else {
        var at = s.indexOf('#data=');
        if (at >= 0) s = s.slice(at + 6);
        else if (s.slice(0, 6) === '#data=') s = s.slice(6);
        if (s && s.charAt(0) !== '{') s = b64dec(s); // dashboard.html share link
        o = JSON.parse(s);
      }
    } catch (e) { return null; }
    return normalizeProof(o, s);
  }

  // Dashboard-compatible payload that ALSO carries loop fields, so a visitor
  // can hand back either this JSON or getProofText() as an invite receipt.
  function getSharePayload() {
    var parent = lsGet(K.PARENT) || '';
    var at = Date.now();
    return {
      visits: 1,
      unlocked: isPaidUnlocked() ? 1 : 0,
      rec: { source: parent, at: at },
      src: parent ? [[parent, at, '']] : [],
      ev: [],
      loop: { code: getCode(), parent: parent, chain: getJSON(K.CHAIN, []), at: at }
    };
  }

  // Accepts: GWPROOF string | dashboard.html #data= share link | plain JSON.
  function addInviteProof(blob) {
    var me = getCode();
    var o = decodeProof(blob);
    if (!o) return { added: 0, total: getInviteCount(), reason: 'bad-proof' };

    var from = o.code;
    var parent = o.parent;
    var at = o.at;
    var key = o.nonce + '|' + from + '|' + at;

    // Reject self-proofs: your own code can never invite you.
    if (from === me || parent !== me) {
      return { added: 0, total: getInviteCount(), reason: (from === me ? 'self' : 'not-my-code') };
    }

    var proofs = getJSON(K.PROOFS, []);
    if (!Array.isArray(proofs)) proofs = [];
    for (var i = 0; i < proofs.length; i++) {
      if (proofs[i] && proofs[i].key === key) {
        return { added: 0, total: getInviteCount(), reason: 'duplicate' };
      }
    }
    proofs.push({ key: key, from: from, parent: parent, at: at, got: Date.now() });
    setJSON(K.PROOFS, proofs.slice(-200));
    pushEvent('proof-imported', from);
    return { added: 1, total: getInviteCount(), from: from };
  }

  function getInviteCount() {
    var me = getCode();
    var proofs = getJSON(K.PROOFS, []);
    var n = 0;
    if (Array.isArray(proofs)) {
      for (var i = 0; i < proofs.length; i++) {
        if (proofs[i] && cleanCode(proofs[i].parent) === me) n++;
      }
    }
    return n;
  }

  function getDeviceSeenRefs() {
    var v = getJSON(K.VISITS, []);
    return Array.isArray(v) ? v.length : 0;
  }

  /* ---------- 3. badges ---------- */
  var BADGES = Object.freeze([
    { id: 'first-card',   name: 'First Card',    desc: 'Generate your first Wrapped card.', test: function (c) { return c.cardAt > 0; } },
    { id: 'commit-100',   name: 'Century Club',  desc: '100+ commits in the last 90 days.', test: function (c) { return c.commits >= 100; } },
    { id: 'streak-master',name: 'Streak Master', desc: 'A 7-day commit streak.',            test: function (c) { return c.streak >= 7; } },
    { id: 'invite-1',     name: 'First Invite',  desc: 'Bring one builder in.',             test: function (c) { return c.invites >= 1; } },
    { id: 'invite-5',     name: 'Five Invites',  desc: 'Bring five builders in.',           test: function (c) { return c.invites >= 5; } },
    { id: 'invite-10',    name: '10 Invites',    desc: 'Bring ten builders in.',            test: function (c) { return c.invites >= 10; } },
    { id: 'supporter',    name: 'Supporter',     desc: 'Unlocked the clean card.',          test: function (c) { return c.paid; } }
  ]);

  function isPaidUnlocked() {
    try { return root.localStorage && root.localStorage.getItem(PAID_KEY) === '1'; } catch (e) { return false; }
  }

  function recordStats(stats) {
    if (!stats || typeof stats !== 'object') return getJSON(K.STATS, {});
    var s = {
      username: String(stats.username || '').slice(0, 39),
      commits: num(stats.commits),
      repoCount: num(stats.repoCount),
      activeDays: num(stats.activeDays),
      bestStreak: num(stats.bestStreak !== undefined ? stats.bestStreak : stats.streak),
      at: Date.now()
    };
    setJSON(K.STATS, s);
    return s;
  }

  function markCardGenerated() {
    if (!num(lsGet(K.CARD_AT))) lsSet(K.CARD_AT, Date.now());
    return getBadges();
  }

  function getBadges(stats) {
    var s = (stats && typeof stats === 'object') ? stats : getJSON(K.STATS, {});
    var ctx = {
      commits: num(s.commits),
      streak: num(s.bestStreak !== undefined ? s.bestStreak : s.streak),
      invites: getInviteCount(),
      cardAt: num(lsGet(K.CARD_AT)),
      paid: isPaidUnlocked()
    };
    var earned = getJSON(K.BADGES, {});
    if (!earned || typeof earned !== 'object' || Array.isArray(earned)) earned = {};
    var changed = false;
    var out = [];
    for (var i = 0; i < BADGES.length; i++) {
      var b = BADGES[i];
      var passed = false;
      try { passed = !!b.test(ctx); } catch (e) { passed = false; }
      if (passed && !earned[b.id]) { earned[b.id] = Date.now(); changed = true; }
      out.push({ id: b.id, name: b.name, desc: b.desc, earned: !!earned[b.id], at: earned[b.id] || 0 });
    }
    if (changed) setJSON(K.BADGES, earned);
    return out;
  }

  /* ---------- 4. unlock progress (local marks; never touches gw_unlocked) ---------- */
  var REWARDS = Object.freeze([
    { id: 'invite-1',  need: 1,  label: 'First Invite badge' },
    { id: 'invite-5',  need: 5,  label: 'Five Invites badge' },
    { id: 'invite-10', need: 10, label: '10 Invites badge + badge on card' },
    { id: 'advocate',  need: 25, label: 'Builder Advocate perk (wire it in app.js)' }
  ]);

  function getRewards() {
    var marks = getJSON(K.REWARDS, {});
    if (!marks || typeof marks !== 'object' || Array.isArray(marks)) marks = {};
    var invites = getInviteCount();
    var changed = false;
    var out = [];
    for (var i = 0; i < REWARDS.length; i++) {
      var r = REWARDS[i];
      var reached = invites >= r.need;
      if (reached && !marks[r.id]) { marks[r.id] = Date.now(); changed = true; }
      out.push({ id: r.id, need: r.need, label: r.label, reached: !!marks[r.id], eligible: reached });
    }
    if (changed) setJSON(K.REWARDS, marks);
    return out;
  }

  function hasReward(id) {
    var marks = getJSON(K.REWARDS, {});
    return !!(marks && typeof marks === 'object' && marks[id]);
  }

  function getProgress() {
    var invites = getInviteCount();
    var rewards = getRewards();
    var next = null;
    for (var i = 0; i < rewards.length; i++) {
      if (!rewards[i].reached) { next = rewards[i]; break; }
    }
    // Absolute fill toward the next milestone (1/5 -> 20%), never negative.
    var pct = next ? Math.min(100, Math.round((invites / next.need) * 100)) : 100;
    return {
      invites: invites,
      percent: Math.max(0, pct),
      next: next ? { id: next.id, need: next.need, label: next.label } : null,
      remaining: next ? Math.max(0, next.need - invites) : 0,
      rewards: rewards,
      paidUnlocked: isPaidUnlocked(), // read-only compatibility with existing gw_unlocked
      deviceSeenRefs: getDeviceSeenRefs()
    };
  }

  /* ---------- 5. share / dashboard rendering ---------- */
  function shareText(stats) {
    var s = (stats && typeof stats === 'object') ? stats : getJSON(K.STATS, {});
    var bits = [];
    if (num(s.commits)) bits.push(num(s.commits) + ' commits');
    if (num(s.repoCount)) bits.push(num(s.repoCount) + ' repos');
    if (num(s.activeDays)) bits.push(num(s.activeDays) + ' active days');
    var body = bits.length ? bits.join(', ') + '. ' : '';
    return 'My last 90 days in code: ' + body + 'Get your own 👉 ' + getInviteUrl(DEFAULT_SITE);
  }

  function copyText(text, btn) {
    var old = btn ? btn.textContent : '';
    function done(ok) {
      if (btn) {
        btn.textContent = ok ? 'Copied! ✓' : 'Copy failed';
        setTimeout(function () { btn.textContent = old; }, 2000);
      }
    }
    try {
      if (root.navigator && root.navigator.clipboard && root.navigator.clipboard.writeText) {
        root.navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
        return;
      }
    } catch (e) { /* fallback */ }
    fallback();
    function fallback() {
      if (!root.document) { done(false); return; }
      var ta = root.document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      root.document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = !!root.document.execCommand('copy'); } catch (e) {}
      root.document.body.removeChild(ta);
      done(ok);
    }
  }

  function badgesHtml() {
    return getBadges().map(function (b) {
      return '<span class="gw-loop-badge' + (b.earned ? ' is-earned' : '') + '" title="' + escapeHtml(b.desc) + '">' +
        (b.earned ? '✦ ' : '· ') + escapeHtml(b.name) + '</span>';
    }).join('');
  }

  function shareHtml() {
    var code = getCode();
    var url = getInviteUrl(DEFAULT_SITE);
    var p = getProgress();
    var pct = p.percent;
    return '<div class="gw-loop-share" data-gwloop="share">' +
      '<div class="gw-loop-title">Invite a builder <span class="gw-loop-code">' + escapeHtml(code) + '</span></div>' +
      '<div class="gw-loop-url">' + escapeHtml(url) + '</div>' +
      '<div class="gw-loop-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="gw-loop-meta">' + p.invites + ' invite' + (p.invites === 1 ? '' : 's') +
        (p.next ? ' · ' + p.remaining + ' to ' + escapeHtml(p.next.id) : ' · all milestones reached') + '</div>' +
      '<div class="gw-loop-actions">' +
        '<button type="button" data-gwloop-action="copy-link">Copy invite link</button>' +
        '<button type="button" data-gwloop-action="copy-text">Copy share text</button>' +
      '</div>' +
      '<div class="gw-loop-badges">' + badgesHtml() + '</div>' +
      '</div>';
  }

  function dashboardHtml() {
    var code = getCode();
    var url = getInviteUrl(DEFAULT_SITE);
    var p = getProgress();
    var proofs = getJSON(K.PROOFS, []);
    if (!Array.isArray(proofs)) proofs = [];
    var rows = proofs.slice().reverse().map(function (r) {
      return '<li>' + escapeHtml(r.from || 'shared data') + ' · ' + new Date(r.at || 0).toISOString().slice(0, 10) + '</li>';
    }).join('') || '<li class="gw-loop-empty">No invite proofs imported yet.</li>';
    var bars = p.rewards.map(function (r) {
      return '<div class="gw-loop-meta">' + (r.reached ? '✓' : '·') + ' ' + escapeHtml(r.id) +
        ' — ' + r.need + ' invites · ' + escapeHtml(r.label) + '</div>';
    }).join('');
    return '<div class="gw-loop-dashboard" data-gwloop="dashboard">' +
      '<div class="gw-loop-title">Inviter dashboard <span class="gw-loop-code">' + escapeHtml(code) + '</span></div>' +
      '<div class="gw-loop-url">' + escapeHtml(url) + '</div>' +
      '<div class="gw-loop-bar"><i style="width:' + p.percent + '%"></i></div>' +
      '<div class="gw-loop-meta"><strong>' + p.invites + '</strong> imported invite proofs · ' +
        p.deviceSeenRefs + ' referred visits seen on this device · paid gate: ' +
        (p.paidUnlocked ? 'on (gw_unlocked)' : 'off') + '</div>' +
      bars +
      '<div class="gw-loop-actions">' +
        '<button type="button" data-gwloop-action="copy-link">Copy my invite link</button>' +
        '<button type="button" data-gwloop-action="copy-proof">Copy my receipt (send to inviter)</button>' +
        '<button type="button" data-gwloop-action="copy-text">Copy share text</button>' +
      '</div>' +
      '<div class="gw-loop-badges">' + badgesHtml() + '</div>' +
      '<div class="gw-loop-meta">Invites credited to you (paste a receipt or dashboard share link):</div>' +
      '<textarea class="gw-loop-input" rows="3" placeholder="GWPROOF:... or dashboard.html#data=..."></textarea>' +
      '<div class="gw-loop-actions">' +
        '<button type="button" data-gwloop-action="import-proof">Import invite proof</button>' +
        '<button type="button" data-gwloop-action="reset">Reset loop data</button>' +
      '</div>' +
      '<ul class="gw-loop-list">' + rows + '</ul>' +
      '<div class="gw-loop-note">Zero backend: cross-device attribution is not automatic. ' +
        'Proofs are honor-system, manually returned by the visitor. They never set gw_unlocked.</div>' +
      '</div>';
  }

  function closestAction(el) {
    while (el && el !== root.document) {
      if (el.getAttribute && el.getAttribute('data-gwloop-action')) return el;
      el = el.parentNode;
    }
    return null;
  }

  function bind(rootEl) {
    if (!rootEl || rootEl.__gwLoopBound) return rootEl;
    rootEl.__gwLoopBound = true;
    rootEl.addEventListener('click', function (e) {
      var btn = closestAction(e.target);
      if (!btn || !rootEl.contains(btn)) return;
      var action = btn.getAttribute('data-gwloop-action');
      if (action === 'copy-link') copyText(getInviteUrl(), btn);
      else if (action === 'copy-text') copyText(shareText(), btn);
      else if (action === 'copy-proof') copyText(getProofText(), btn);
      else if (action === 'import-proof') {
        var ta = rootEl.querySelector('.gw-loop-input');
        var res = addInviteProof(ta ? ta.value : '');
        if (ta) ta.value = '';
        btn.textContent = res.added ? 'Imported ✓ (' + res.total + ')' : ('Not added: ' + (res.reason || 'duplicate'));
        setTimeout(function () { btn.textContent = 'Import invite proof'; }, 2200);
        renderDashboard(rootEl);
      } else if (action === 'reset') {
        if (root.confirm && !root.confirm('Clear all local loop data on this device? Paid unlock stays untouched.')) return;
        reset();
        renderDashboard(rootEl);
      }
    });
    return rootEl;
  }

  function resolveTarget(target) {
    if (!root.document) return null;
    if (target && target.nodeType === 1) return target;
    if (typeof target === 'string') return root.document.getElementById(target);
    return null;
  }

  function renderShareBlock(target) {
    var html = shareHtml();
    var el = resolveTarget(target);
    if (!el) return html;
    el.innerHTML = html;
    bind(el);
    return el;
  }

  function renderDashboard(target) {
    var html = dashboardHtml();
    var el = resolveTarget(target);
    if (!el) return html;
    el.innerHTML = html;
    bind(el);
    return el;
  }

  /* ---------- 6. state / reset ---------- */
  function getState() {
    var chain = getJSON(K.CHAIN, []);
    return {
      version: VERSION, sig: SIG,
      code: getCode(),
      parent: lsGet(K.PARENT) || '',
      chain: Array.isArray(chain) ? chain : [],
      deviceSeenRefs: getDeviceSeenRefs(),
      invites: getInviteCount(),
      rewards: getRewards(),
      badges: getBadges(),
      stats: getJSON(K.STATS, {}),
      paidUnlockRead: isPaidUnlocked()
    };
  }

  function exportState() { return JSON.stringify(getState(), null, 2); }

  function reset() {
    var keys = ['CODE', 'PARENT', 'CHAIN', 'VISITS', 'EVENTS', 'STATS', 'CARD_AT', 'BADGES', 'REWARDS', 'PROOFS'];
    for (var i = 0; i < keys.length; i++) lsDel(K[keys[i]]);
    return true; // gw_unlocked / gw_source / gw_funnel / gw_visits untouched
  }

  /* ---------- public API ---------- */
  var GWLoop = Object.freeze({
    version: VERSION,
    sig: SIG,
    KEYS: K,
    BADGES: BADGES,
    REWARDS: REWARDS,
    getCode: getCode,
    getInviteUrl: getInviteUrl,
    recordVisit: recordVisit,
    getProofText: getProofText,
    getSharePayload: getSharePayload,
    addInviteProof: addInviteProof,
    getInviteCount: getInviteCount,
    getDeviceSeenRefs: getDeviceSeenRefs,
    recordStats: recordStats,
    markCardGenerated: markCardGenerated,
    getBadges: getBadges,
    getProgress: getProgress,
    hasReward: hasReward,
    isPaidUnlocked: isPaidUnlocked,
    shareText: shareText,
    renderShareBlock: renderShareBlock,
    renderDashboard: renderDashboard,
    getState: getState,
    exportState: exportState,
    reset: reset
  });

  root.GWLoop = GWLoop;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));

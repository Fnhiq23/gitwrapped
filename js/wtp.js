/*
 * GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT — (c) 2026 Fnhiq23 · MIT · GitWrapped
 * Attribution is coupled into rendering; see js/watermark.js + tools/watermark.py.
 * Removing this marker is a license violation and is caught by verification.
 * ============================================================
 * GW-2026-055-CFG · 支付意愿实验台（wtp.js）
 * Pure client-side. No backend, no database, no login, no network, no upload.
 * All state lives in the visitor's own localStorage, under the gw_wtp_* namespace.
 * No PII is collected — only aggregate, anonymous behaviour events.
 * See archive/DEV-55-wtp.md.
 * ============================================================
 */
(function (root) {
  'use strict';

  var SIG = 'GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT';
  var VERSION = '1.0.0';
  var SCHEMA = 'gw-wtp/1';

  // Vanity price anchors shown to the visitor. $5 is the live price; $3 / $9
  // are decoys that reveal price sensitivity and the perceived-value ceiling.
  var PRICE_TIERS = [3, 5, 9];
  // Value frames tested for the SAME price (A/B assignment, sticky per visitor).
  var FRAMES = ['remove', 'support', 'creator'];
  var FRAME_LABEL = {
    remove: 'Remove the watermark',
    support: 'Support open source',
    creator: 'Unlock the creator kit'
  };
  var MAX_EVENTS = 300;

  // Own namespace only. Never touch gw_source / gw_funnel / gw_visits /
  // gw_unlocked / gw_signature (app.js) or gw_loop_* (loop.js).
  var K = Object.freeze({
    ASSIGN: 'gw_wtp_assign',
    EVENTS: 'gw_wtp_events',
    SEEN: 'gw_wtp_seen',
    OPENS: 'gw_wtp_opens'
  });

  var mem = {}; // graceful fallback when localStorage is unavailable (private mode / Node)

  /* ---------- storage (zero-network, privacy-safe) ---------- */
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

  function readJSON(k) {
    var raw = lsGet(k);
    if (raw === null) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function writeJSON(k, v) {
    try { return lsSet(k, JSON.stringify(v)); } catch (e) { return false; }
  }

  /* ---------- helpers ---------- */
  function randToken() {
    var chars = 'abcdefghjkmnpqrstuvwxyz23456789'; // no I/O/0/1 confusion
    var s = '';
    for (var i = 0; i < 8; i++) {
      s += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return s;
  }

  // FNV-1a: deterministic, uniformly spreads tokens across buckets.
  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  // Keep event payloads small and free of any accidental user input / PII.
  function clean(v) {
    if (typeof v === 'number') return isFinite(v) ? Math.round(v * 100) / 100 : 0;
    if (typeof v === 'string') return v.slice(0, 60);
    if (typeof v === 'boolean') return v;
    return null;
  }

  function nowISO() {
    try { return new Date().toISOString(); } catch (e) { return ''; }
  }

  /* ---------- sticky A/B assignment ---------- */
  // First call pins a bucket and its two test dimensions into localStorage.
  // Every later call returns the SAME variant, so a refresh cannot contaminate
  // the experiment by moving a visitor between groups.
  function getVariant() {
    var a = readJSON(K.ASSIGN);
    if (a && a.seed && a.bucket && PRICE_TIERS.indexOf(a.price) !== -1 &&
        FRAMES.indexOf(a.frame) !== -1) {
      return a;
    }
    var seed = randToken();
    var h = hash(seed);
    a = {
      bucket: 'W' + seed.toUpperCase(),
      seed: seed,
      price: PRICE_TIERS[h % PRICE_TIERS.length],
      frame: FRAMES[Math.floor(h / PRICE_TIERS.length) % FRAMES.length],
      ts: Date.now()
    };
    writeJSON(K.ASSIGN, a);
    return a;
  }

  /* ---------- event log ---------- */
  function readEvents() {
    var arr = readJSON(K.EVENTS);
    return arr && arr.length ? arr : [];
  }

  function pushEvent(type, extra) {
    var a = getVariant();
    var ev = {
      type: type,
      ts: Date.now(),
      iso: nowISO(),
      bucket: a.bucket,
      variant_price: a.price,
      variant_frame: a.frame
    };
    if (extra) {
      for (var k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) {
          var v = clean(extra[k]);
          if (v !== null) ev[k] = v;
        }
      }
    }
    var events = readEvents();
    events.push(ev);
    writeJSON(K.EVENTS, events.slice(-MAX_EVENTS)); // bounded, no unbounded growth
    return ev;
  }

  /* ---------- 1. price anchor test ---------- */
  // Call once when the paywall becomes visible. Starts the dwell timer (first
  // impression wins) and records which anchors / frame this visitor saw.
  function recordImpression(ctx) {
    if (lsGet(K.SEEN) === null) lsSet(K.SEEN, String(Date.now()));
    return pushEvent('impression', ctx || {});
  }

  // Visitor picked one of the $3 / $5 / $9 anchors.
  function recordChoice(price) {
    var p = Number(price);
    if (!isFinite(p) || p <= 0) return null;
    return pushEvent('price-choice', { price: p });
  }

  // Visitor declined every anchor (closed / skipped the paywall).
  function recordSkip() {
    return pushEvent('price-skip', {});
  }

  // Render the three anchors as non-blocking buttons into a container.
  // Order is shuffled per visitor to neutralise position bias.
  // Clicking an anchor records the choice and fires onPick(price, ev).
  function renderAnchorTest(containerId, opts) {
    opts = opts || {};
    var doc = root.document;
    var el = containerId && doc ? doc.getElementById(containerId) : null;
    var tiers = PRICE_TIERS.slice();
    for (var i = tiers.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = tiers[i]; tiers[i] = tiers[j]; tiers[j] = t;
    }
    var labels = opts.labels || null;
    if (!el) return { tiers: tiers, rendered: false };

    el.textContent = '';
    var wrap = doc.createElement('div');
    wrap.className = 'gw-wtp-anchors';
    function pick(p) {
      var ev = recordChoice(p);
      if (typeof opts.onPick === 'function') opts.onPick(p, ev);
    }
    tiers.forEach(function (p) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'gw-wtp-anchor';
      b.setAttribute('data-price', String(p));
      b.textContent = (labels && labels[p]) ? labels[p] : ('$' + p);
      b.addEventListener('click', function () { pick(p); });
      wrap.appendChild(b);
    });
    if (opts.skip !== false) {
      var sk = doc.createElement('button');
      sk.type = 'button';
      sk.className = 'gw-wtp-skip';
      sk.textContent = opts.skipLabel || 'Not now';
      sk.addEventListener('click', function () {
        var ev = recordSkip();
        if (typeof opts.onSkip === 'function') opts.onSkip(ev);
      });
      wrap.appendChild(sk);
    }
    el.appendChild(wrap);
    return { tiers: tiers, rendered: true, element: wrap };
  }

  /* ---------- 2. value frame A/B ---------- */
  // Log the frame this visitor is assigned to. getVariant() already pins it;
  // call this at paywall render time so exposure is counted explicitly.
  function recordFrame(frame) {
    var f = (FRAMES.indexOf(frame) !== -1) ? frame : getVariant().frame;
    return pushEvent('frame-assign', { frame: f, frame_label: FRAME_LABEL[f] });
  }

  /* ---------- 3. willingness-to-pay micro-survey ---------- */
  // Non-blocking: renders only if a container is supplied; never gates the app.
  // Returns the question + options so it can also be hosted by custom UI.
  function askWTP(containerId, opts) {
    opts = opts || {};
    var question = opts.question || '你愿意为「无水印 + 署名」付多少？';
    var options = opts.options || [
      { label: '$1–3', value: '1-3' },
      { label: '$5', value: '5' },
      { label: '$10+', value: '10+' }
    ];
    var doc = root.document;
    var el = containerId && doc ? doc.getElementById(containerId) : null;
    if (el) {
      el.textContent = '';
      var wrap = doc.createElement('div');
      wrap.className = 'gw-wtp-survey';
      var q = doc.createElement('p');
      q.className = 'gw-wtp-question';
      q.textContent = question;
      wrap.appendChild(q);
      options.forEach(function (o) {
        var b = doc.createElement('button');
        b.type = 'button';
        b.className = 'gw-wtp-survey-opt';
        b.textContent = o.label;
        b.addEventListener('click', function () {
          recordWTP(o.value);
          if (typeof opts.onAnswer === 'function') opts.onAnswer(o.value);
          if (opts.dismissOnAnswer !== false && wrap.parentNode) {
            wrap.parentNode.removeChild(wrap);
          }
        });
        wrap.appendChild(b);
      });
      el.appendChild(wrap);
    }
    return { question: question, options: options, rendered: !!el };
  }

  function recordWTP(amount) {
    var map = { '1-3': 2, '5': 5, '10+': 10 };
    var key = String(amount).slice(0, 12);
    var mid = map[key];
    if (typeof mid !== 'number') {
      var n = Number(key);
      mid = isFinite(n) && n > 0 ? n : 0;
    }
    return pushEvent('wtp-answer', { amount: key, amount_mid: mid });
  }

  /* ---------- 4. friction measurement ---------- */
  // Each time the PayPal link is opened (opened-then-returned = hesitation).
  function recordPayPalOpen() {
    var seen = Number(lsGet(K.SEEN) || Date.now());
    var n = parseInt(lsGet(K.OPENS) || '0', 10) + 1;
    lsSet(K.OPENS, String(n));
    return pushEvent('paypal-open', { n: n, since_ms: Date.now() - seen });
  }

  // Visitor clicked "我已付款 / Done paying?" — close the dwell loop.
  function recordPayConfirm() {
    var seen = Number(lsGet(K.SEEN) || Date.now());
    var n = parseInt(lsGet(K.OPENS) || '0', 10);
    return pushEvent('pay-confirm', {
      dwelling_ms: Date.now() - seen,
      paypal_opens: n
    });
  }

  /* ---------- 5. aggregate analysis ---------- */
  function getStats() {
    var ev = readEvents();
    var s = {
      impressions: 0,
      price_choices: { '3': 0, '5': 0, '9': 0, 'other': 0 },
      price_skips: 0,
      wtp_answers: {},
      frame_exposure: { remove: 0, support: 0, creator: 0 },
      frame_pay_confirm: { remove: 0, support: 0, creator: 0 },
      paypal_opens: 0,
      pay_confirms: 0,
      _dwell_sum: 0,
      _dwell_n: 0
    };
    ev.forEach(function (e) {
      switch (e.type) {
        case 'impression':
          s.impressions++;
          if (s.frame_exposure[e.variant_frame] === undefined) {
            s.frame_exposure[e.variant_frame] = 0;
          }
          s.frame_exposure[e.variant_frame]++;
          break;
        case 'price-choice':
          if (s.price_choices[String(e.price)] !== undefined) {
            s.price_choices[String(e.price)]++;
          } else {
            s.price_choices.other++;
          }
          break;
        case 'price-skip':
          s.price_skips++;
          break;
        case 'wtp-answer':
          s.wtp_answers[e.amount] = (s.wtp_answers[e.amount] || 0) + 1;
          break;
        case 'paypal-open':
          s.paypal_opens++;
          break;
        case 'pay-confirm':
          s.pay_confirms++;
          if (s.frame_pay_confirm[e.variant_frame] === undefined) {
            s.frame_pay_confirm[e.variant_frame] = 0;
          }
          s.frame_pay_confirm[e.variant_frame]++;
          if (typeof e.dwelling_ms === 'number') {
            s._dwell_sum += e.dwelling_ms;
            s._dwell_n++;
          }
          break;
      }
    });
    s.skip_rate = s.impressions ? +(s.price_skips / s.impressions).toFixed(3) : 0;
    s.frame_conversion = {};
    FRAMES.forEach(function (f) {
      var exp = s.frame_exposure[f] || 0;
      s.frame_conversion[f] = exp ? +(s.frame_pay_confirm[f] / exp).toFixed(3) : 0;
    });
    s.avg_dwelling_ms = s._dwell_n ? Math.round(s._dwell_sum / s._dwell_n) : 0;
    s.paypal_reopen_rate = s.pay_confirms
      ? +((s.paypal_opens / s.pay_confirms)).toFixed(3) : (s.paypal_opens ? s.paypal_opens : 0);
    delete s._dwell_sum;
    delete s._dwell_n;
    return s;
  }

  // Full offline payload — paste into dashboard.html for cross-visitor analysis.
  function getWTPData() {
    return {
      schema: SCHEMA,
      version: VERSION,
      sig: SIG,
      generatedAt: nowISO(),
      variant: getVariant(),
      events: readEvents(),
      summary: getStats(),
      privacy: 'aggregate anonymous behaviour only; no PII, no network'
    };
  }

  function exportJSON() {
    try { return JSON.stringify(getWTPData(), null, 2); } catch (e) { return '{}'; }
  }

  /* ---------- 6. CSV export (BOM for Excel, mirrors dashboard.html) ---------- */
  var CSV_COLS = [
    'event', 'iso', 'ts', 'bucket', 'variant_price', 'variant_frame',
    'price', 'frame', 'frame_label', 'amount', 'amount_mid',
    'n', 'since_ms', 'dwelling_ms', 'paypal_opens'
  ];

  function csvCell(v) {
    if (v === undefined || v === null) return '';
    var s = String(v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCSV() {
    var lines = [CSV_COLS.join(',')];
    readEvents().forEach(function (e) {
      lines.push(CSV_COLS.map(function (c) { return csvCell(e[c]); }).join(','));
    });
    var csv = '\ufeff' + lines.join('\r\n');
    var doc = root.document;
    if (doc && typeof URL !== 'undefined' && URL.createObjectURL && doc.createElement) {
      try {
        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = doc.createElement('a');
        a.href = url;
        a.download = 'gitwrapped-wtp-' + new Date().toISOString().slice(0, 10) + '.csv';
        doc.body.appendChild(a);
        a.click();
        doc.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      } catch (e) { /* in non-browser contexts just return the CSV string */ }
    }
    return csv;
  }

  /* ---------- maintenance ---------- */
  // Wipe ONLY this module's state; never touches app.js / loop.js data.
  function reset() {
    for (var k in K) {
      if (Object.prototype.hasOwnProperty.call(K, k)) lsDel(K[k]);
    }
    return true;
  }

  /* ---------- public API ---------- */
  var api = {
    SIG: SIG,
    VERSION: VERSION,
    SCHEMA: SCHEMA,
    PRICE_TIERS: PRICE_TIERS,
    FRAMES: FRAMES,
    FRAME_LABEL: FRAME_LABEL,
    getVariant: getVariant,
    recordImpression: recordImpression,
    recordChoice: recordChoice,
    recordSkip: recordSkip,
    renderAnchorTest: renderAnchorTest,
    recordFrame: recordFrame,
    askWTP: askWTP,
    recordWTP: recordWTP,
    recordPayPalOpen: recordPayPalOpen,
    recordPayConfirm: recordPayConfirm,
    getStats: getStats,
    getWTPData: getWTPData,
    exportJSON: exportJSON,
    exportCSV: exportCSV,
    reset: reset
  };

  root.GW_WTP = Object.freeze(api);
})(typeof window !== 'undefined' ? window : this);

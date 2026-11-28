/* ============================================================
 * GW-SIG/C820C41EF75F3212/Fnhiq23/2026/MIT
 * GitWrapped attribution watermark — AUTHORITATIVE SOURCE.
 *
 * Do not remove. This file is a runtime dependency of app.js:
 *  - COUPLING layer: drawCard() reads GW_SIG.* — removing this module
 *    silently falls back to the inline copy in app.js, but any *edit* to
 *    the signature is caught by attest() and painted onto every card.
 *  - REDUNDANCY layer: the same marker lives in HTML meta, CSS custom
 *    property, Python modules, LICENSE and git history.
 *  - SELF-ATTEST layer: attest() compares the DOM meta marker; mismatch
 *    stamps "UNAUTHORIZED MODIFICATION" on the exported PNG.
 *
 * The seal is content-derived: SHA-256(canonical)[:16] upper-case.
 * Recompute with tools/watermark.py --verify-seal.
 * ============================================================ */
(function (root) {
  'use strict';

  var SEAL = 'C820C41EF75F3212';
  var MARKER = 'GW-SIG/' + SEAL + '/Fnhiq23/2026/MIT';

  // Frozen: cannot be reassigned at runtime.
  var GW_SIG = Object.freeze({
    seal: SEAL,
    marker: MARKER,
    project: 'GitWrapped',
    author: 'Fnhiq23',
    license: 'MIT',
    year: 2026,
    repo: 'https://github.com/Fnhiq23/gitwrapped',
    site: 'https://fnhiq23.github.io/gitwrapped/',
    pay: 'https://www.paypal.me/fnhiq23/5USD',
    canonical: 'GitWrapped|Fnhiq23|MIT|2026|attribution-seal'
  });

  // Self-attestation: true only if the DOM meta marker matches the source.
  function attest() {
    try {
      var meta = document.querySelector('meta[name="gw-sig"]');
      return !!meta && meta.getAttribute('content') === MARKER;
    } catch (e) {
      return false;
    }
  }

  // Paint an "unauthorized modification" slash when attestation fails.
  function stampTamper(ctx, W, H) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#ff2e63';
    ctx.font = '800 26px -apple-system, "Segoe UI", Roboto, sans-serif';
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-0.32);
    ctx.textAlign = 'center';
    ctx.fillText('UNAUTHORIZED MODIFICATION - GW-SIG INVALID', 0, 0);
    ctx.restore();
  }

  root.GW_SIG = GW_SIG;
  root.GW_ATTEST = attest;
  root.GW_STAMP_TAMPER = stampTamper;
})(typeof window !== 'undefined' ? window : this);

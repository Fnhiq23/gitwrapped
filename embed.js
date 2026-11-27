/* GitWrapped embeddable button.
 * Usage on any site:
 *   <script async src="https://aa199405c86db004c.app.workbuddy.host/embed.js"
 *           data-ref="partner-site"></script>
 * The data-ref value is passed to the landing page as &ref= for attribution.
 */
(function () {
  var BASE = 'https://aa199405c86db004c.app.workbuddy.host/?sharecode=CPC7U5NIYZ';
  var ref = 'embed';

  // document.currentScript is null for async scripts; fall back to scanning
  // for our own <script> tag by src, which works regardless of load mode.
  var me = document.currentScript;
  if (!me) {
    var scripts = document.getElementsByTagName('script');
    for (var i = scripts.length - 1; i >= 0; i--) {
      if (/embed\.js(?:\?|$)/.test(scripts[i].src)) { me = scripts[i]; break; }
    }
  }
  if (me && me.getAttribute('data-ref')) ref = me.getAttribute('data-ref');

  var btn = document.createElement('a');
  btn.textContent = 'Generate my GitHub Wrapped card';
  btn.href = BASE + '&ref=' + encodeURIComponent(ref);
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.style.cssText = 'display:inline-block;padding:12px 18px;border-radius:10px;' +
    'background:linear-gradient(100deg,#7c5cff,#00e0b8);color:#fff;' +
    'font:700 14px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;' +
    'text-decoration:none;box-shadow:0 6px 20px rgba(124,92,255,.3)';
  var host = (me && me.parentNode) ? me.parentNode : document.body;
  host.insertBefore(btn, me || null);
})();

/* REGBES: Google Analytics, loaded only after the visitor accepts cookies */
(function () {
  var ID = 'G-YZ2MFM2CMQ', KEY = 'regbes-cookie-choice';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function load() {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', ID);
  }
  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        ['', '; domain=.regbes.com'].forEach(function (d) {
          document.cookie = n + '=; Max-Age=0; path=/' + d;
        });
      }
    });
  }
  function banner() {
    if (document.getElementById('cookie-banner')) return;
    var b = document.createElement('section');
    b.id = 'cookie-banner'; b.setAttribute('aria-label', 'Cookie consent');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#0A1628;color:#fff;border:1px solid #1D9E75;border-radius:10px;padding:16px 18px;font:15px/1.5 "DM Sans",sans-serif';
    b.innerHTML = '<p style="margin:0 0 12px;color:#fff">We use Google Analytics cookies to understand how visitors use this site. They are set only if you accept.</p>';
    [['Accept', 'yes'], ['Decline', 'no']].forEach(function (o) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.textContent = o[0];
      btn.style.cssText = 'margin-right:10px;padding:9px 22px;border-radius:6px;border:1px solid #fff;background:#fff;color:#0A1628 !important;font:inherit;cursor:pointer';
      btn.onclick = function () {
        var before = get(); set(o[1]); b.remove();
        if (o[1] === 'yes' && before !== 'yes') load();
        if (o[1] === 'no' && before === 'yes') { clearCookies(); location.reload(); }
      };
      b.appendChild(btn);
    });
    document.body.appendChild(b);
  }
  function init() {
    if (get() === 'yes') load(); else if (get() !== 'no') banner();
    var f = document.querySelector('footer');
    if (f) {
      var a = document.createElement('button');
      a.type = 'button'; a.id = 'cookie-settings'; a.textContent = 'Cookie settings';
      a.style.cssText = 'display:block;margin:12px auto;background:none;border:0;color:#b4bac4;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer';
      a.onclick = banner; f.appendChild(a);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

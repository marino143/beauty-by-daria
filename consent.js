/* Cookie consent for daria-lash.com. Nothing is requested from Google until the visitor accepts.
   Choice is kept in localStorage "cc_consent" (granted | denied). Any element with [data-cc-open] reopens the banner. */
(function () {
  var GA_ID = 'G-LCLEKQPGMX', KEY = 'cc_consent', loaded = false;
  var banner = document.getElementById('cc-banner');

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function show(on) { if (banner) banner.style.display = on ? 'block' : 'none'; }

  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'granted', ad_user_data: 'granted',
      ad_personalization: 'granted', analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function clearGoogleCookies() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_(ga|gid|gat|gcl|gac)/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  function revoke() {
    show(false);
    if (loaded) window['ga-disable-' + GA_ID] = true;
    clearGoogleCookies();
    if (loaded) location.reload(); // drop the already running Google script
  }

  // Keep other open tabs in step with the choice (key is null when storage is cleared)
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY && e.key !== null) return;
    var now = read();
    if (now === 'granted') { show(false); loadAnalytics(); }
    else if (now === 'denied' || loaded) revoke();
  });

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('[data-cc-open]')) {
      e.preventDefault();
      show(true);
      var first = document.getElementById('cc-reject');
      if (first) first.focus();
    } else if (t.closest('#cc-accept')) {
      save('granted');
      show(false);
      loadAnalytics();
    } else if (t.closest('#cc-reject')) {
      save('denied');
      revoke();
    } else if (loaded) {
      var link = t.closest('a[href*="buker.hr"]');
      if (link) window.gtag('event', 'click_buker', { event_category: 'engagement', event_label: link.href });
    }
  }, true);

  var choice = read();
  if (choice === 'granted') loadAnalytics();
  else {
    clearGoogleCookies();
    if (choice !== 'denied') show(true);
  }
})();

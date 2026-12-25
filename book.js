/* Booking: any element with data-book opens the Calendly 30-minute meeting in a popup on this site.
   When Calendly reports a scheduled meeting, the visitor goes to /book/thanks/ (or /en/book/thanks/),
   which sends the GA4 key event "booking_complete". Without JavaScript the link opens Calendly directly. */
(function () {
  var CAL = 'https://calendly.com/abourafia-cyberai/30min';
  var EN = document.documentElement.lang === 'en';
  var THANKS = (EN ? '/en' : '') + '/book/thanks/';
  function track(n, p) { window.dataLayer = window.dataLayer || []; window.gtag = window.gtag || function () { window.dataLayer.push(arguments); }; gtag('event', n, p || {}); }
  function calUrl() {
    var q = new URLSearchParams(location.search), out = new URLSearchParams({ hide_gdpr_banner: '1' });
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) { if (q.get(k)) out.set(k, q.get(k)); });
    if (!out.get('utm_source')) out.set('utm_source', 'mohamedabourafia.com');
    return CAL + '?' + out.toString();
  }
  var asked = false;
  function load() {
    if (asked) return; asked = true;
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://assets.calendly.com/assets/external/widget.css'; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = 'https://assets.calendly.com/assets/external/widget.js'; s.async = true; document.head.appendChild(s);
  }
  if (document.querySelector('[data-book-preload]')) load();
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-book]');
    if (!a) return;
    e.preventDefault();
    track('book_click', { placement: a.getAttribute('data-book') || 'page' });
    load();
    var t0 = Date.now();
    (function open() {
      if (window.Calendly && Calendly.initPopupWidget) { Calendly.initPopupWidget({ url: calUrl() }); return; }
      if (Date.now() - t0 < 4000) { setTimeout(open, 100); return; }
      location.href = calUrl();   // Calendly script blocked or slow: open the booking page itself
    })();
  });
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data || typeof e.data.event !== 'string') return;
    if (e.data.event === 'calendly.date_and_time_selected') track('book_time_selected');
    if (e.data.event === 'calendly.event_scheduled') {
      try { sessionStorage.setItem('mab_booked', String(Date.now())); } catch (_) {}
      setTimeout(function () { location.href = THANKS + '?via=popup'; }, 1500);
    }
  });
})();

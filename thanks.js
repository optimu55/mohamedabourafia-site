/* Thank-you page: counts one "booking_complete" only for a real booking
   (arrived from the booking popup, or from a Calendly redirect that carries its booking details). */
(function () {
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var q = new URLSearchParams(location.search), ok = false, via = 'unknown';
  try { var b = Number(sessionStorage.getItem('mab_booked') || 0); if (b && Date.now() - b < 30 * 60 * 1000) { ok = true; via = 'popup'; } sessionStorage.removeItem('mab_booked'); } catch (_) {}
  if (!ok && (q.get('event_type_uuid') || q.get('invitee_uuid') || q.get('assigned_to'))) { ok = true; via = 'calendly_redirect'; }
  if (ok) gtag('event', 'booking_complete', { method: via });
})();

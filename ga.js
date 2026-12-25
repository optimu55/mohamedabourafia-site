/* Google Analytics 4 for mohamedabourafia.com: set the Measurement ID once here (every page loads this file). */
(function () {
  var ID = 'G-545C18M134';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (ID === 'G-PENDING' || !/^G-[A-Z0-9]{4,}$/.test(ID)) return;   // not configured yet: nothing is sent
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);
})();

/* GREEN 2.0 · Banner de consentimiento · Google Consent Mode v2
   Requiere en el <head>, ANTES de GTM, gtag('consent','default',{...denied}) leyendo localStorage['green_consent'].
   Eventos dataLayer: green_consent_update {analytics_consent, ads_consent} */
(function () {
  "use strict";
  var KEY = 'green_consent';
  var banner = document.getElementById('woCmp');
  var prefs = document.getElementById('woCmpPrefs');
  var reopen = document.getElementById('woCmpReopen');
  if (!banner) return;

  function gtagPush() { window.dataLayer = window.dataLayer || []; window.dataLayer.push(arguments); }
  function dlEvent(obj) { window.dataLayer = window.dataLayer || []; window.dataLayer.push(obj); }

  function buildConsent(analytics, ads) {
    return {
      'analytics_storage': analytics ? 'granted' : 'denied',
      'ad_storage': ads ? 'granted' : 'denied',
      'ad_user_data': ads ? 'granted' : 'denied',
      'ad_personalization': ads ? 'granted' : 'denied',
      'functionality_storage': (analytics || ads) ? 'granted' : 'denied',
      'personalization_storage': ads ? 'granted' : 'denied',
      'security_storage': 'granted'
    };
  }
  function apply(analytics, ads) {
    var consent = buildConsent(analytics, ads);
    gtagPush('consent', 'update', consent);
    dlEvent({ event: 'green_consent_update', analytics_consent: analytics, ads_consent: ads });
    try { localStorage.setItem(KEY, JSON.stringify(consent)); } catch (e) {}
    syncFourvenues(consent);
    hide();
    if (reopen) reopen.classList.add('is-visible');
  }
  function show() { banner.classList.add('is-visible'); }
  function hide() { banner.classList.remove('is-visible'); }

  // El widget de Fourvenues lee esta clave antes de disparar su píxel o su GTM: sin ella lo da todo por aceptado.
  function syncFourvenues(consent) { try { localStorage.setItem('cookie_preferences_iframe', JSON.stringify(consent)); } catch (e) {} }

  var decided = false, stored = null;
  try { stored = JSON.parse(localStorage.getItem(KEY)); decided = !!stored; } catch (e) {}
  syncFourvenues(stored || buildConsent(false, false));
  if (!decided) { show(); } else if (reopen) { reopen.classList.add('is-visible'); }

  document.getElementById('woCmpAccept').addEventListener('click', function () {
    if (prefs.classList.contains('is-open')) apply(document.getElementById('woCmpAnalytics').checked, document.getElementById('woCmpAds').checked);
    else apply(true, true);
  });
  document.getElementById('woCmpReject').addEventListener('click', function () { apply(false, false); });
  document.getElementById('woCmpToggle').addEventListener('click', function () {
    var open = prefs.classList.toggle('is-open');
    this.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.getElementById('woCmpAccept').textContent = open ? 'Guardar selección' : 'Aceptar todo';
  });
  if (reopen) {
    reopen.addEventListener('click', function () {
      try {
        var s = JSON.parse(localStorage.getItem(KEY) || '{}');
        document.getElementById('woCmpAnalytics').checked = s.analytics_storage !== 'denied';
        document.getElementById('woCmpAds').checked = s.ad_storage !== 'denied';
      } catch (e) {}
      prefs.classList.add('is-open');
      document.getElementById('woCmpToggle').setAttribute('aria-expanded', 'true');
      document.getElementById('woCmpAccept').textContent = 'Guardar selección';
      show();
    });
  }
})();

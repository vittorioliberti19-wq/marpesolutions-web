(function () {
  'use strict';

  if (!['marpesolutions.com', 'www.marpesolutions.com'].includes(window.location.hostname) || window.marpeAdsInitialized) return;
  window.marpeAdsInitialized = true;

  const tagId = 'AW-18601647473';
  const destinations = {
    whatsapp: 'AW-18601647473/ojg-CNSY0MYdEPG6-qVF',
    email: 'AW-18601647473/pVUjCNeY0MYdEPG6-qVF'
  };

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', tagId, { allow_ad_personalization_signals: false });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + tagId;
  document.head.appendChild(tag);

  // These events measure contact-link clicks, not sent messages or qualified leads.
  document.addEventListener('click', function (event) {
    if (!event.isTrusted || event.defaultPrevented || event.button !== 0) return;
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || link.hasAttribute('download')) return;

    const url = new URL(link.href, window.location.href);
    let channel;
    if (url.hostname === 'wa.me' && url.pathname === '/584246217768') channel = 'whatsapp';
    if (url.protocol === 'mailto:' && /^(pmeoz|jmeoz)@marpesolutions\.com$/i.test(url.pathname)) channel = 'email';
    if (!channel) return;

    const sameWindow = (!link.target || link.target === '_self') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
    let navigated = false;
    const proceed = function () {
      if (navigated || !sameWindow) return;
      navigated = true;
      window.location.assign(link.href);
    };
    if (sameWindow) {
      event.preventDefault();
      // Keep contact links usable when tracking is blocked or unavailable.
      window.setTimeout(proceed, 1000);
    }
    window.gtag('event', 'conversion', {
      send_to: destinations[channel],
      event_callback: proceed,
      event_timeout: 1000,
      transport_type: 'beacon'
    });
  });
}());

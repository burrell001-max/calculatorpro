/* Google-certified consent message (Funding Choices / Privacy & Messaging),
   Google Consent Mode v2 defaults for the EEA, the UK and Switzerland, and a
   visible cookie consent banner for EEA and UK visitors. */
(function () {
  'use strict';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (!window.gtag) window.gtag = gtag;

  var EEA_UK_CH = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
  var EXTRA_EEA_ZONES = ['Atlantic/Reykjavik', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Africa/Ceuta', 'Asia/Nicosia', 'Asia/Famagusta', 'Arctic/Longyearbyen'];
  var STORAGE_KEY = 'cp_cookie_consent';

  /* Approximate region check from the browser time zone. Every European zone
     (including Europe/London for the UK) counts, plus the few EEA zones that
     use another region name. Unknown zones see no banner and keep the default
     below. */
  function isEEAUK() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (/^Europe\//.test(tz)) return true;
      return EXTRA_EEA_ZONES.indexOf(tz) > -1;
    } catch (e) { return false; }
  }

  var CONSENT_KEYS = ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage'];
  function updateConsent(value) {
    var o = {};
    for (var i = 0; i < CONSENT_KEYS.length; i++) o[CONSENT_KEYS[i]] = value;
    gtag('consent', 'update', o);
  }
  function readChoice() {
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch (e) {}
    updateConsent(value);
  }

  window.googlefc = window.googlefc || {};
  window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];

  /* In the EEA, the UK and Switzerland, advertising and analytics storage
     stay denied until the consent banner or Google message records a choice. */
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    region: EEA_UK_CH,
    wait_for_update: 500
  });
  /* Elsewhere, grant by default. */
  gtag('consent', 'default', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted'
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);

  /* Re-apply a saved choice on every page. */
  var saved = readChoice();
  if (saved === 'granted' || saved === 'denied') updateConsent(saved);

  /* Visible banner for EEA and UK visitors who have not chosen yet. */
  function showBanner() {
    if (document.getElementById('cp-consent')) return;
    var box = document.createElement('div');
    box.id = 'cp-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Cookie consent');
    box.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#fff;color:#111;border-top:3px solid #003366;box-shadow:0 -2px 12px rgba(0,0,0,.2);font:15px/1.45 Arial,Helvetica,sans-serif;padding:14px 16px';
    box.innerHTML = '<div style="max-width:900px;margin:0 auto">' +
      '<p style="margin:0 0 8px">We use cookies for advertising and analytics. You can accept all cookies or reject non-essential ones. ' +
      'Read our <a href="cookies.html" style="color:#003366;text-decoration:underline">Cookie Policy</a> and ' +
      '<a href="privacy.html" style="color:#003366;text-decoration:underline">Privacy Policy</a>.</p>' +
      '<button type="button" id="cp-accept" style="background:#003366;color:#fff;border:0;border-radius:3px;padding:9px 16px;margin:0 8px 0 0;font-size:15px;cursor:pointer">Accept all</button>' +
      '<button type="button" id="cp-reject" style="background:#eef1f5;color:#111;border:1px solid #9aa8ba;border-radius:3px;padding:9px 16px;font-size:15px;cursor:pointer">Reject non-essential</button>' +
      '</div>';
    (document.body || document.documentElement).appendChild(box);
    document.getElementById('cp-accept').addEventListener('click', function () {
      saveChoice('granted');
      box.parentNode.removeChild(box);
    });
    document.getElementById('cp-reject').addEventListener('click', function () {
      saveChoice('denied');
      box.parentNode.removeChild(box);
    });
  }

  function start() {
    var choice = readChoice();
    if (!choice && isEEAUK()) showBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  /* Load the Google Funding Choices consent message for this publisher. */
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://fundingchoicesmessages.google.com/i/pub-5783852883880667?ers=1';
  (document.head || document.documentElement).appendChild(s);

  function signalGooglefcPresent() {
    if (window.frames['googlefcPresent']) return;
    if (document.body) {
      var iframe = document.createElement('iframe');
      iframe.style = 'width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;';
      iframe.style.display = 'none';
      iframe.name = 'googlefcPresent';
      document.body.appendChild(iframe);
    } else {
      setTimeout(signalGooglefcPresent, 0);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', signalGooglefcPresent);
  } else {
    signalGooglefcPresent();
  }

  /* Links marked data-gfc-revoke reopen the Google consent message. */
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-gfc-revoke]') : null;
    if (!t) return;
    e.preventDefault();
    if (window.googlefc && typeof window.googlefc.showRevocationMessage === 'function') {
      window.googlefc.callbackQueue.push(window.googlefc.showRevocationMessage);
    }
  });
})();

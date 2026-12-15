/* Skymundo Tourism — one Google Ads measurement implementation across the site.
 * Conversion events identify actions only; never attach enquiry details or contact URLs.
 */
(function () {
  'use strict';
  if (window.smSiteTrack) return;
  var account = 'AW-18144520407';
  var preferenceKey = 'sm-site-measurement-v1';
  var legacyKey = 'sm-salalah-measurement-v1';
  var choice = '';
  try {
    choice = localStorage.getItem(preferenceKey) || '';
    if (!choice && localStorage.getItem(legacyKey) === 'decline') choice = 'decline';
  } catch (_) {}
  if (choice !== 'allow' && choice !== 'decline') choice = '';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  function consent(value) {
    return {
      ad_storage: value === 'allow' ? 'granted' : 'denied',
      analytics_storage: 'denied',
      ad_user_data: value === 'allow' ? 'granted' : 'denied',
      ad_personalization: 'denied'
    };
  }
  window.gtag('consent', 'default', consent(choice));
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'allow_ad_personalization_signals', false);
  window.gtag('js', new Date());
  window.gtag('config', account, {allow_enhanced_conversions: false});
  var googleScript = document.createElement('script');
  googleScript.async = true;
  googleScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + account;
  document.head.appendChild(googleScript);
  var filipino = /^\/Tours\/salalah-filipino(?:\/index\.html)?\/?$/i.test(location.pathname);
  function conversion(label) {
    try { window.gtag('event', 'conversion', {send_to: account + '/' + label}); } catch (_) {}
  }
  window.smSiteTrack = {
    whatsapp: function () { conversion(filipino ? 'zTgACITk2MwdENfR_ctD' : 'pzScCMHcn80dENfR_ctD'); },
    phone: function () { conversion('AaBlCMTcn80dENfR_ctD'); },
    callback: function () { conversion('-EkdCMfcn80dENfR_ctD'); }
  };
  function digits(value) { return String(value || '').replace(/\D/g, ''); }
  function contactNumber(value) {
    var number = digits(value);
    return number === '971562168857' || number === '0562168857';
  }
  document.addEventListener('click', function(event) {
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    var link = target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (/^tel:/i.test(href) && contactNumber(href.slice(4))) {
      window.smSiteTrack.phone();
    } else if ((link.protocol === 'https:' || link.protocol === 'http:') &&
      ((link.hostname === 'wa.me' && contactNumber(link.pathname)) ||
       (link.hostname === 'api.whatsapp.com' && link.pathname === '/send' &&
        contactNumber(new URLSearchParams(link.search).get('phone'))))) {
      window.smSiteTrack.whatsapp();
    }
  }, true);
  function setupPreferences() {
    var style = document.createElement('style');
    style.textContent = '#sm-measurement-notice[hidden]{display:none!important}#sm-measurement-notice{position:fixed;top:12px;left:50%;transform:translateX(-50%);width:min(560px,calc(100% - 24px));box-sizing:border-box;z-index:10000;padding:12px 16px;border:1px solid #dce6ef;border-radius:12px;background:#fff;color:#09283f;box-shadow:0 4px 20px #09283f2b;font:13px/1.45 Arial,sans-serif}#sm-measurement-notice p{margin:0 0 8px}#sm-measurement-notice a{color:#064fae;text-decoration:underline}#sm-measurement-notice .sm-measurement-actions{display:flex;gap:8px;flex-wrap:wrap}#sm-measurement-notice button{font:600 13px Arial,sans-serif;padding:8px 12px;border:1px solid #064fae;border-radius:7px;background:#fff;color:#064fae;cursor:pointer}#sm-measurement-notice button[data-choice="allow"]{background:#064fae;color:#fff}.sm-footer-privacy{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:inherit}.sm-footer-privacy a,#sm-measurement-settings{font:inherit;font-weight:400;color:inherit;border:0;background:none;text-decoration:underline;text-underline-offset:3px;cursor:pointer;padding:0}';
    document.head.appendChild(style);
    var notice = document.createElement('div');
    notice.id = 'sm-measurement-notice';
    notice.setAttribute('role','region');
    notice.setAttribute('aria-label','Advertising measurement preferences');
    notice.hidden = Boolean(choice);
    notice.innerHTML = '<p><strong>Advertising measurement</strong> — Allow Google Ads measurement across the Skymundo website? Booking works either way. <a href="/privacy-policy/">Privacy Policy</a></p><div class="sm-measurement-actions"><button type="button" data-choice="allow">Allow measurement</button><button type="button" data-choice="decline">Decline</button></div>';
    document.body.appendChild(notice);
    notice.addEventListener('click', function(event) {
      var button = event.target.closest('button[data-choice]');
      if (!button) return;
      var value = button.getAttribute('data-choice');
      if (value !== 'allow' && value !== 'decline') return;
      choice = value;
      try { localStorage.setItem(preferenceKey, value); } catch (_) {}
      window.gtag('consent', 'update', consent(value));
      notice.hidden = true;
    });
    var settings = document.getElementById('sm-measurement-settings');
    if (settings) settings.addEventListener('click', function() {
      notice.hidden = false;
      var first = notice.querySelector('button');
      if (first) first.focus();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupPreferences, {once:true});
  else setupPreferences();
})();

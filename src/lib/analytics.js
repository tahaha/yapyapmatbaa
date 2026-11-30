/**
 * Ziyaretçi istatistikleri (Google Analytics 4)
 *
 * - Ölçüm kimliği admin panelinden girilir (Site İçerikleri → Ziyaretçi Sayacı).
 * - KVKK gereği, ziyaretçi çerez iznini kabul etmeden Google Analytics yüklenmez.
 * - WhatsApp ve telefon butonlarına tıklamalar ayrı olay olarak sayılır.
 */
import { getSiteContent } from '../data/siteContentStore.js';

const consentKey = 'yapyapmatbaa_cookie_consent_v1';
const openEvent = 'yapyapmatbaa-cookie-settings';

let started = false;

/** 'granted' | 'denied' | null (henüz seçim yapılmadı) */
export function getConsent() {
  try {
    return localStorage.getItem(consentKey);
  } catch {
    return null;
  }
}

/** Geçerli ölçüm kimliği (G-XXXXXXX) ya da boş string */
export function getGaId() {
  const id = String(getSiteContent().analytics?.gaId || '').trim();
  return /^G-[A-Z0-9]+$/i.test(id) ? id : '';
}

export function setConsent(value) {
  try {
    localStorage.setItem(consentKey, value);
  } catch {
    /* tarayıcı depolamayı engelliyorsa tercih bu oturumla sınırlı kalır */
  }
  const id = getGaId();
  if (id) window[`ga-disable-${id}`] = value !== 'granted';
  if (value === 'granted') startAnalytics();
}

/** İzin verilmişse ve kimlik tanımlıysa Google Analytics'i yükler. */
export function startAnalytics() {
  const id = getGaId();
  if (!id || started || getConsent() !== 'granted') return;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

function trackEvent(name, params) {
  if (started && typeof window.gtag === 'function') window.gtag('event', name, params);
}

/** WhatsApp ve telefon linklerine yapılan tıklamaları sayar. */
export function setupClickTracking() {
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest?.('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const params = { page_path: window.location.pathname, link_text: link.textContent.trim().slice(0, 60) };
      if (href.includes('wa.me/')) trackEvent('whatsapp_click', params);
      else if (href.startsWith('tel:')) trackEvent('phone_click', params);
    },
    true,
  );
}

/** Çerez tercih kutusunu yeniden açar (KVKK sayfasındaki buton). */
export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent(openEvent));
}

export function subscribeToCookieSettings(callback) {
  window.addEventListener(openEvent, callback);
  return () => window.removeEventListener(openEvent, callback);
}

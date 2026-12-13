import { getSiteContent } from '../data/siteContentStore.js';

export const generalWhatsAppMessage = 'Merhaba, YapyapMatbaa web sitenizden ulaşıyorum. Baskı hizmetleriniz hakkında bilgi almak istiyorum.';

// Numara, admin panelindeki "İletişim" ayarından okunur; böylece tüm butonlar aynı numaraya gider.
const configuredNumber = () => getSiteContent().contact.whatsappNumber;

/** Boşluk ve işaretleri atar; başında 0 olan yurt içi numarayı 90 ile başlatır. */
export function normalizeWhatsAppNumber(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '');
  if (/^0\d{10}$/.test(digits)) return `9${digits}`;
  return digits;
}

export function hasWhatsAppNumber(number = configuredNumber()) {
  return normalizeWhatsAppNumber(number) !== '';
}

export function createWhatsAppUrl(message = generalWhatsAppMessage, number = configuredNumber()) {
  return `https://wa.me/${normalizeWhatsAppNumber(number)}?text=${encodeURIComponent(message)}`;
}

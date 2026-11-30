import { getSiteContent } from '../data/siteContentStore.js';

export const generalWhatsAppMessage = 'Merhaba, YapyapMatbaa web sitenizden ulaşıyorum. Baskı hizmetleriniz hakkında bilgi almak istiyorum.';

// Numara, admin panelindeki "İletişim" ayarından okunur; böylece tüm butonlar aynı numaraya gider.
export function createWhatsAppUrl(message = generalWhatsAppMessage) {
  const number = String(getSiteContent().contact.whatsappNumber || '').replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

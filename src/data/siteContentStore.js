/**
 * Site İçerik Deposu (Site Content Store)
 *
 * Ana sayfadaki düzenlenebilir metinleri merkezi olarak yönetir.
 * Okuma sırası: admin taslağı (localStorage) → yayınlanmış veri (site-data.json) → varsayılan.
 *
 * Veri akışı:
 *   Varsayılan içerik → defaultSiteContent (bundled)
 *   Admin değişiklik yapar → localStorage'a kaydedilir (taslak)
 *   Admin "Siteyi Yayınla" der → public/site-data.json'a yazılır (bkz. publishedData.js)
 */

import { getPublished } from './publishedData.js';

const storageKey = 'yapyapmatbaa_site_content_v1';
const eventName = 'yapyapmatbaa-site-content-changed';

const clone = (v) => JSON.parse(JSON.stringify(v));

// ---------------------------------------------------------------------------
// Varsayılan içerik
// ---------------------------------------------------------------------------

export const defaultSiteContent = {
  hero: {
    badge: 'Tasarım Oluşturmak İçin Ücretsiz Tasarım Desteği!',
    title: 'Markanızı Yansıtan, Akılda Kalıcı Kartvizit ve Baskı Tasarımları',
    description: 'Siz hayal edin, biz tasarlayıp kapınıza kadar gönderelim.',
    ctaButton: "Hemen WhatsApp'tan Bilgi Al",
  },
  services: {
    badge: 'Ürünlerimiz',
    title: 'İhtiyacınıza uygun baskıyı seçin.',
    description:
      'Her ürünün ebat, adet ve üretim seçeneklerini inceleyin; fiyatı seçiminize göre görün.',
  },
  howItWorks: {
    badge: 'Süreç',
    title: 'Nasıl çalışıyoruz?',
    description: 'Fikirden teslimata, yalnızca üç kolay adım.',
    steps: [
      {
        title: 'Bize ulaşın',
        description: "WhatsApp'tan bize ulaşın ve bilgilerinizi gönderin.",
      },
      {
        title: 'Tasarımı onaylayın',
        description: 'Ücretsiz tasarım desteğimizle taslağınızı hazırlayıp onayınıza sunalım.',
      },
      {
        title: 'Kapınıza gelsin',
        description: 'Hızlıca baskıya alıp kargo ile size ulaştıralım.',
      },
    ],
  },
  cta: {
    badge: 'Tasarım desteği ücretsiz',
    title: 'Markanızı baskıda öne çıkarmaya hazır mısınız?',
    description: 'İhtiyacınızı anlatın, size en uygun ürün ve tasarım için hızlıca yardımcı olalım.',
    ctaButton: 'Teklif İste',
  },
  contact: {
    phone: '0543 110 9543',
    phoneHref: 'tel:+905431109543',
    whatsappNumber: '905431109543',
    productionLocation: 'İstanbul / Zeytinburnu',
    // Açık adres (haritada bu konum gösterilir). Boşsa üretim yeri kullanılır.
    address: '',
    // Google Haritalar / Google İşletme profili bağlantısı (isteğe bağlı)
    mapsUrl: '',
    // Altbilgide harita gösterilsin mi?
    showMap: true,
    shippingInfo:
      'Diğer illere gönderimlerde her ürün için ortalama 100 TL kargo ücreti bulunmaktadır.',
    // Boş bırakılan alanlar sitede gösterilmez
    email: '',
    workingHours: '',
  },
  faq: {
    badge: 'Sık sorulan sorular',
    title: 'Aklınıza takılanlar',
    items: [
      {
        question: 'Siparişim kaç günde hazır olur?',
        answer: 'Tasarımı onayladıktan sonra çoğu ürün 2-3 iş gününde baskıdan çıkar. Her ürünün tahmini teslim süresi ürün sayfasında yazar.',
      },
      {
        question: 'Tasarım desteği gerçekten ücretsiz mi?',
        answer: 'Evet. Tasarımınız hazır değilse bilgilerinizi WhatsApp’tan gönderin; taslağı biz hazırlayıp onayınıza sunarız. Onay vermeden baskıya geçmeyiz.',
      },
      {
        question: 'Kendi dosyamı nasıl göndermeliyim?',
        answer: 'PDF, AI veya yüksek çözünürlüklü (300 dpi) JPG/PNG dosyanızı WhatsApp’tan gönderebilirsiniz. Kenarlarda 2-3 mm taşma payı bırakmanız baskının temiz çıkmasını sağlar.',
      },
      {
        question: 'Kargo ücreti ne kadar?',
        answer: 'Diğer illere gönderimlerde her ürün için ortalama 100 TL kargo ücreti bulunur. Kesin tutarı sipariş sırasında söyleriz.',
      },
      {
        question: 'Ödemeyi nasıl yapıyorum?',
        answer: 'Tasarım onayından sonra ödeme bilgilerini WhatsApp’tan iletiriz. Ödeme tamamlanınca siparişiniz baskıya alınır.',
      },
      {
        question: 'Baskı rengi ekrandakiyle aynı mı olur?',
        answer: 'Ekranlar ışık, baskı ise mürekkep kullandığı için renklerde küçük farklar olabilir. Kurumsal renginiz varsa kodunu (CMYK veya Pantone) bize iletin, ona göre basalım.',
      },
    ],
  },
  analytics: {
    // Google Analytics ölçüm kimliği (ör. G-XXXXXXXXXX). Boşsa sayaç çalışmaz.
    gaId: '',
  },
  footer: {
    copyright: '© 2026 Yapyapmatbaa. Tüm hakları saklıdır.',
  },
};

// ---------------------------------------------------------------------------
// Okuma
// ---------------------------------------------------------------------------

/** Birleştirilmiş site içeriğini döndür (varsayılan + admin değişiklikleri) */
/** Varsayılan içerik + yayınlanmış içerik (site-data.json) */
function getBaseContent() {
  const published = getPublished('siteContent');
  return published ? deepMerge(clone(defaultSiteContent), clone(published)) : clone(defaultSiteContent);
}

export function getSiteContent() {
  if (typeof window === 'undefined') return getBaseContent();
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && typeof stored === 'object') {
      return deepMerge(getBaseContent(), stored);
    }
    return getBaseContent();
  } catch {
    return getBaseContent();
  }
}

/** Belirli bir bölümü döndür */
export function getSiteContentSection(section) {
  return getSiteContent()[section];
}

// ---------------------------------------------------------------------------
// Yazma
// ---------------------------------------------------------------------------

function save(content) {
  localStorage.setItem(storageKey, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent(eventName));
}

/** Belirli bir bölümü güncelle */
export function saveSiteContentSection(section, data) {
  const current = getSiteContent();
  current[section] = { ...current[section], ...data };
  save(current);
}

/** Tüm içeriği sıfırla */
export function resetSiteContent() {
  localStorage.removeItem(storageKey);
  window.dispatchEvent(new CustomEvent(eventName));
}

// ---------------------------------------------------------------------------
// Abonelik (reaktif güncellemeler)
// ---------------------------------------------------------------------------

export function subscribeToSiteContent(callback) {
  const update = () => callback(getSiteContent());
  window.addEventListener(eventName, update);
  window.addEventListener('storage', update);
  return () => {
    window.removeEventListener(eventName, update);
    window.removeEventListener('storage', update);
  };
}

// ---------------------------------------------------------------------------
// Yardımcılar
// ---------------------------------------------------------------------------

/** Derin birleştirme — kaynaktaki alanlar hedef üzerine yazılır */
function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key]) &&
      target[key] &&
      typeof target[key] === 'object' &&
      !Array.isArray(target[key])
    ) {
      deepMerge(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

// Ürün detayındaki seçim mantığı ve WhatsApp sipariş mesajı.
// Saf fonksiyonlar: React'e ya da tarayıcıya bağlı değil, testlerde doğrudan çağrılır.
import { formatPrice } from '../data/productStore.js';

const selectorFields = [
  ['model', 'Model'],
  ['size', 'Ebat'],
  ['quantity', 'Adet'],
  ['finish', 'Yüzey'],
  ['cut', 'Kesim'],
];

export const formatQuantity = (value) => new Intl.NumberFormat('tr-TR').format(value);

export const uniqueValues = (variants, field) =>
  [...new Set(variants.map((v) => v[field]).filter((v) => v !== undefined && v !== ''))];

/** Gösterilecek seçiciler. Kartvizitte yalnız model; diğerlerinde ebat, adet, yüzey, kesim. */
export function getSelectors(product, variants) {
  const fields = product.slug === 'kartvizit' ? selectorFields.slice(0, 1) : selectorFields.slice(1);
  return fields.map(([field, label]) => ({ field, label, options: uniqueValues(variants, field) }));
}

// Birden fazla seçeneği olan (yani kullanıcının gerçekten seçtiği) diğer alanlar.
const otherSelectedFields = (selectors, field) =>
  selectors.filter((s) => s.field !== field && s.options.length > 1).map((s) => s.field);

const matchesOthers = (candidate, current, fields) => fields.every((f) => candidate[f] === current[f]);

/** Bu seçenek, diğer seçimler değişmeden seçilebilir mi? */
export function isOptionAvailable({ variants, selectors, current, field, value }) {
  const others = otherSelectedFields(selectors, field);
  return variants.some((c) => c[field] === value && matchesOthers(c, current, others));
}

/**
 * Yeni varyantı seçer. Diğer seçimlerle tam eşleşme yoksa o değere sahip ilk varyanta düşer
 * ve kendiliğinden değişen alanları `changes` içinde döndürür; sessiz değişim olmaz.
 */
export function pickVariant({ variants, selectors, current, field, value }) {
  const others = otherSelectedFields(selectors, field);
  const exact = variants.find((c) => c[field] === value && matchesOthers(c, current, others));
  const next = exact || variants.find((c) => c[field] === value) || current;
  const changes = others
    .filter((f) => next[f] !== current[f])
    .map((f) => ({
      field: f,
      label: selectors.find((s) => s.field === f).label,
      from: current[f],
      to: next[f],
    }));
  return { variant: next, changes };
}

/** "Adet 1.000 olarak güncellendi." gibi kısa not. */
export function formatChangeNote(changes) {
  if (!changes.length) return '';
  const parts = changes.map(
    ({ label, to }) => `${label} ${typeof to === 'number' ? formatQuantity(to) : to}`,
  );
  return `${parts.join(', ')} olarak güncellendi.`;
}

/** WhatsApp'a gidecek sipariş mesajı. */
export function buildOrderMessage({ product, variant, designChoice }) {
  const designText = designChoice === 'file-ready' ? 'Dosyam hazır' : 'Tasarım desteği istiyorum';
  return [
    'Merhaba, YapyapMatbaa üzerinden fiyat almak istiyorum.',
    '',
    `Ürün: ${product.name}`,
    variant.model && `Model: ${variant.model}`,
    variant.size && `Ebat: ${variant.size}`,
    `Adet: ${formatQuantity(variant.quantity)}`,
    variant.paper && `Kağıt: ${variant.paper}`,
    variant.printing && `Baskı: ${variant.printing}`,
    variant.finish && `Yüzey: ${variant.finish}`,
    variant.cut && `Kesim: ${variant.cut}`,
    `Fiyat: ${formatPrice(variant.price)}`,
    product.deliveryTime && `Tahmini Teslim: ${product.deliveryTime}`,
    `Tasarım: ${designText}`,
  ]
    .filter(Boolean)
    .join('\n');
}

/** En ucuz aktif varyant (aktif yoksa tümü arasından). Kart bunu gösterir, detay bununla açılır. */
export function getStartingVariant(variants) {
  const all = variants || [];
  const active = all.filter((v) => v.active !== false);
  const source = active.length ? active : all;
  if (!source.length) return null;
  return source.reduce((a, b) => (Number(b.price) < Number(a.price) ? b : a));
}

/** Kart ve listede gösterilecek başlangıç seçeneği: adet ve fiyat. */
export function getStartingOffer(product) {
  const start = getStartingVariant(product?.variants);
  return start ? { quantity: Number(start.quantity), price: Number(start.price) } : null;
}

/** Sipariş butonunun üstündeki tek satırlık mesaj özeti. */
export function buildOrderSummary({ product, variant, designChoice }) {
  return [
    product.name,
    variant.model,
    variant.size,
    `${formatQuantity(variant.quantity)} adet`,
    formatPrice(variant.price),
    designChoice === 'file-ready' ? 'Dosyam hazır' : 'Tasarım desteği istiyorum',
  ]
    .filter(Boolean)
    .join(' · ');
}

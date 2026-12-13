// Ana sayfa hero'su için ürün verisinden türetilen bilgiler.
// Saf fonksiyonlar: veri yoksa null/boş döner, uydurma değer üretmez.

const PREFERRED_SLUG = 'kartvizit';
const number = new Intl.NumberFormat('tr-TR');

const activeVariants = (product) =>
  (product?.variants || []).filter((v) => v.active !== false && Number(v.price) > 0);

const isUsable = (product) => product?.active !== false && activeVariants(product).length > 0;

// Kartvizit önce, sonra verideki sıra.
function byPreference(products) {
  const list = Array.isArray(products) ? products : [];
  const preferred = list.filter((p) => p.slug === PREFERRED_SLUG);
  return [...preferred, ...list.filter((p) => p.slug !== PREFERRED_SLUG)];
}

/** Hero'daki "adet · fiyat · teslim" satırının ham verisi. */
export function getHeroProof(products) {
  const product = byPreference(products).find(isUsable);
  if (!product) return null;
  const cheapest = activeVariants(product).reduce((a, b) => (Number(b.price) < Number(a.price) ? b : a));
  return {
    slug: product.slug,
    name: product.name,
    quantity: Number(cheapest.quantity),
    price: Number(cheapest.price),
    deliveryTime: product.deliveryTime || '',
  };
}

/** Satırı ekrana yazılacak parçalara çevirir. */
export function formatProofLine(proof) {
  if (!proof) return null;
  return {
    item: `${number.format(proof.quantity)} adet ${proof.name.toLocaleLowerCase('tr-TR')}`,
    price: `${number.format(proof.price)} TL`,
    delivery: proof.deliveryTime ? `${proof.deliveryTime.toLocaleLowerCase('tr-TR')} teslim` : '',
  };
}

/** Hero'da gösterilecek gerçek ürün fotoğrafları (kartvizit önce). */
export function getHeroPhotos(products, limit = 2) {
  return byPreference(products)
    .filter((p) => p.active !== false && p.image)
    .slice(0, limit)
    .map((p) => ({ src: p.image, alt: `${p.name} baskı örneği`, slug: p.slug }));
}

/** Öne çıkan bölümde gösterilen ürün mü? (Tüm ürünler listesinde tekrar edilmez.) */
export const isFeatured = (product) => product.active !== false && (product.featured === true || product.bestSeller === true);

/** Tüm ürünler listesi: aktif ve öne çıkan bölümde gösterilmeyen ürünler. */
export const getOtherProducts = (products) =>
  (Array.isArray(products) ? products : []).filter((p) => p.active !== false && !isFeatured(p));


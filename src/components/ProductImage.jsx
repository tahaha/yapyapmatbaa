import { Printer } from 'lucide-react';
import { useState } from 'react';
import { assetHref } from '../routing/sitePaths.js';

/**
 * Ürün görseli bileşeni.
 *
 * - image alanı boşsa ya da görsel yüklenemezse → sade kâğıt zemin (müşteriye hata metni gösterilmez)
 * - http(s):// ile başlıyorsa doğrudan URL kullanır
 * - aksi hâlde assetHref() ile site base path'e göre çözümler
 * - image prop'u verilirse (galeri) onu gösterir
 * - Fotoğraf karartılmaz, üstüne yazı yazılmaz; ürün adı kartta/başlıkta bir kez yazılır.
 */
/** Görsel yolunu tam adrese çevirir (boşsa null). */
export function resolveImageSrc(path) {
  if (!path) return null;
  return path.startsWith('http://') || path.startsWith('https://') ? path : assetHref(path);
}

/** Detay sayfası alt metni: "Kartvizit – Oval Kesim" ya da yalnız ürün adı. */
const describe = (product, variant) =>
  [product?.name, variant?.model && variant.model !== product?.name ? variant.model : '']
    .filter(Boolean)
    .join(' – ');

export default function ProductImage({ product, variant, image, compact = false }) {
  const src = resolveImageSrc(image || variant?.image || product?.image || '');

  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  const containerClass = compact
    ? 'relative overflow-hidden bg-paper aspect-[4/3]'
    : 'relative overflow-hidden rounded-[18px] border border-rule-soft bg-paper aspect-[4/3] lg:aspect-square';

  if (showPlaceholder) {
    return (
      <div className={containerClass} aria-hidden="true">
        <div className="absolute inset-0 grid place-items-center text-rule-control">
          <Printer size={compact ? 32 : 44} strokeWidth={1.5} />
        </div>
      </div>
    );
  }

  return (
    <div className={containerClass}>
      <img
        src={src}
        // Kartta ad hemen altta yazıyor: görsel tekrar okunmasın.
        alt={compact ? '' : describe(product, variant)}
        className="h-full w-full object-cover"
        loading={compact ? 'lazy' : undefined}
        onError={() => setFailed(true)}
      />
    </div>
  );
}

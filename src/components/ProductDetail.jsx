import { Check, FileCheck2, MessageCircle, Palette, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { createWhatsAppUrl, hasWhatsAppNumber } from '../config/contact.js';
import { formatPrice } from '../data/productStore.js';
import {
  buildOrderMessage,
  buildOrderSummary,
  formatChangeNote,
  formatQuantity,
  getSelectors,
  getStartingVariant,
  isOptionAvailable,
  pickVariant,
} from '../lib/orderMessage.js';
import ProductImage, { resolveImageSrc } from './ProductImage.jsx';
import VariantSelector from './VariantSelector.jsx';

export default function ProductDetail({ product }) {
  // Yalnızca aktif varyantları göster
  const activeVariants = useMemo(
    () => product.variants.filter((v) => v.active !== false),
    [product.variants],
  );
  const displayVariants = activeVariants.length ? activeVariants : product.variants;

  // Kartta gösterilen en ucuz seçenekle aç: müşteri tıklayınca aynı fiyatı görür.
  const [variant, setVariant] = useState(() => getStartingVariant(displayVariants));
  const [designChoice, setDesignChoice] = useState('design-support');
  const [activeImage, setActiveImage] = useState(0);
  const [changeNote, setChangeNote] = useState('');

  // Ana görsel (varyanta özel varsa o) + galeri görselleri
  const images = [variant.image || product.image, ...(product.gallery || [])].filter(Boolean);
  const currentImage = images[activeImage] || images[0];

  // Kartvizit: model seçici; diğerleri: ebat, adet, yüzey, kesim
  const selectors = useMemo(() => getSelectors(product, displayVariants), [product, displayVariants]);

  const selectVariant = (field, value) => {
    const { variant: next, changes } = pickVariant({
      variants: displayVariants,
      selectors,
      current: variant,
      field,
      value,
    });
    if (next.image) setActiveImage(0);
    setVariant(next);
    setChangeNote(formatChangeNote(changes));
  };

  const messageLines = buildOrderMessage({ product, variant, designChoice });
  const summary = buildOrderSummary({ product, variant, designChoice });
  const orderUrl = createWhatsAppUrl(messageLines);
  const canOrder = hasWhatsAppNumber();

  const specs = [
    ['Baskı', variant.printing],
    ['Kağıt', variant.paper],
    ['Ebat', variant.size],
    ['Adet', formatQuantity(variant.quantity)],
    ['Yüzey', variant.finish],
    ['Kesim', variant.cut],
  ].filter(([, value]) => value);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-12">
      <div>
        <ProductImage key={currentImage} product={product} variant={variant} image={currentImage} />
        {images.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Ürün fotoğrafları">
            {images.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(i)}
                aria-label={`${i + 1}. fotoğrafı göster`}
                aria-current={img === currentImage}
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-paper transition sm:h-20 sm:w-20 ${
                  img === currentImage ? 'border-ink' : 'border-rule-soft hover:border-rule-control'
                }`}
              >
                <img src={resolveImageSrc(img)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
        {product.features?.length > 0 && (
          <ul className="mt-5 hidden gap-x-6 gap-y-2 sm:flex sm:flex-wrap">
            {product.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm font-bold text-ink">
                <Check size={16} className="shrink-0" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="min-w-0">
        {product.category && product.category !== product.name && (
          <p className="mb-1 text-sm font-bold text-ink-muted">{product.category}</p>
        )}
        <h1 className="text-4xl font-black tracking-[-0.03em] text-balance text-ink sm:text-5xl">{product.name}</h1>
        <p className="mt-4 leading-7 text-pretty text-ink-muted">{product.description}</p>

        <div className="mt-7 space-y-5">
          {selectors.map((selector) => (
            <VariantSelector
              key={selector.field}
              label={selector.label}
              options={selector.options}
              value={variant[selector.field]}
              isAvailable={(value) =>
                isOptionAvailable({
                  variants: displayVariants,
                  selectors,
                  current: variant,
                  field: selector.field,
                  value,
                })
              }
              onChange={(value) => selectVariant(selector.field, value)}
            />
          ))}
        </div>

        <div className="mt-7 rounded-[18px] border border-rule-soft bg-card p-5 sm:p-6">
          <p className="text-sm font-bold text-ink-muted">Seçiminize göre fiyat</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-3 text-ink" aria-live="polite">
            <span className="text-base font-bold">{formatQuantity(variant.quantity)} adet</span>
            <span className="text-4xl font-black tracking-[-0.02em] tabular-nums text-proof-red">{formatPrice(variant.price)}</span>
          </p>
          <p className={`text-sm font-bold text-ink ${changeNote ? 'mt-2' : ''}`} role="status">
            {changeNote}
          </p>
          {product.deliveryTime && (
            <p className="mt-3 flex items-center gap-2 text-sm font-bold text-ink">
              <Truck size={17} aria-hidden="true" /> Tahmini teslim: {product.deliveryTime}
            </p>
          )}
          <p className="mt-2 text-xs leading-5 text-ink-muted">Kargo ücreti teslimat iline göre ayrıca hesaplanır.</p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 border-t border-rule-soft">
          {specs.map(([label, value]) => (
            <div key={label} className="border-b border-rule-soft py-3">
              <dt className="text-xs font-bold text-ink-muted">{label}</dt>
              <dd className="mt-1 text-sm font-extrabold leading-5 text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <section className="rounded-[18px] border border-rule-soft bg-card p-5 sm:p-8 lg:col-span-2" aria-labelledby="siparis-baslik">
        <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 id="siparis-baslik" className="flex items-center gap-3 text-2xl font-black tracking-[-0.02em] text-ink">
              <Palette size={24} aria-hidden="true" /> Ücretsiz Tasarım Desteği
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Tasarımınız hazır değil mi? Siparişinizle birlikte ücretsiz tasarım desteği alın.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row" role="group" aria-label="Tasarım dosyası">
              {[
                ['file-ready', 'Dosyam Hazır', FileCheck2],
                ['design-support', 'Tasarım Desteği İstiyorum', Palette],
              ].map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDesignChoice(value)}
                  aria-pressed={designChoice === value}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-extrabold transition ${
                    designChoice === value
                      ? 'border-ink bg-ink text-card'
                      : 'border-rule-control bg-card text-ink hover:border-ink'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          {canOrder ? (
            <div className="lg:max-w-sm">
              <p className="mb-2 text-sm leading-6 text-ink-muted">
                <span className="font-bold text-ink">WhatsApp'a gidecek:</span> {summary}
              </p>
              <a
                href={orderUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 py-4 font-extrabold text-card transition hover:bg-ink-muted"
              >
                <MessageCircle size={21} className="text-whatsapp-icon-on-ink" aria-hidden="true" /> WhatsApp'tan Sipariş Ver
              </a>
            </div>
          ) : (
            <p className="rounded-xl border border-rule-control bg-paper px-5 py-4 text-sm font-bold text-ink lg:max-w-xs">
              WhatsApp siparişi şu an kapalı. Lütfen daha sonra tekrar deneyin.
            </p>
          )}
        </div>
      </section>

      {/* Telefonda altta sabit sipariş çubuğu */}
      {canOrder && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/15 bg-ink px-4 py-3 text-card lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <p className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-xs font-bold text-paper/80">
                {[variant.model, variant.size, `${formatQuantity(variant.quantity)} adet`].filter(Boolean).join(' · ')}
              </span>
              <span className="whitespace-nowrap text-base font-black tabular-nums min-[360px]:text-xl">{formatPrice(variant.price)}</span>
            </p>
            <a
              href={orderUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-12 shrink-0 items-center gap-2 rounded-xl bg-card px-3 text-[13px] font-extrabold text-ink min-[360px]:px-4 min-[360px]:text-sm"
            >
              <MessageCircle size={19} className="hidden text-whatsapp-icon min-[360px]:block" aria-hidden="true" /> WhatsApp'tan Sipariş Ver
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

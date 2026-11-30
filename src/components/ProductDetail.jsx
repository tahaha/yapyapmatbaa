import { Check, Clock, FileCheck2, MessageCircle, Palette, Truck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { createWhatsAppUrl } from '../config/contact.js';
import { formatPrice } from '../data/productStore.js';
import ProductImage, { resolveImageSrc } from './ProductImage.jsx';
import VariantSelector from './VariantSelector.jsx';

const selectorFields = [
  ['model', 'Model'],
  ['size', 'Ebat'],
  ['quantity', 'Adet'],
  ['finish', 'Yüzey'],
  ['cut', 'Kesim'],
];

const uniqueValues = (variants, field) =>
  [...new Set(variants.map((v) => v[field]).filter((v) => v !== undefined && v !== ''))];

export default function ProductDetail({ product }) {
  // Yalnızca aktif varyantları göster
  const activeVariants = useMemo(
    () => product.variants.filter((v) => v.active !== false),
    [product.variants],
  );
  const displayVariants = activeVariants.length ? activeVariants : product.variants;

  const [variant, setVariant] = useState(displayVariants[0]);
  const [designChoice, setDesignChoice] = useState('design-support');
  const [activeImage, setActiveImage] = useState(0);

  // Ana görsel (varyanta özel varsa o) + galeri görselleri
  const images = [variant.image || product.image, ...(product.gallery || [])].filter(Boolean);
  const currentImage = images[activeImage] || images[0];

  // Kartvizit: model seçici; diğerleri: ebat, adet, yüzey, kesim
  const selectors = useMemo(
    () =>
      (product.slug === 'kartvizit' ? selectorFields.slice(0, 1) : selectorFields.slice(1)).map(
        ([field, label]) => ({
          field,
          label,
          options: uniqueValues(displayVariants, field),
        }),
      ),
    [product.slug, displayVariants],
  );

  const selectVariant = (field, value) => {
    const otherFields = selectors
      .filter((s) => s.field !== field && s.options.length > 1)
      .map((s) => s.field);
    const exact = displayVariants.find(
      (c) => c[field] === value && otherFields.every((other) => c[other] === variant[other]),
    );
    const next = exact || displayVariants.find((c) => c[field] === value) || variant;
    if (next.image) setActiveImage(0);
    setVariant(next);
  };

  const designText = designChoice === 'file-ready' ? 'Dosyam hazır' : 'Tasarım desteği istiyorum';
  const messageLines = [
    'Merhaba, YapyapMatbaa üzerinden fiyat almak istiyorum.',
    '',
    `Ürün: ${product.name}`,
    variant.model && `Model: ${variant.model}`,
    variant.size && `Ebat: ${variant.size}`,
    `Adet: ${new Intl.NumberFormat('tr-TR').format(variant.quantity)}`,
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

  const specs = [
    ['Baskı', variant.printing],
    ['Kağıt', variant.paper],
    ['Ebat', variant.size],
    ['Adet', new Intl.NumberFormat('tr-TR').format(variant.quantity)],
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
                className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#e8efeb] transition sm:h-20 sm:w-20 ${
                  img === currentImage ? 'border-[#17c964]' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={resolveImageSrc(img)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
        <div className="mt-5 hidden grid-cols-3 gap-3 sm:grid">
          {product.features?.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-3 text-xs font-bold text-slate-600"
            >
              <Check size={15} className="shrink-0 text-[#17c964]" />
              {feature}
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <p className="text-xs font-black uppercase tracking-[.18em] text-[#11984b]">{product.category}</p>
        <h1 className="mt-2 text-4xl font-black tracking-[-0.05em] text-[#071b2b] sm:text-5xl">{product.name}</h1>
        <p className="mt-4 leading-7 text-slate-500">{product.description}</p>

        <div className="mt-7 space-y-5">
          {selectors.map((selector) => (
            <VariantSelector
              key={selector.field}
              label={selector.label}
              options={selector.options}
              value={variant[selector.field]}
              onChange={(value) => selectVariant(selector.field, value)}
            />
          ))}
        </div>

        <div className="mt-7 rounded-3xl bg-[#071b2b] p-5 text-white sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Seçiminize göre fiyat</p>
          <p className="mt-1 text-4xl font-black tracking-[-0.05em] text-[#54e98f]">{formatPrice(variant.price)}</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">Kargo ücreti teslimat iline göre ayrıca hesaplanır.</p>
        </div>

        {/* Tahmini teslim suresi */}
        {product.deliveryTime && (
          <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#17c964]/20 bg-[#edf9f2] p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#17c964]/15 text-[#11984b]">
              <Truck size={19} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#11984b]">Tahmini Teslim</p>
              <p className="mt-0.5 text-sm font-extrabold text-[#071b2b]">{product.deliveryTime}</p>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-2 gap-3">
          {specs.map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</p>
              <p className="mt-1.5 text-sm font-extrabold leading-5 text-[#102331]">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="rounded-[2rem] border border-[#17c964]/25 bg-[#edf9f2] p-5 sm:p-8 lg:col-span-2">
        <div className="grid gap-7 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#17c964] text-[#071b2b]">
              <Palette size={23} />
            </span>
            <h2 className="mt-5 text-2xl font-black tracking-[-0.035em] text-[#071b2b]">Ücretsiz Tasarım Desteği</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tasarımınız hazır değil mi? Siparişinizle birlikte ücretsiz tasarım desteği alın.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              {[
                ['file-ready', 'Dosyam Hazır', FileCheck2],
                ['design-support', 'Tasarım Desteği İstiyorum', Palette],
              ].map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDesignChoice(value)}
                  className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-extrabold transition ${
                    designChoice === value
                      ? 'border-[#17c964] bg-white text-[#087a3a] shadow-sm'
                      : 'border-transparent bg-[#dfece5] text-slate-600 hover:bg-white'
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <a
            href={createWhatsAppUrl(messageLines)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-[#17c964] px-6 py-4 font-extrabold text-[#061c13] shadow-[0_12px_28px_rgba(23,201,100,.25)] transition hover:-translate-y-1 hover:bg-[#21d970] lg:w-auto"
          >
            <MessageCircle size={21} /> WhatsApp'tan Sipariş Ver
          </a>
        </div>
      </section>
    </div>
  );
}

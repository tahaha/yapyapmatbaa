import { ArrowRight } from 'lucide-react';
import { formatPrice } from '../data/productStore.js';
import { formatQuantity, getStartingOffer } from '../lib/orderMessage.js';
import { productHref } from '../routing/sitePaths.js';
import ProductImage from './ProductImage.jsx';

export default function ProductCard({ product }) {
  const offer = getStartingOffer(product);

  return (
    <a
      href={productHref(product.slug)}
      className="group flex flex-col overflow-hidden rounded-[18px] border border-rule-soft bg-card transition hover:border-rule-control focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ink/20"
    >
      <ProductImage product={product} compact />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-black tracking-[-0.02em] text-ink">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-pretty text-ink-muted">{product.description}</p>
        {offer && (
          <p className="mt-5 flex flex-wrap items-baseline gap-x-2 text-sm font-bold text-ink">
            <span>{formatQuantity(offer.quantity)} adet</span>
            <span className="text-xl font-black tabular-nums text-proof-red">{formatPrice(offer.price)}</span>
            <span className="w-full text-xs font-semibold text-ink-muted">en uygun seçenek</span>
          </p>
        )}
        <div className="mt-auto pt-5">
          <span className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-extrabold text-card transition group-hover:bg-ink-muted">
            Ürünü İncele <ArrowRight size={17} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  );
}

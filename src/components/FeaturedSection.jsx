import { isFeatured } from '../lib/heroProof.js';
import ProductCard from './ProductCard.jsx';

export default function FeaturedSection({ products }) {
  const featured = products.filter(isFeatured);
  if (featured.length === 0) return null;

  return (
    <section className="scroll-mt-8 bg-card py-16 sm:py-20" aria-labelledby="one-cikanlar">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
          <h2 id="one-cikanlar" className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">
            En çok tercih edilenler.
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-right">
            Müşterilerimizin en çok talep ettiği ürünleri keşfedin.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

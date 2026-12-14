import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import ProductDetail from '../components/ProductDetail.jsx';
import { hasWhatsAppNumber } from '../config/contact.js';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useProducts } from '../hooks/useProducts.js';
import { homeHref, productsHref } from '../routing/sitePaths.js';

export default function ProductDetailPage({ slug }) {
  const product = useProducts().find((item) => item.slug === slug && item.active);
  useEffect(() => { document.title = product ? `${product.name} | YapyapMatbaa` : 'Ürün Bulunamadı | YapyapMatbaa'; }, [product]);
  if (!product) {
    return (
      <main className="min-h-screen bg-paper text-ink">
        <SiteHeader solid />
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <h1 className="text-4xl font-black tracking-[-0.03em]">Ürün bulunamadı</h1>
          <p className="mt-4 text-ink-muted">Bu ürün pasif olabilir veya adresi değişmiş olabilir.</p>
          <a href={productsHref} className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-ink px-5 font-extrabold text-card hover:bg-ink-muted">Ürünlere Dön</a>
        </div>
        <SiteFooter />
      </main>
    );
  }
  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader solid />
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav className="mb-8 flex flex-wrap items-center gap-1.5 text-sm font-bold text-ink-muted" aria-label="Breadcrumb">
            <a href={homeHref} className="underline-offset-4 hover:text-ink hover:underline">Ana Sayfa</a>
            <ChevronRight size={14} aria-hidden="true" />
            <a href={productsHref} className="underline-offset-4 hover:text-ink hover:underline">Ürünler</a>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-ink" aria-current="page">{product.name}</span>
          </nav>
          <ProductDetail product={product} />
        </div>
      </section>
      <SiteFooter />
      {/* Telefondaki sabit sipariş çubuğu footer'ın sonunu örtmesin */}
      {hasWhatsAppNumber() && <div className="h-20 bg-ink lg:hidden" aria-hidden="true" />}
    </main>
  );
}

import { ChevronRight, PackageSearch } from 'lucide-react';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { getActiveCategories } from '../data/categoryStore.js';
import { useProducts } from '../hooks/useProducts.js';
import { homeHref } from '../routing/sitePaths.js';

export default function ProductsPage() {
  const products = useProducts().filter((product) => product.active);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const inCategory = (product, cat) => product.categoryId === cat.id || product.category === cat.name;
  // Sadece içinde ürün olan kategorileri göster
  const categories = getActiveCategories().filter((cat) => products.some((p) => inCategory(p, cat)));

  useEffect(() => {
    document.title = 'Ürünler | YapyapMatbaa';
  }, []);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => inCategory(p, categories.find((c) => c.id === selectedCategory) || { id: selectedCategory }));

  return (
    <main className="min-h-screen bg-paper text-ink">
      <SiteHeader solid />

      {/* Baslik */}
      <section className="border-b border-rule-soft pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav className="flex items-center gap-1.5 text-sm font-bold text-ink-muted" aria-label="Breadcrumb">
            <a href={homeHref} className="underline-offset-4 hover:text-ink hover:underline">Ana Sayfa</a>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-ink" aria-current="page">Ürünler</span>
          </nav>
          <h1 className="mt-6 max-w-3xl text-4xl font-black tracking-[-0.03em] text-balance sm:text-6xl">
            Markanıza uygun ürünü seçin.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-pretty text-ink-muted sm:text-lg">
            Ebat, adet ve üretim seçeneklerini ürün sayfasında belirleyin; fiyatınız anında güncellensin.
          </p>
        </div>
      </section>

      {/* Urunler */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="sr-only">Ürün listesi</h2>
          {/* Kategori filtresi */}
          {categories.length > 0 && (
            <div className="mb-8 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition ${
                  selectedCategory === 'all'
                    ? 'border-ink bg-ink text-card'
                    : 'border-rule-control bg-card text-ink hover:border-ink'
                }`}
              >
                Tümü
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={selectedCategory === cat.id}
                  className={`min-h-11 rounded-full border px-4 py-2 text-sm font-bold transition ${
                    selectedCategory === cat.id
                      ? 'border-ink bg-ink text-card'
                      : 'border-rule-control bg-card text-ink hover:border-ink'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="rounded-[18px] border border-dashed border-rule-control bg-card px-6 py-14 text-center">
              <PackageSearch className="mx-auto text-ink-muted" size={38} aria-hidden="true" />
              <p className="mt-4 font-extrabold">
                {selectedCategory === 'all' ? 'Aktif ürün bulunmuyor.' : 'Bu kategoride ürün bulunmuyor.'}
              </p>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="mt-3 min-h-11 text-sm font-extrabold text-ink underline underline-offset-4"
                >
                  Tüm ürünleri göster
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

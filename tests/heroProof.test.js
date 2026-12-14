import { describe, expect, it } from 'vitest';
import { defaultProducts } from '../src/data/products.js';
import { formatProofLine, getHeroPhotos, getHeroProof, getOtherProducts, isFeatured } from '../src/lib/heroProof.js';

const product = (overrides = {}) => ({
  slug: 'kartvizit',
  name: 'Kartvizit',
  image: 'images/products/kartvizit.webp',
  active: true,
  deliveryTime: '2-3 İş Günü',
  variants: [
    { quantity: 1000, price: 900, active: true },
    { quantity: 500, price: 700, active: true },
    { quantity: 250, price: 100, active: false },
  ],
  ...overrides,
});

describe('getHeroProof', () => {
  it('kartvizitin en ucuz aktif varyantını seçer', () => {
    expect(getHeroProof([product()])).toEqual({
      slug: 'kartvizit',
      name: 'Kartvizit',
      quantity: 500,
      price: 700,
      deliveryTime: '2-3 İş Günü',
    });
  });

  it('kartvizit yoksa aktif varyantı olan ilk aktif ürünü kullanır', () => {
    const brosur = product({ slug: 'brosur', name: 'Broşür' });
    const pasif = product({ slug: 'kartvizit', active: false });
    expect(getHeroProof([pasif, brosur])?.slug).toBe('brosur');
  });

  it('veri yoksa null döner, uydurma değer üretmez', () => {
    expect(getHeroProof([])).toBeNull();
    expect(getHeroProof(undefined)).toBeNull();
    expect(getHeroProof([product({ variants: [{ quantity: 1, price: 5, active: false }] })])).toBeNull();
    expect(getHeroProof([product({ variants: [{ quantity: 1000, price: 0, active: true }] })])).toBeNull();
  });

  it('gerçek ürün verisinde kartvizit fiyatını verir', () => {
    const kartvizit = defaultProducts.find((p) => p.slug === 'kartvizit');
    const active = kartvizit.variants.filter((v) => v.active !== false);
    const cheapest = Math.min(...active.map((v) => v.price));
    const proof = getHeroProof(defaultProducts);
    expect(proof.slug).toBe('kartvizit');
    expect(proof.price).toBe(cheapest);
    expect(active.some((v) => v.price === proof.price && v.quantity === proof.quantity)).toBe(true);
  });
});

describe('formatProofLine', () => {
  it('adet, ürün, fiyat ve teslim parçalarını verir', () => {
    expect(formatProofLine(getHeroProof([product()]))).toEqual({
      item: '500 adet kartvizit',
      price: '700 TL',
      delivery: '2-3 iş günü teslim',
    });
  });

  it('teslim süresi yoksa o parça boş kalır', () => {
    const line = formatProofLine(getHeroProof([product({ deliveryTime: '' })]));
    expect(line.delivery).toBe('');
    expect(line.item).toBe('500 adet kartvizit');
  });

  it('binlik ayırıcı kullanır', () => {
    const line = formatProofLine({ name: 'Broşür', quantity: 1000, price: 1200, deliveryTime: '' });
    expect(line).toMatchObject({ item: '1.000 adet broşür', price: '1.200 TL' });
  });

  it('kanıt yoksa null döner', () => {
    expect(formatProofLine(null)).toBeNull();
  });
});

describe('getHeroPhotos', () => {
  it('görseli olan aktif ürünlerden en fazla 2 fotoğraf verir, kartvizit önce', () => {
    const list = [
      product({ slug: 'brosur', name: 'Broşür', image: 'b.webp' }),
      product({ slug: 'magnet', name: 'Magnet', image: '' }),
      product({ slug: 'afis', name: 'Afiş', image: 'a.webp', active: false }),
      product({ slug: 'kartvizit', name: 'Kartvizit', image: 'k.webp' }),
      product({ slug: 'etiket', name: 'Etiket', image: 'e.webp' }),
    ];
    expect(getHeroPhotos(list)).toEqual([
      { src: 'k.webp', alt: 'Kartvizit baskı örneği', slug: 'kartvizit' },
      { src: 'b.webp', alt: 'Broşür baskı örneği', slug: 'brosur' },
    ]);
  });

  it('görsel yoksa boş liste', () => {
    expect(getHeroPhotos([product({ image: '' })])).toEqual([]);
  });
});

describe('getOtherProducts (F9)', () => {
  it('öne çıkan ve pasif ürünleri listeden çıkarır, sırayı korur', () => {
    const list = [
      { slug: 'a', active: true, featured: true },
      { slug: 'b', active: true },
      { slug: 'c', active: true, bestSeller: true },
      { slug: 'd', active: false },
      { slug: 'e', active: true },
    ];
    expect(getOtherProducts(list).map((p) => p.slug)).toEqual(['b', 'e']);
  });

  it('öne çıkanlarla birlikte her aktif ürün tam bir kez görünür', () => {
    const list = defaultProducts.map((p, i) => ({ ...p, featured: i % 2 === 0 }));
    const featured = list.filter(isFeatured).map((p) => p.slug);
    const others = getOtherProducts(list).map((p) => p.slug);
    expect([...featured, ...others].sort()).toEqual(list.filter((p) => p.active !== false).map((p) => p.slug).sort());
  });

  it('hepsi öne çıkansa boş liste, veri yoksa boş liste', () => {
    expect(getOtherProducts([{ slug: 'a', active: true, featured: true }])).toEqual([]);
    expect(getOtherProducts(undefined)).toEqual([]);
  });
});

describe('isFeatured', () => {
  it('featured veya bestSeller ürünü öne çıkan sayar', () => {
    expect(isFeatured({ active: true, featured: true })).toBe(true);
    expect(isFeatured({ active: true, bestSeller: true })).toBe(true);
    expect(isFeatured({ active: true })).toBe(false);
    expect(isFeatured({ active: false, featured: true })).toBe(false);
  });
});

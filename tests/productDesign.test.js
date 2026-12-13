import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const files = [
  'src/components/ProductCard.jsx',
  'src/components/ProductImage.jsx',
  'src/components/ProductDetail.jsx',
  'src/components/VariantSelector.jsx',
  'src/pages/ProductsPage.jsx',
  'src/pages/ProductDetailPage.jsx',
];
const src = Object.fromEntries(files.map((f) => [f, read(f)]));

describe('ürün sayfaları: C6 tasarımı', () => {
  it('eski yeşil/lacivert renkler ve renkli gölgeler yok', () => {
    for (const [file, code] of Object.entries(src)) {
      expect(code, file).not.toMatch(
        /#17c964|#11984b|#54e98f|#071b2b|#21d970|#087a3a|#edf9f2|#e8efeb|#061c13|#102331|#f6f8f7|#ffd479|#dfece5|#7aab8e/i,
      );
      expect(code, file).not.toMatch(/rgba\(23,\s*201/);
    }
  });

  it('başlık üstü büyük harfli etiket yok', () => {
    for (const [file, code] of Object.entries(src)) {
      expect(code, file).not.toMatch(/uppercase tracking-\[\.18em\]/);
    }
  });

  it('fotoğraflarda karartma ve opaklık yok (F4)', () => {
    const image = src['src/components/ProductImage.jsx'];
    expect(image).not.toMatch(/bg-gradient-to-t|opacity-\d/);
  });

  it("müşteriye 'Görsel Eklenmedi' yazmaz, ad görselin üstüne tekrar yazılmaz (F5, F17)", () => {
    const image = src['src/components/ProductImage.jsx'];
    expect(image).not.toContain('Görsel Eklenmedi');
    expect(image).not.toMatch(/\{label\}/);
  });

  it('alt metin "görseli" kalıbıyla tekrarlanmaz (F28)', () => {
    expect(src['src/components/ProductImage.jsx']).not.toMatch(/görseli`/);
  });

  it('kartta fiyat adetle yazılır (F3)', () => {
    expect(src['src/components/ProductCard.jsx']).toMatch(/getStartingOffer\(product\)/);
    expect(src['src/components/ProductCard.jsx']).toMatch(/\} adet</);
    expect(src['src/components/ProductCard.jsx']).not.toContain("'den başlayan");
  });

  it('kategori chip\'leri en az 44px (F18)', () => {
    const chips = [...src['src/pages/ProductsPage.jsx'].matchAll(/<button[\s\S]*?className=\{?[`"]([^`"]*)/g)].map((m) => m[1]);
    expect(chips.length).toBeGreaterThan(0);
    for (const cls of chips) expect(cls).toMatch(/min-h-11|min-h-12/);
  });

  it('telefonda altta sabit sipariş çubuğu ve mesaj özeti var (F2, F7, F12)', () => {
    const detail = src['src/components/ProductDetail.jsx'];
    expect(detail).toMatch(/fixed inset-x-0 bottom-0[^"`]*lg:hidden|lg:hidden[^"`]*fixed inset-x-0 bottom-0/);
    expect(detail).toMatch(/buildOrderSummary\(/);
    expect(detail).toMatch(/useState\(\(\) => getStartingVariant\(displayVariants\)\)/);
    expect((detail.match(/WhatsApp'tan Sipariş Ver/g) || []).length).toBeGreaterThanOrEqual(2);
  });
});

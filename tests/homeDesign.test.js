import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const files = [
  'src/App.jsx',
  'src/components/FeaturedSection.jsx',
  'src/components/CampaignSection.jsx',
  'src/components/ReviewsSection.jsx',
  'src/components/InstagramSection.jsx',
  'src/components/FaqSection.jsx',
];
const sources = Object.fromEntries(files.map((f) => [f, read(f)]));
const app = sources['src/App.jsx'];

describe('ana sayfa: C6 tasarımı', () => {
  it("hero vurgusu koda sabit 'Akılda Kalıcı' metnine bağlı değil (F27)", () => {
    expect(app).not.toContain('Akılda Kalıcı');
  });

  it('hero fiyat satırı ürün verisinden gelir (F8)', () => {
    expect(app).toMatch(/getHeroProof\(/);
    expect(app).toMatch(/getHeroPhotos\(/);
  });

  it('ızgara, glow ve parlama sınıfları yok', () => {
    for (const [file, src] of Object.entries(sources)) {
      expect(src, file).not.toMatch(/hero-grid|hero-glow|cta-shine/);
    }
  });

  it('eski yeşil/lacivert renkler ve renkli gölgeler yok', () => {
    for (const [file, src] of Object.entries(sources)) {
      expect(src, file).not.toMatch(/#17c964|#11984b|#54e98f|#071b2b|#21d970|#75f0a5|#17a755|#0c293b|#edf9f2|#061c13/i);
      expect(src, file).not.toMatch(/shadow-\[[^\]]*rgba\(23,\s*201/);
    }
  });

  it('başlık üstü büyük harfli etiket yok', () => {
    for (const [file, src] of Object.entries(sources)) {
      expect(src, file).not.toMatch(/uppercase tracking-\[\.18em\]/);
    }
  });

  it("WhatsApp butonlarında yalnız iki etiket var (F6)", () => {
    expect(app).not.toMatch(/content\.(hero|cta)\.ctaButton/);
    const labels = [...app.matchAll(/WhatsApp'tan [^"<{}\n]*/g)].map(([m]) => m.trim());
    expect(labels.length).toBeGreaterThan(0);
    for (const label of labels) {
      expect(["WhatsApp'tan Yaz", "WhatsApp'tan Sipariş Ver"]).toContain(label);
    }
  });

  it('Instagram açıklaması hover olmadan da görünür (F16)', () => {
    const insta = sources['src/components/InstagramSection.jsx'];
    expect(insta).not.toMatch(/opacity-0/);
  });

  it('öne çıkan ürünler tüm ürünler listesinde tekrar edilmez (F9)', () => {
    expect(app).toMatch(/getOtherProducts\(products\)/);
    expect(sources['src/components/FeaturedSection.jsx']).toMatch(/isFeatured/);
  });
});

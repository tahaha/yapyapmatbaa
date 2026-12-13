import { describe, expect, it } from 'vitest';
import {
  buildOrderMessage,
  buildOrderSummary,
  formatChangeNote,
  formatQuantity,
  getStartingOffer,
  getStartingVariant,
  getSelectors,
  isOptionAvailable,
  pickVariant,
} from '../src/lib/orderMessage.js';

const v = (id, size, quantity, price) => ({
  id,
  size,
  quantity,
  price,
  paper: '115 gr Kuşe',
  printing: 'Ön 4 Renk / Arka 4 Renk',
  finish: 'Selefonsuz',
  cut: 'Düz Kesim',
  active: true,
});

// Gerçek broşür verisinin bir kesiti: A7'de 5.000 adet yok.
const brosur = {
  name: 'Broşür',
  slug: 'brosur',
  deliveryTime: '2-3 İş Günü',
  variants: [
    v('A7-1', 'A7', 1000, 1200),
    v('A7-2', 'A7', 2000, 1800),
    v('A5-1', 'A5', 1000, 1300),
    v('A5-2', 'A5', 2000, 2000),
    v('A5-5', 'A5', 5000, 4000),
  ],
};

const kartvizit = {
  name: 'Kartvizit',
  slug: 'kartvizit',
  variants: [
    { id: 'K1', model: 'Standart Düz Kesim', size: '8,3 × 5,1 cm', quantity: 1000, paper: '350 gr Mat Kuşe', price: 700, finish: 'Mat Selefon', cut: 'Düz Kesim' },
    { id: 'K2', model: 'Oval Kesim', size: '8,3 × 5,1 cm', quantity: 1000, paper: '350 gr Mat Kuşe', price: 800, finish: 'Mat Selefon', cut: 'Oval Kesim' },
  ],
};

const find = (id) => brosur.variants.find((x) => x.id === id);
const selectors = getSelectors(brosur, brosur.variants);

describe('getSelectors', () => {
  it('broşürde ebat ve adet seçicisini birden çok seçenekle verir', () => {
    const byField = Object.fromEntries(selectors.map((s) => [s.field, s.options]));
    expect(byField.size).toEqual(['A7', 'A5']);
    expect(byField.quantity).toEqual([1000, 2000, 5000]);
  });

  it('kartvizitte yalnız model seçicisini verir', () => {
    expect(getSelectors(kartvizit, kartvizit.variants).map((s) => s.field)).toEqual(['model']);
  });
});

describe('isOptionAvailable', () => {
  const args = { variants: brosur.variants, selectors };

  it('A7 seçiliyken 5.000 adet seçilemez', () => {
    expect(isOptionAvailable({ ...args, current: find('A7-1'), field: 'quantity', value: 5000 })).toBe(false);
  });

  it('A7 seçiliyken 2.000 adet seçilebilir', () => {
    expect(isOptionAvailable({ ...args, current: find('A7-1'), field: 'quantity', value: 2000 })).toBe(true);
  });

  it('5.000 adet seçiliyken A7 seçilemez, A5 seçilebilir', () => {
    expect(isOptionAvailable({ ...args, current: find('A5-5'), field: 'size', value: 'A7' })).toBe(false);
    expect(isOptionAvailable({ ...args, current: find('A5-5'), field: 'size', value: 'A5' })).toBe(true);
  });
});

describe('pickVariant', () => {
  const args = { variants: brosur.variants, selectors };

  it('tam eşleşme varsa diğer seçimler değişmez', () => {
    const result = pickVariant({ ...args, current: find('A5-1'), field: 'size', value: 'A7' });
    expect(result.variant.id).toBe('A7-1');
    expect(result.changes).toEqual([]);
  });

  it('eşleşme yoksa değişen alanı haber verir (A5 + 5.000 → A7)', () => {
    const result = pickVariant({ ...args, current: find('A5-5'), field: 'size', value: 'A7' });
    expect(result.variant.size).toBe('A7');
    expect(result.changes).toEqual([{ field: 'quantity', label: 'Adet', from: 5000, to: 1000 }]);
  });

  it('değeri hiç olmayan seçenekte mevcut varyant kalır', () => {
    const result = pickVariant({ ...args, current: find('A7-1'), field: 'size', value: 'A0' });
    expect(result.variant.id).toBe('A7-1');
    expect(result.changes).toEqual([]);
  });
});

describe('formatChangeNote', () => {
  it('değişikliği okunur cümleye çevirir', () => {
    expect(formatChangeNote([{ field: 'quantity', label: 'Adet', from: 5000, to: 1000 }])).toBe(
      'Adet 1.000 olarak güncellendi.',
    );
    expect(formatChangeNote([])).toBe('');
  });
});

describe('buildOrderMessage', () => {
  it('ürün adını ve seçilen varyantı içerir', () => {
    const text = buildOrderMessage({ product: brosur, variant: find('A5-2'), designChoice: 'design-support' });
    expect(text).toContain('Ürün: Broşür');
    expect(text).toContain('Ebat: A5');
    expect(text).toContain('Adet: 2.000');
    expect(text).toContain('Fiyat: 2.000 TL');
    expect(text).toContain('Tahmini Teslim: 2-3 İş Günü');
    expect(text).toContain('Tasarım: Tasarım desteği istiyorum');
  });

  it('kartvizitte modeli yazar, boş alanlar için satır yazmaz', () => {
    const text = buildOrderMessage({ product: kartvizit, variant: kartvizit.variants[1], designChoice: 'file-ready' });
    expect(text).toContain('Model: Oval Kesim');
    expect(text).toContain('Tasarım: Dosyam hazır');
    expect(text).not.toContain('Tahmini Teslim');
    expect(text).not.toContain('Baskı:');
    expect(text).not.toMatch(/undefined|null/);
  });
});

describe('gerçek ürün verisi (defaultProducts)', async () => {
  const { defaultProducts } = await import('../src/data/products.js');

  it('broşürde A7 seçiliyken 5.000 adet pasif', () => {
    const product = defaultProducts.find((p) => p.slug === 'brosur');
    const variants = product.variants.filter((x) => x.active !== false);
    const current = variants.find((x) => x.size.includes('(A7)') && x.quantity === 1000);
    const sel = getSelectors(product, variants);
    expect(isOptionAvailable({ variants, selectors: sel, current, field: 'quantity', value: 5000 })).toBe(false);
  });

  // Pasif seçenek kuralı hiçbir varyantı ziyaretçiye kapatmamalı.
  it.each(defaultProducts.map((p) => [p.slug, p]))('%s: her aktif varyanta ulaşılabilir', (_, product) => {
    const variants = product.variants.filter((x) => x.active !== false);
    const sel = getSelectors(product, variants);
    const seen = new Set([variants[0].id]);
    const queue = [variants[0]];
    while (queue.length) {
      const current = queue.shift();
      for (const { field, options } of sel) {
        for (const value of options) {
          if (!isOptionAvailable({ variants, selectors: sel, current, field, value })) continue;
          const { variant } = pickVariant({ variants, selectors: sel, current, field, value });
          if (!seen.has(variant.id)) {
            seen.add(variant.id);
            queue.push(variant);
          }
        }
      }
    }
    expect([...seen].sort()).toEqual(variants.map((x) => x.id).sort());
  });
});

describe('getStartingOffer / getStartingVariant (F3)', () => {
  const product = {
    variants: [
      { quantity: 1000, price: 900, active: true },
      { quantity: 500, price: 700, active: true },
      { quantity: 250, price: 100, active: false },
    ],
  };

  it('en ucuz aktif seçeneğin adet ve fiyatını verir', () => {
    expect(getStartingOffer(product)).toEqual({ quantity: 500, price: 700 });
  });

  it('aktif seçenek yoksa tüm seçeneklere bakar, hiç yoksa null', () => {
    expect(getStartingOffer({ variants: [{ quantity: 250, price: 100, active: false }] })).toEqual({ quantity: 250, price: 100 });
    expect(getStartingOffer({ variants: [] })).toBeNull();
  });

  it('adet binlik ayırıcıyla yazılır (kart: "1.000 adet 700 TL")', () => {
    expect(formatQuantity(1000)).toBe('1.000');
    expect(formatQuantity(250)).toBe('250');
  });

  it('detay sayfası kartta gösterilen varyantla açılır (gerçek veri)', async () => {
    const { defaultProducts } = await import('../src/data/products.js');
    for (const product of defaultProducts) {
      const start = getStartingVariant(product.variants);
      expect(getStartingOffer(product)).toEqual({ quantity: Number(start.quantity), price: Number(start.price) });
    }
  });

  it('ucuz varyant listenin sonundaysa da onu seçer', () => {
    const variants = [{ id: 'a', price: 900 }, { id: 'b', price: 300 }];
    expect(getStartingVariant(variants).id).toBe('b');
    expect(getStartingVariant([])).toBeNull();
  });
});

describe('buildOrderSummary (F12)', () => {
  it('ürün, model, ebat, adet, fiyat ve tasarım seçimini tek satırda verir', () => {
    const summary = buildOrderSummary({
      product: { name: 'Kartvizit' },
      variant: { model: 'Oval Kesim', size: '', quantity: 1000, price: 750 },
      designChoice: 'design-support',
    });
    expect(summary).toBe('Kartvizit · Oval Kesim · 1.000 adet · 750 TL · Tasarım desteği istiyorum');
  });

  it('boş alanları atlar, dosya hazırsa onu yazar', () => {
    const summary = buildOrderSummary({
      product: { name: 'Broşür' },
      variant: { size: 'A5', quantity: 2000, price: 1600 },
      designChoice: 'file-ready',
    });
    expect(summary).toBe('Broşür · A5 · 2.000 adet · 1.600 TL · Dosyam hazır');
  });
});

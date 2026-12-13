import { describe, expect, it } from 'vitest';
import { createWhatsAppUrl, hasWhatsAppNumber, normalizeWhatsAppNumber } from '../src/config/contact.js';

describe('normalizeWhatsAppNumber', () => {
  it('boşluk ve işaretleri temizler', () => {
    expect(normalizeWhatsAppNumber('+90 (543) 110-95-43')).toBe('905431109543');
    expect(normalizeWhatsAppNumber('90 543 110 95 43')).toBe('905431109543');
  });

  it('başında 0 olan yurt içi numarayı 90 ile başlatır', () => {
    expect(normalizeWhatsAppNumber('0543 110 95 43')).toBe('905431109543');
  });

  it('boş ya da rakamsız değer için boş metin döner', () => {
    expect(normalizeWhatsAppNumber('')).toBe('');
    expect(normalizeWhatsAppNumber(undefined)).toBe('');
    expect(normalizeWhatsAppNumber(' - ')).toBe('');
  });
});

describe('hasWhatsAppNumber', () => {
  it('numara varsa true, yoksa false döner', () => {
    expect(hasWhatsAppNumber('0543 110 95 43')).toBe(true);
    expect(hasWhatsAppNumber('')).toBe(false);
    expect(hasWhatsAppNumber('  ')).toBe(false);
  });
});

describe('createWhatsAppUrl', () => {
  it('wa.me/<rakamlar>?text=... biçiminde link üretir', () => {
    const url = createWhatsAppUrl('Merhaba', '+90 (543) 110-95-43');
    expect(url).toBe('https://wa.me/905431109543?text=Merhaba');
  });

  it('Türkçe karakterleri ve satır sonlarını kodlar', () => {
    const url = createWhatsAppUrl('Ürün: Broşür\nAdet: 1.000', '905431109543');
    const text = new URL(url).searchParams.get('text');
    expect(text).toBe('Ürün: Broşür\nAdet: 1.000');
    expect(url).not.toMatch(/\s/);
  });

  it('numara verilmezse site ayarındaki numarayı kullanır', () => {
    expect(createWhatsAppUrl('x')).toMatch(/^https:\/\/wa\.me\/\d+\?text=x$/);
  });
});

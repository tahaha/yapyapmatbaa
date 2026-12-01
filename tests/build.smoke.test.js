// Duman testi: site hatasız derleniyor ve temel sayfalar üretiliyor mu?
// Gerçek dist/ klasörüne dokunmamak için node_modules/.cache altına derler.
// Not: outDir göreli verilir; seoPlugin mutlak outDir'i yanlış birleştiriyor (awp/log.md).
import { existsSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const root = resolve(import.meta.dirname, '..');
const relativeOutDir = 'node_modules/.cache/smoke-build';
const outDir = join(root, relativeOutDir);

beforeAll(async () => {
  // Vitest NODE_ENV=test ayarlar; yayınlanan paketin aynısını test etmek için production'a çek.
  const previousNodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = 'production';
  try {
    await build({ root, mode: 'production', logLevel: 'silent', build: { outDir: relativeOutDir, emptyOutDir: true } });
  } finally {
    process.env.NODE_ENV = previousNodeEnv;
  }
}, 120_000);

afterAll(() => {
  rmSync(outDir, { recursive: true, force: true });
});

describe('build', () => {
  it('ana sayfayı üretir', () => {
    expect(existsSync(join(outDir, 'index.html'))).toBe(true);
  });

  it('sitemap.xml ve robots.txt üretir', () => {
    const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8');
    expect(sitemap).toContain('<urlset');
    expect(sitemap).toContain('<url>');
    expect(existsSync(join(outDir, 'robots.txt'))).toBe(true);
  });

  // Admin tüm ürünleri pasife alabilir; bu yüzden ürün sayısı şart koşulmaz.
  // Üretilen her ürün sayfası eksiksiz olmalı ve sitemap'te yer almalı.
  it('ürün listesini ve üretilen her ürün sayfasını eksiksiz üretir', () => {
    expect(existsSync(join(outDir, 'urunler', 'index.html'))).toBe(true);
    const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8');
    const productDirs = readdirSync(join(outDir, 'urunler'), { withFileTypes: true }).filter((entry) => entry.isDirectory());
    for (const dir of productDirs) {
      expect(existsSync(join(outDir, 'urunler', dir.name, 'index.html')), dir.name).toBe(true);
      expect(sitemap, dir.name).toContain(`urunler/${dir.name}/`);
    }
  });

  it('admin ve KVKK sayfalarını üretir', () => {
    expect(existsSync(join(outDir, 'admin', 'index.html'))).toBe(true);
    expect(existsSync(join(outDir, 'kvkk', 'index.html'))).toBe(true);
  });
});

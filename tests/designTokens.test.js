import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

// DESIGN.md frontmatter'ındaki `colors:` grubunu okur: { paper: '#f5f2ec', ... }
function designColors() {
  const frontmatter = read('DESIGN.md').split(/^---$/m)[1];
  const block = frontmatter.split(/^colors:\s*$/m)[1].split(/^\S/m)[0];
  return Object.fromEntries(
    [...block.matchAll(/^\s+([a-z-]+):\s*"(#[0-9a-fA-F]{6})"/gm)].map(([, name, hex]) => [name, hex.toLowerCase()]),
  );
}

// index.css içindeki `--color-<ad>: #hex;` tanımlarını okur.
function cssColors() {
  const css = read('src/index.css');
  return Object.fromEntries(
    [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map(([, name, hex]) => [name, hex.toLowerCase()]),
  );
}

describe('tasarım değerleri (DESIGN.md ↔ index.css)', () => {
  it('DESIGN.md renkleri okunabiliyor', () => {
    expect(Object.keys(designColors())).toContain('proof-red');
  });

  it('her DESIGN.md rengi index.css içinde aynı hex ile tanımlı', () => {
    const css = cssColors();
    for (const [name, hex] of Object.entries(designColors())) {
      expect(css[name], `--color-${name}`).toBe(hex);
    }
  });

  it('font-black 800 ağırlığına sabitlenmiş (900 yüklenmiyor)', () => {
    expect(read('src/index.css')).toMatch(/--font-weight-black:\s*800\s*;/);
  });

  it('glow ve parıltı efektleri index.css içinde yok', () => {
    const css = read('src/index.css');
    expect(css).not.toMatch(/\.hero-glow|\.cta-shine/);
  });

  it('admin ekranlarının kullandığı .hero-grid tanımlı kalır', () => {
    expect(read('src/AdminApp.jsx')).toMatch(/hero-grid/);
    expect(read('src/index.css')).toMatch(/\.hero-grid\s*\{/);
  });
});

describe('ortak kabuk (header, footer, çerez bandı)', () => {
  const files = ['src/components/SiteHeader.jsx', 'src/components/SiteFooter.jsx', 'src/components/CookieBanner.jsx'];
  // Eski palet: neon yeşil, okunmayan yeşil yazı, eski lacivert.
  const oldColors = /#17c964|#11984b|#54e98f|#071b2b|#21d970/i;

  it.each(files)('%s eski renkleri kullanmıyor', (file) => {
    expect(read(file)).not.toMatch(oldColors);
  });

  it.each(files)('%s renkli glow gölgesi kullanmıyor', (file) => {
    expect(read(file)).not.toMatch(/shadow-\[0_\d+px_\d+px_rgba\(23,201,100/);
  });

  it.each(files)('%s harf aralığı -0.035em\'den sıkı değil', (file) => {
    const tight = [...read(file).matchAll(/tracking-\[(-0\.\d+)em\]/g)].map(([, v]) => Number(v));
    for (const value of tight) expect(value).toBeGreaterThanOrEqual(-0.035);
  });

  it('header WhatsApp linkinin her genişlikte erişilebilir adı var', () => {
    expect(read('src/components/SiteHeader.jsx')).toMatch(/aria-label="WhatsApp'tan yaz"/);
  });
});

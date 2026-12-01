/**
 * SEO eklentisi (yalnızca `pnpm build` sırasında çalışır)
 *
 * - Her aktif ürün için dist/urunler/<slug>/index.html üretir: ayrı başlık,
 *   açıklama, kanonik adres, sosyal medya (Open Graph) etiketleri ve
 *   Google için ürün bilgisi (JSON-LD). Admin panelinden eklenen ürünler de
 *   "Siteyi Yayınla" sonrası otomatik olarak kendi sayfasını alır.
 * - Ana sayfaya işletme bilgisi (LocalBusiness JSON-LD) ekler.
 * - sitemap.xml ve robots.txt dosyalarını oluşturur.
 *
 * Veri: public/site-data.json (yayınlanmış) → yoksa koddaki varsayılanlar.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

// JSON-LD'yi <script> içine güvenli şekilde gömmek için
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const absoluteUrl = (siteUrl, path) => {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  return siteUrl + String(path).replace(/^\.?\/+/, '');
};

/** Şablondaki eski başlık/açıklama/OG etiketlerini silip yenilerini ekler. */
function applyHead(html, { title, description, url, image, type = 'website', extra = '' }) {
  const cleaned = html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+(property|name)="(og|twitter):[^"]*"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:locale" content="tr_TR" />`,
    `<meta property="og:site_name" content="YapyapMatbaa" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    extra,
  ]
    .filter(Boolean)
    .join('\n    ');

  return cleaned.replace(/<\/head>/i, `    ${tags}\n  </head>`);
}

/** Kök dizindeki HTML'i iki klasör derindeki sayfa için uyarlar (./assets → ../../assets). */
const nestTwoLevels = (html) => html.replace(/(src|href)="\.\//g, '$1="../../');

function productDescription(product) {
  const base = String(product.description || '').trim() || `${product.name} baskısı.`;
  const prices = (product.variants || []).filter((v) => v.active !== false).map((v) => Number(v.price) || 0).filter(Boolean);
  const price = prices.length ? Math.min(...prices) : Number(product.price) || 0;
  const suffix = price
    ? ` ${price.toLocaleString('tr-TR')} TL'den başlayan fiyatlar, ücretsiz tasarım desteği ve Türkiye geneli kargo.`
    : ' Ücretsiz tasarım desteği ve Türkiye geneli kargo.';
  return (base + suffix).slice(0, 300);
}

function productJsonLd(product, url, siteUrl) {
  const variants = (product.variants || []).filter((v) => v.active !== false && Number(v.price) > 0);
  const prices = variants.map((v) => Number(v.price));
  const images = [product.image, ...(product.gallery || [])].filter(Boolean).map((p) => absoluteUrl(siteUrl, p));
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || undefined,
    category: product.category || undefined,
    image: images.length ? images : undefined,
    url,
    brand: { '@type': 'Brand', name: 'YapyapMatbaa' },
  };
  if (prices.length) {
    data.offers = {
      '@type': 'AggregateOffer',
      priceCurrency: 'TRY',
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: prices.length,
      availability: 'https://schema.org/InStock',
    };
  }
  return data;
}

function businessJsonLd(contact, siteUrl) {
  const address = String(contact.address || '').trim();
  const location = String(contact.productionLocation || '').trim();
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'YapyapMatbaa',
    description: 'Kartvizit, broşür, magnet, etiket ve afiş baskısı. Ücretsiz tasarım desteği ve Türkiye geneli gönderim.',
    url: siteUrl,
    image: absoluteUrl(siteUrl, 'og.png'),
    telephone: contact.phoneHref ? String(contact.phoneHref).replace(/^tel:/, '') : contact.phone,
    email: contact.email || undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address || undefined,
      addressLocality: location.split('/').map((s) => s.trim())[1] || undefined,
      addressRegion: location.split('/').map((s) => s.trim())[0] || 'İstanbul',
      addressCountry: 'TR',
    },
    hasMap: contact.mapsUrl || undefined,
    sameAs: contact.mapsUrl ? [contact.mapsUrl] : undefined,
    areaServed: 'TR',
  };
}

async function loadData(root) {
  const { defaultProducts } = await import(pathToFileURL(join(root, 'src/data/products.js')).href);
  const { defaultSiteContent } = await import(pathToFileURL(join(root, 'src/data/siteContentStore.js')).href);
  let published = {};
  const dataFile = join(root, 'public/site-data.json');
  if (existsSync(dataFile)) {
    try {
      published = JSON.parse(readFileSync(dataFile, 'utf8')) || {};
    } catch {
      published = {};
    }
  }
  const products = Array.isArray(published.products) && published.products.length ? published.products : defaultProducts;
  const contact = { ...defaultSiteContent.contact, ...(published.siteContent?.contact || {}) };
  return { products, contact };
}

export default function seoPlugin({ siteUrl }) {
  const site = siteUrl.endsWith('/') ? siteUrl : `${siteUrl}/`;
  let root = process.cwd();
  let outDir = 'dist';

  return {
    name: 'yapyapmatbaa-seo',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      outDir = join(config.root, config.build.outDir);
    },
    async closeBundle() {
      const { products, contact } = await loadData(root);
      const indexPath = join(outDir, 'index.html');
      if (!existsSync(indexPath)) return;
      const template = readFileSync(indexPath, 'utf8');
      const ogFallback = absoluteUrl(site, 'og.png');

      // Ana sayfa: işletme bilgisi + kanonik adres
      writeFileSync(
        indexPath,
        applyHead(template, {
          title: 'Yapyapmatbaa | Kartvizit ve Baskı Tasarımları',
          description: 'Kartvizit, etiket, magnet ve broşür için ücretsiz tasarım desteği, kaliteli baskı ve Türkiye geneli gönderim.',
          url: site,
          image: ogFallback,
          extra: jsonLd(businessJsonLd(contact, site)),
        }),
      );

      // Ürün sayfaları
      const active = products.filter((p) => p && p.slug && p.active !== false);
      const productsDir = join(outDir, 'urunler');
      const keep = new Set(['index.html', ...active.map((p) => p.slug)]);
      if (existsSync(productsDir)) {
        for (const entry of readdirSync(productsDir)) {
          if (!keep.has(entry)) rmSync(join(productsDir, entry), { recursive: true, force: true });
        }
      }

      const pageTemplate = nestTwoLevels(template);
      for (const product of active) {
        const url = `${site}urunler/${encodeURIComponent(product.slug)}/`;
        const html = applyHead(pageTemplate, {
          title: `${product.name} Baskı ve Fiyatları | YapyapMatbaa`,
          description: productDescription(product),
          url,
          image: absoluteUrl(site, product.image) || ogFallback,
          type: 'product',
          extra: jsonLd(productJsonLd(product, url, site)),
        });
        const dir = join(productsDir, product.slug);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), html);
      }

      // Ürünler listesi sayfasına kanonik adres
      const listPath = join(productsDir, 'index.html');
      if (existsSync(listPath)) {
        writeFileSync(
          listPath,
          applyHead(readFileSync(listPath, 'utf8'), {
            title: 'Tüm Ürünler ve Fiyatlar | YapyapMatbaa',
            description: 'Kartvizit, broşür, magnet, etiket, el ilanı ve afiş baskı ürünlerini ve güncel fiyatlarını inceleyin.',
            url: `${site}urunler/`,
            image: ogFallback,
          }),
        );
      }

      // sitemap.xml + robots.txt
      const today = new Date().toISOString().slice(0, 10);
      const urls = [site, `${site}urunler/`, ...active.map((p) => `${site}urunler/${encodeURIComponent(p.slug)}/`), `${site}kvkk/`];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${escapeHtml(u)}</loc><lastmod>${today}</lastmod></url>`)
        .join('\n')}\n</urlset>\n`;
      writeFileSync(join(outDir, 'sitemap.xml'), sitemap);
      writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${site}sitemap.xml\n`);
    },
  };
}

// site-data.json sözleşmesi: yayınla butonunun ürettiği veri şemaya uyuyor mu?
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { beforeAll, describe, expect, it } from 'vitest';
import { getCampaigns } from '../src/data/campaignStore.js';
import { getCategories } from '../src/data/categoryStore.js';
import { getInstagramPosts, getInstagramSettings } from '../src/data/instagramStore.js';
import { getProducts } from '../src/data/productStore.js';
import { getReviews } from '../src/data/reviewStore.js';
import { getSiteContent } from '../src/data/siteContentStore.js';

const schemaPath = resolve(import.meta.dirname, '..', 'docs', 'site-data.schema.json');
let validate;

// Yayınla butonunun (src/AdminApp.jsx PublishBar) ürettiği şekil, koddaki varsayılan verilerle.
function buildSample() {
  return {
    $aciklama: 'Admin panelindeki "Siteyi Yayınla" butonuyla oluşturulur. Elle düzenlemeyin.',
    updatedAt: new Date().toISOString(),
    siteContent: getSiteContent(),
    products: getProducts(),
    categories: getCategories(),
    campaigns: getCampaigns(),
    reviews: getReviews(),
    instagramPosts: getInstagramPosts(),
    instagramSettings: getInstagramSettings(),
  };
}

const errorsOf = () => JSON.stringify(validate.errors, null, 2);

beforeAll(() => {
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  validate = ajv.compile(schema);
});

describe('site-data.json şeması', () => {
  it('varsayılan verilerden üretilen örneği kabul eder', () => {
    const ok = validate(buildSample());
    expect(ok, errorsOf()).toBe(true);
  });

  it('fiyatı metin olan ürünü reddeder', () => {
    const sample = buildSample();
    sample.products[0].variants[0].price = '250 TL';
    expect(validate(sample)).toBe(false);
  });

  it('zorunlu bölümü eksik veriyi reddeder', () => {
    const sample = buildSample();
    delete sample.products;
    expect(validate(sample)).toBe(false);
  });

  it('WhatsApp numarasında boşluk ve + kabul eder, harf reddeder', () => {
    const sample = buildSample();
    sample.siteContent.contact.whatsappNumber = '+90 (543) 110-95-43';
    sample.siteContent.contact.phoneHref = 'tel:+90 543 110 9543';
    expect(validate(sample), errorsOf()).toBe(true);
    sample.siteContent.contact.whatsappNumber = '0543 numara';
    expect(validate(sample)).toBe(false);
  });

  it('GA kimliğinde küçük harfi kabul eder (kodla aynı), yanlış öneki reddeder', () => {
    const sample = buildSample();
    sample.siteContent.analytics.gaId = 'g-abc123';
    expect(validate(sample), errorsOf()).toBe(true);
    sample.siteContent.analytics.gaId = 'G-ABC123';
    expect(validate(sample), errorsOf()).toBe(true);
    sample.siteContent.analytics.gaId = 'UA-12345';
    expect(validate(sample)).toBe(false);
  });

  it('bilinmeyen ürün alanını reddeder (yazım hatası koruması)', () => {
    const sample = buildSample();
    sample.products[0].prcie = 100;
    expect(validate(sample)).toBe(false);
  });
});

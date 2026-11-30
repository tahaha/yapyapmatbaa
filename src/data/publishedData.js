/**
 * Yayınlanmış Site Verisi
 *
 * Admin panelindeki değişiklikler önce yalnızca o tarayıcıda (localStorage) tutulur.
 * "Siteyi Yayınla" butonu tüm verileri public/site-data.json dosyasına yazar
 * (GitHub API ile). GitHub Actions siteyi yeniden yayınlayınca tüm ziyaretçiler
 * bu dosyayı okur.
 *
 * Okuma sırası (her store için):
 *   1. localStorage (yalnızca admin tarayıcısındaki taslak)
 *   2. site-data.json (yayınlanmış veri)
 *   3. Koddaki varsayılan veri
 */
import { assetHref } from '../routing/sitePaths.js';

export const siteDataPath = 'public/site-data.json';

let published = {};

/** site-data.json dosyasını okur. Uygulama açılmadan önce bir kez çağrılır. */
export async function loadPublishedData() {
  try {
    const response = await fetch(`${assetHref('site-data.json')}?t=${Date.now()}`, { cache: 'no-store' });
    const data = response.ok ? await response.json() : null;
    published = data && typeof data === 'object' ? data : {};
  } catch {
    published = {};
  }
  return published;
}

/** Yayınlanmış veriden bir bölümü döndürür; yoksa undefined. */
export function getPublished(key) {
  const value = published[key];
  if (Array.isArray(value)) return value.length ? value : undefined;
  return value && typeof value === 'object' ? value : undefined;
}

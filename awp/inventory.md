# awp/inventory.md
# Devralınan projenin envanteri. Planın değil, planın girdisi. Kullanıcı onaylamadan plan üretilmez.

**Proje:** yapyapmatbaa · **Envanter tarihi:** 2026-12-01 · **Son commit:** d140044, "SEO eklentisi ile ürün sayfalarını build sırasında üret"
**Önerilen core_loop:**
(a) Ziyaretçi ürünü bulur, detayını ve fiyatını görür, WhatsApp'tan sipariş/teklif mesajı gönderir.
(b) Admin ürün/fiyat/içerik değiştirir, "Siteyi Yayınla" der, değişiklik birkaç dakika içinde tüm ziyaretçilere görünür.

**Proje tipi önerisi:** web-app (backend'siz statik katalog; GitHub Pages + GitHub API ile yayın)

## İskelet denetimi

| Madde | Durum | Kanıt |
|---|---|---|
| Uçtan uca kayıt: admin → GitHub API → site-data.json → ziyaretçi okur | **yok (doğrulanmadı)** | Kod var (`src/data/publishedData.js`, `src/AdminApp.jsx:1890`), ama canlıda `site-data.json` 404 ve repoda yok. "Siteyi Yayınla" hiç başarıyla çalışmamış görünüyor. |
| Tek komutla yerel kurulum | var | `pnpm install && pnpm dev` / `npm run build` 2026-12-01'de hatasız |
| CI var ve yeşil | var | `.github/workflows/static.yml`; d140044 push'u sonrası canlıda yeni `sitemap.xml` 200 döndü |
| Staging/preview deploy | kısmi | Sadece canlı (GitHub Pages). Ayrı önizleme ortamı yok. |
| Test altyapısı çalışıyor | **yok** | Test dosyası ve test script'i yok (`package.json`) |

## Yetenekler

| Alan | Ne yapıyor | Sınıf | Kanıt | Not |
|---|---|---|---|---|
| Ana sayfa ve bölümler | Kampanya, öne çıkanlar, yorumlar, Instagram, SSS, altbilgi | çalışıyor | canlı `/` 200; `src/App.jsx`, `src/components/*` | Otomatik test yok, elle görüldü |
| Ürün listesi ve detay | Kategori, varyant seçimi, fiyat, galeri | çalışıyor | canlı `/urunler/`, `/urunler/kartvizit/` 200 | |
| WhatsApp ile sipariş | Ürün mesajıyla wa.me linki | doğrulanmadı | `src/config/contact.js` | Numaranın doğru olduğu ve linkin açıldığı kanıtlanmadı |
| SEO | Ürün başına statik sayfa, JSON-LD, sitemap, robots | çalışıyor | `build/seoPlugin.js`; `dist/sitemap.xml` 9 URL; canlı 200 | Bugün eklendi |
| KVKK ve çerez izni | KVKK sayfası, çerez bandı, GA4 izinden sonra yüklenir | doğrulanmadı | `src/pages/KvkkPage.jsx`, `src/lib/analytics.js` | GA kimliği girilmiş mi bilinmiyor |
| Admin girişi | PBKDF2 hash, `public/admin-config.json` | çalışıyor (R2) | canlı `admin-config.json` 200 | Yalnızca istemci tarafı kontrol |
| Admin içerik yönetimi | Ürün, kategori, kampanya, yorum, Instagram, site içerikleri, fiyat geçmişi | kısmi | `src/AdminApp.jsx` (2377 satır), `src/data/*Store.js` | Değişiklikler localStorage'da kalıyor |
| Siteyi Yayınla | Tüm veriyi `public/site-data.json` olarak GitHub'a commit eder | doğrulanmadı | `src/lib/githubClient.js`; canlıda dosya yok | core_loop (b)'nin kilidi |
| Şifre değiştirme | Yeni hash'i GitHub API ile yazar | doğrulanmadı | `src/AdminApp.jsx`, commit 1adb582 | |

## Yarım iş

| Branch / PR | Ne yapıyor | Son hareket | Canlı mı? |
|---|---|---|---|
| `origin/guvenlik/env-kaldir` | `.env`'i repodan kaldırır, hash'i GitHub Secret'tan alır (1 commit, 1ac1512) | main'e alınmamış | Muhtemelen eskidi: şifre artık `admin-config.json` ile çalışıyor. Sor. |

## Örtük kararlar

| Karar | Nerede görülüyor |
|---|---|
| Backend yok; barındırma GitHub Pages | `static.yml`, `vite.config.js` `base: './'` |
| Kalıcı veri = repoya commit edilen JSON (GitHub API + kişisel token) | `githubClient.js`, `publishedData.js` |
| Sipariş/ödeme site üzerinden değil, WhatsApp üzerinden | `contact.js` |
| React 19 + Vite 8 + Tailwind 4, pnpm | `package.json` |
| Çok sayfalı build (/, /admin, /urunler, /kvkk) + 404.html SPA fallback | `vite.config.js`, `public/404.html` |
| Admin auth: istemci tarafı PBKDF2 | `src/config/admin.js`, `src/lib/passwordHash.js` |

## Mevcut sözleşmeler

| Sözleşme | Dosyada mı, kodda örtük mü | Yol |
|---|---|---|
| `site-data.json` şeması (products, categories, campaigns, reviews, instagram, siteContent…) | kodda örtük | `AdminApp.jsx:1890-1910`, her `*Store.js` |
| `admin-config.json` şeması | dosyada (örnek) | `public/admin-config.json` |

## R2 alanlarına dokunan mevcut kod

| Alan | Test var mı | Review'dan geçti mi |
|---|---|---|
| Admin girişi (istemci tarafı) | yok | bilinmiyor |
| GitHub token'ı tarayıcıda (localStorage) | yok | bilinmiyor |
| Kişisel veri: GA4 + çerez izni, KVKK metni | yok | bilinmiyor |

## Kullanıcıya sorular

1. core_loop hangisi: (a) ziyaretçi → WhatsApp siparişi mi, (b) admin → yayınla → herkes görür mü?
2. "Siteyi Yayınla"yı hiç denedin mi? Canlıda `site-data.json` yok; ziyaretçiler hâlâ koddaki varsayılan ürünleri görüyor.
3. `guvenlik/env-kaldir` branch'i silinebilir mi?
4. Yanlış sınıflanmış satır ya da artık istemediğin bir özellik var mı?
5. Kendi alan adın (ör. yapyapmatbaa.com) olacak mı, yoksa github.io adresinde mi kalacak?

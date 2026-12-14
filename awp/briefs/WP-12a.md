# WP-12a · Siteyi Yayınla: veri toplama ve şema doğrulaması

> Bu talimatı Claude yazdı, Gemini uygular. Önce kökteki `AGENTS.md` kurallarını oku.
> WP-12'nin ilk yarısı. İkinci yarı (okuma testi, seoPlugin) ayrı talimat: WP-12b.

## Branch
- Taban dal: `main`
- Çalışma dalı: `wp/WP-12-siteyi-yayinla` (açık, değiştirme)

## Amaç
"Siteyi Yayınla" sadece şemaya uyan veriyi `public/site-data.json` dosyasına yazar; uymayan veride GitHub'a hiç istek gitmez ve admin anlaşılır Türkçe hata görür.

## Bağlam (önce oku)
- `docs/site-data.schema.json` (sözleşme; DEĞİŞTİRME)
- `src/AdminApp.jsx` içindeki `PublishBar` (yaklaşık 1883. satır)
- `src/data/publishedData.js`
- `src/lib/githubClient.js` (`writeRepoFile`)
- `tests/site-data.schema.test.js` (mevcut şema testi, ajv kullanımı)
- `vite.config.js`, `vitest.config.js`
- Karar D-17: doğrulama kodu build sırasında ajv standalone ile üretilir, sanal modül olarak verilir. ajv devDependency kalır, repoya üretilmiş dosya girmez.

## Dokunulacak dosyalar
Sadece bunlar:
- `build/siteDataValidatorPlugin.js` (yeni)
- `src/data/siteData.js` (yeni)
- `src/AdminApp.jsx` (sadece `PublishBar` ve import satırları)
- `vite.config.js`
- `vitest.config.js`
- `tests/siteData.publish.test.js` (yeni)
- `tests/site-data.schema.test.js`

## Önce yazılacak testler
`tests/siteData.publish.test.js` (`vi.mock('../src/lib/githubClient.js', ...)` ile `writeRepoFile` sahte):
- [ ] Varsayılan veriyle `publishSiteData(settings)` → `writeRepoFile` bir kez, yol `public/site-data.json`, içerik `JSON.parse` edilebilir ve `validateSiteData` ile geçerli.
- [ ] Bir ürünün `slug` değeri boş olan veri → `validateSiteData` `{ valid: false }` döner, mesajlardan biri ürün adını içerir; `publishSiteData` hata fırlatır ve `writeRepoFile` hiç çağrılmaz.
- [ ] Bir varyantın `price` değeri `-5` olan veri → aynı şekilde reddedilir, mesaj ürün adını ve "fiyat" kelimesini içerir.
- [ ] `virtual:site-data-validator` modülünden gelen doğrulayıcı, `docs/site-data.schema.json` ile ajv'nin doğrudan derlediği doğrulayıcıyla aynı sonucu verir (geçerli örnek + yukarıdaki iki geçersiz örnek).

Testleri çalıştır (`pnpm exec vitest run tests/siteData.publish.test.js`), kırmızı olduklarını gör, sonra koda geç.

## Adımlar
1. `build/siteDataValidatorPlugin.js`: Vite eklentisi, adı `site-data-validator`.
   - `resolveId('virtual:site-data-validator')` → `'\0virtual:site-data-validator'`.
   - `load` içinde: `ajv/dist/2020.js` ile şemayı `{ code: { source: true, esm: true }, allErrors: true }` ayarıyla derle, `ajv/dist/standalone` ile ESM kod üret ve döndür. Varsayılan export doğrulama fonksiyonu olsun.
   - Şema dosyasını `this.addWatchFile` ile izle.
   - ajv'yi sadece bu Node tarafı dosyada import et; `src/` altında ajv import etme.
2. `vite.config.js` ve `vitest.config.js`: eklentiyi `plugins` listesine ekle. `vitest.config.js` içindeki mevcut `test` ayarlarını değiştirme.
3. `src/data/siteData.js` (yeni):
   - `buildSiteData()`: bugün `PublishBar` içinde kurulan nesneyi birebir aynı alanlarla döndürür (`$aciklama`, `updatedAt`, `siteContent`, `products`, `categories`, `campaigns`, `reviews`, `instagramPosts`, `instagramSettings`).
   - `validateSiteData(data)`: sanal modüldeki doğrulayıcıyı çalıştırır, `{ valid, messages }` döndürür. `messages` Türkçe ve en fazla 5 madde. Hata yolu `/products/<i>/...` ise mesaj ürün adıyla başlasın (ad boşsa "<i+1>. ürün"). Şu alanlar için özel metin:
     - `slug`: "“<ad>” ürününün adresi boş ya da geçersiz. Ürün adına harf veya rakam ekleyin."
     - `price` (ürün ya da varyant): "“<ad>” ürününde fiyat 0'dan küçük olamaz."
     - `quantity`: "“<ad>” ürününde adet geçersiz."
     - `name`: "<i+1>. ürünün adı boş."
     - Diğerleri: "Veri hatası: <instancePath> <ajv mesajı>".
   - `publishSiteData(settings)`: `buildSiteData` → `validateSiteData`; geçersizse `writeRepoFile` çağırmadan `Error` fırlatır (mesaj: "Yayınlanmadı. Şunları düzeltin:\n- ..."). Geçerliyse `writeRepoFile(siteDataPath, JSON.stringify(data, null, 2) + '\n', 'Site verileri yayinlandi (admin paneli)', settings)`.
4. `src/AdminApp.jsx` `PublishBar`: `handlePublish` içinde önce `validateSiteData(buildSiteData())`; geçersizse onay penceresi açmadan hata durumunu göster. Geçerliyse onay → `publishSiteData(settings)`. Hata mesajındaki satır sonları görünsün (`whitespace-pre-line`). Başarı mesajı ve link aynı kalsın. Kullanılmayan importları temizle.
5. `tests/site-data.schema.test.js`: kendi `buildSample()` kopyası yerine `buildSiteData()` kullan. Mevcut testleri gevşetme.
6. `pnpm test` ve `pnpm build` çalıştır.

## Kabul kriterleri
- [ ] Yayınla, şemaya uyan `public/site-data.json` dosyasını commit eder (mock'lu test).
- [ ] Şemaya uymayan veri yayınlanmaz, admin hata mesajı görür (boş slug ve negatif fiyat testleri).
- [ ] Tarayıcı paketinde ajv derleyicisi yok; doğrulama sanal modülden gelir.
- [ ] `pnpm test` geçer
- [ ] `pnpm build` geçer

## Yapma
- `docs/site-data.schema.json`, `public/site-data.json`, `src/data/*Store.js`, `src/lib/githubClient.js` dosyalarına dokunma.
- `package.json`'a paket ekleme; ajv zaten devDependency.
- Üretilmiş doğrulama kodunu dosya olarak repoya yazma.
- `PublishBar` dışındaki admin ekranlarını değiştirme.

## Rapor (Gemini son mesajında doldurur)
- Değişen dosyalar:
- Eklenen testler:
- `pnpm test` sonucu:
- `pnpm build` sonucu:
- Takıldığım / emin olmadığım yerler:

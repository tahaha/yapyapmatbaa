# YapyapMatbaa

Matbaa ürünlerini ve fiyatlarını gösteren, siparişi WhatsApp'a yönlendiren statik web sitesi ve içerik yönetimi için admin paneli.

Canlı adres: https://tahaha.github.io/yapyapmatbaa/ · Admin: `/admin/`

## Gereksinimler

- Node.js 22
- pnpm 11 (`corepack enable` ile ya da `npm i -g pnpm`)

## Komutlar

| Komut | Ne yapar |
|---|---|
| `pnpm install` | Bağımlılıkları kurar |
| `pnpm dev` | Geliştirme sunucusunu açar (http://localhost:5173) |
| `pnpm test` | Testleri çalıştırır (siteyi geçici bir klasöre derleyip sayfaları kontrol eder) |
| `pnpm build` | Siteyi `dist/` klasörüne derler; ürün sayfaları, sitemap ve robots.txt da üretilir |
| `pnpm preview` | Derlenmiş siteyi yerelde gösterir |

## Yayın

`main` dalına yapılan her push, GitHub Actions ile (`.github/workflows/static.yml`) önce testleri çalıştırır, testler geçerse siteyi derleyip GitHub Pages'e yayınlar. Test kırılırsa yayın yapılmaz.

Admin panelindeki değişiklikler önce yalnızca o tarayıcıda tutulur. **Siteyi Yayınla** butonu bunları `public/site-data.json` olarak repoya yazar; ardından site otomatik yeniden yayınlanır.

## Planlama

İş planı `awp/` klasöründedir (`awp/PLAN.md`). Çalışma kuralları için `CLAUDE.md` dosyasına bakın.

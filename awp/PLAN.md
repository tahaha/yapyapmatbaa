# yapyapmatbaa · Teslimat Planı

> Bu dosya `awp/work-packages.yaml` dosyasından türetilir. Elle değil, skill ile güncellenir.

**Çekirdek döngü:** Ziyaretçi ürünü bulur, detayını ve fiyatını görür, WhatsApp'tan ürün bilgisiyle sipariş mesajı gönderir.
**Proje tipi:** web-app (backend'siz statik site) · **Ekip:** 1 kişi (A: frontend, admin, deploy)
**Plan durumu:** onaylı (2026-12-01) · **Aktif dalga:** 1 · **Başlangıç:** devralındı, envanter: [inventory.md](inventory.md)

## Kritik yol

**Kesin (hard):** WP-00 → WP-11 → WP-12 → WP-40 → WP-41
**Esnek (soft):** yok

## Şu an

| Durum | WP'ler |
|---|---|
| Sürüyor | — |
| İncelemede | — |
| Hazır | WP-12 Siteyi Yayınla, WP-05 Alan adı |
| Karar bekliyor | — |
| Dış onay bekliyor | WP-05 (alan adı) |

## Açık kararlar

Açık karar yok.

### Verilmiş kararlar

| ID | Soru | Karar | İlgili WP |
|---|---|---|---|
| D-01 | Test aracı ne olsun? | Vitest | WP-00 |
| D-02 | GitHub token nasıl sınırlansın? | Fine-grained token: sadece bu repo, sadece Contents: write, en fazla 90 gün | WP-14 |
| D-03 | Ayrı önizleme ortamı gerekli mi? | Hayır; yerelde `pnpm build && pnpm preview` | WP-00 |
| D-15 | Şema doğrulaması hangi kütüphaneyle? | ajv 8.20.0, sadece devDependency | WP-11 |
| D-16 | Yeni tasarım canlıya nasıl çıksın? | PR'lar design/c6 ara dalında toplanır, üçü bitince tek seferde main'e | WP-24a/b/c |
| D-17 | Yayın öncesi şema doğrulaması tarayıcıda nasıl? | Build sırasında ajv standalone ile üretilen doğrulayıcı (Vite eklentisi); ajv dev'de kalır | WP-12 |

Kodda zaten verilmiş kararlar (D-10…D-14): backend yok / GitHub Pages · veri repoya commit edilen JSON · sipariş WhatsApp'tan · React+Vite+Tailwind · istemci tarafı admin girişi.

## Mevcut iş

| ID | Başlık | Kanıt |
|---|---|---|
| WP-01 | Yayın hattı (GitHub Pages) | static.yml; d140044 sonrası canlıda sitemap.xml 200 |
| WP-02 | Katalog, ürün detayı ve SEO sayfaları | Canlı /, /urunler/, /urunler/kartvizit/ 200; build 6 ürün sayfası + sitemap |

## Dalgalar

### Dalga 0 · Temel

| ID | Başlık | Tip | Boyut | Risk | Kritik | Bağımlı | Durum |
|---|---|---|---|---|---|---|---|
| WP-00 | İskelet onarımı (test + CI test adımı + README) | build | S | R1 | kesin | — | done |
| WP-01 | Yayın hattı | build | — | — | — | WP-00 | done (mevcut) |
| WP-05 | Alan adı satın alma · dış onay | build | S | R1 | — | — | ready |

### Dalga 1 · Çekirdek

| ID | Başlık | Tip | Boyut | Risk | Kritik | Bağımlı | Durum |
|---|---|---|---|---|---|---|---|
| WP-02 | Katalog, ürün detayı ve SEO | build | — | — | — | WP-01 | done (mevcut) |
| WP-10 | WhatsApp sipariş akışını testle sabitle | build | S | R1 | — | WP-00 | done |
| WP-11 | site-data.json sözleşmesi | contract | S | R1 | kesin | WP-00 | done |
| WP-14 | R2 denetimi: admin girişi ve GitHub token | build | S | R2 | — | WP-00 | done |
| WP-12 | Siteyi Yayınla uçtan uca | build | M | R2 | kesin | WP-11, WP-14 | backlog |

### Dalga 2 ve sonrası · Taslak

| ID | Başlık | Tip | Dalga | Outcome | Bağımlı |
|---|---|---|---|---|---|
| WP-20 | KVKK, çerez izni ve GA4 | build | 2 | GA4 yalnızca izinle yüklenir, KVKK metni gerçek bilgileri içerir | WP-00 |
| WP-21 | Şifre değiştirmeyi doğrula | build | 2 | Yeni şifre yayından sonra her cihazda geçerli | WP-14 |
| WP-22 | Admin içerik yönetimi testleri | build | 2 | Admin düzenlemeleri testlerle sabit | WP-12 |
| WP-23 | AdminApp.jsx bölme keşfi | explore | 2 | Bölünüp bölünmeyeceğine karar | WP-22 |
| WP-24a | Tasarım temeli ve ortak kabuk (C6) | build · S · R1 | 2 | Renk ve yazı değerleri tek yerde; header, footer, çerez bandı yeni sistemde | — |
| WP-24b | Ürün sayfalarına yeni tasarım | build · S · R1 | 2 | Adetli fiyat, karartmasız fotoğraf, altta sabit sipariş çubuğu | WP-24a, WP-10 |
| WP-24c | Ana sayfaya yeni tasarım | build · S · R1 | 2 | İlk ekranda gerçek işler, adetli fiyat, teslim süresi, ücretsiz tasarım | WP-24a |
| WP-40 | Kendi alan adına geçiş | build | 4 | Site kendi alan adında HTTPS ile açılır | WP-05, WP-12 |
| WP-41 | Canlı yayın kontrolü | build | 4 | Kendi alan adında uçtan uca kontrol | WP-10, WP-12, WP-20, WP-40 |

## Bağımlılık grafiği

```mermaid
flowchart LR
  WP00[WP-00 İskelet onarımı]
  WP01[WP-01 Yayın hattı ✓]
  WP02[WP-02 Katalog ve SEO ✓]
  WP05[WP-05 Alan adı · dış onay]
  WP10[WP-10 WhatsApp sipariş]
  WP11[WP-11 site-data sözleşmesi]
  WP14[WP-14 R2: admin + token]
  WP12[WP-12 Siteyi Yayınla]
  WP20[WP-20 KVKK + GA4]:::stub
  WP21[WP-21 Şifre değiştirme]:::stub
  WP22[WP-22 Admin testleri]:::stub
  WP23[WP-23 AdminApp keşfi]:::stub
  WP24a[WP-24a Tasarım temeli]
  WP24b[WP-24b Ürün sayfaları]
  WP24c[WP-24c Ana sayfa]
  WP40[WP-40 Alan adına geçiş]:::stub
  WP41[WP-41 Canlı kontrol]:::stub
  WP00 ==> WP11 ==> WP12 ==> WP40 ==> WP41
  WP00 --> WP01 --> WP02
  WP00 --> WP10 --> WP41
  WP00 --> WP14 --> WP12
  WP14 --> WP21
  WP00 --> WP20 --> WP41
  WP12 --> WP22 --> WP23
  WP24a --> WP24b
  WP10 --> WP24b
  WP24a --> WP24c
  WP12 --> WP41
  WP05 --> WP40
  classDef stub stroke-dasharray: 4 3
```

## Kontroller

| Kontrol | Sonuç | Not |
|---|---|---|
| K1 Bağımlılıklar tutarlı | geçti | 17 WP, tüm id'ler var, döngü yok |
| K2 Önce iskelet | geçti | WP-00 İskelet onarımı, Dalga 0, bağımlılığı yok |
| K3 Yazım kalitesi | geçti | WP-10 ve WP-12'de birer elle kontrol maddesi var (canlı WhatsApp, canlı yayın) |
| K4 Boyut | geçti | L yok |
| K5 Belirsizlik tanımlı | geçti | Full tune/explore yok; WP-23 stub |
| K6 Detay sınırı | geçti | Full sadece Dalga 0–1 |
| K7 Sözleşmeler | geçti | docs/site-data.schema.json sadece WP-11 scope'unda |
| K8 R2 incelemesi | uyarı | Tek kişilik ekip: WP-12 ve WP-14 reviewer'ı yine A (ertesi gün) + review agent |
| K9 Dış onaylar erken | geçti | WP-05 Dalga 0'da |
| K10 Mevcut iş kanıtlı | geçti | WP-01, WP-02 kanıtlı; R2 kod (admin, token) WP-14'te denetleniyor |

## Metrikler

Refine modunda doldurulur.

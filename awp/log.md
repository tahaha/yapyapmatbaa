# awp/log.md
# tune iterasyonları, explore kararları ve refine notları. En yeni en üstte.

## tune

## explore

## refine
2026-12-13 · WP-24b · done. Kullanıcı onayıyla PR #11 design/c6'ya birleştirildi (8a9e396). WP-24a/b/c tamam; D-16'ya göre design/c6 → main PR'ı açıldı, canlıya çıkış onun merge'üyle.
2026-12-13 · WP-24b · in_review · 1 oturum. Ürün kartı ve detay C6'ya geçti: kartta "1.000 adet 700 TL", fotoğraflarda karartma yok, görselsiz üründe sade zemin, telefonda altta sabit sipariş çubuğu, butonun üstünde mesaj özeti. 100 test; detect /urunler/ ve /urunler/kartvizit/ 0 bulgu. Review agent: onay; düzeltilenler: detay sayfası kartla aynı (en ucuz) seçenekle açılıyor, numara yokken footer altı boşluk basılmıyor, çubukta model/ebat özeti, 320px'te çubuk sığıyor. Öncesinde main design/c6'ya alındı (WP-10 içeride). WP-10 ve WP-24c done.
2026-12-13 · WP-24a · done. Kullanıcı onayıyla PR #9 design/c6'ya birleştirildi (ebca705). Canlıya çıkış D-16'ya göre design/c6 → main PR'ıyla.
2026-12-13 · WP-24c · in_review · 1 oturum. Hero kâğıt zeminde, gerçek ürün fotoğrafları ve veriden gelen fiyat satırı (heroProof.js, scope'a eklendi); başlık üstü etiketler kalktı; WhatsApp etiketi tek: "WhatsApp'tan Yaz" (admin ctaButton alanları ana sayfada etkisiz). 60 test. Review agent: onay; F9 testi saf fonksiyona çekildi, Instagram alt metni düzeltildi. Açık notlar: (1) teslim süresi ürün verisinde yok, productStore '2-3 İş Günü' varsayılanını yazıyor; SSS ile tutarlı, bilinçli kabul. (2) Admin'deki badge/ctaButton alanları artık görünmüyor; admin'de gizlenmeli (yeni iş). (3) "Ücretsiz tasarım" satırı hero.badge alanına bağlı; boşaltılırsa kaybolur. (4) ProductCard kontrastı WP-24b'de.
2026-12-13 · Refine · WP-24 (taslak) üçe bölündü ve detaylandı: WP-24a tasarım temeli + ortak kabuk, WP-24b ürün sayfaları, WP-24c ana sayfa (her biri S, R1). Neden: ~16 dosya, ~400 satır PR hedefi. D-16 verildi: design/c6 ara dalı, tek seferde yayın. Dışarıda: F26 → WP-20 notu; F13, F15, F24, F25 içerik kararı.
2026-12-04 · WP-14 · in_review · 1 oturum. Token yoksa GitHub'a istek yok, çıkış token'ı siliyor, token adımları D-02'ye göre; 12 test. Review agent: onay. Kabul edilen risk: token çıkışsız kapanan sekmede localStorage'da kalır.
2026-12-04 · WP-11 · done. A review'u 2026-12-03 tamam, PR #2 main'e birleştirildi (4b3fb87). WP-12'nin önünde artık sadece WP-14 var.
2026-12-01 · WP-11 · in_review · 1 oturum. Şema + 5 test, ajv eklendi. Reviewer agent: onay; telefon/WhatsApp pattern'leri gevşetildi. Açık not: slugify harf/rakamsız addan boş slug üretiyor (şema reddeder), ileride admin doğrulaması.
2026-12-01 · WP-00 · done. CI run 46662783252 yeşil, kullanıcı review'u tamam. WP-10, WP-11, WP-14 ready.
2026-12-01 · WP-00 · /code-review: 4 bulgu düzeltildi (production build, ürün sayısı şartı kaldırıldı, kapsam güncellendi, PR'da test job'ı). seoPlugin bulgusu WP-12'de.
2026-12-01 · WP-00 · in_review · 1 oturum. Vitest 5.1.2 + build duman testi (4 test), CI'da build öncesi test adımı, README. Bulgu: seoPlugin mutlak outDir hatası → WP-12'ye not edildi.
2026-12-01 · Adopt · Plan v1 üretildi (onay bekliyor). Aktif dalga 1; core_loop'taki WhatsApp adımı ve "Siteyi Yayınla" doğrulanmadı.
2026-12-01 · Adopt · Terk edilmiş: `origin/guvenlik/env-kaldir` branch'i (şifre artık admin-config.json ile çalışıyor). Kullanıcı silinmesini onayladı.

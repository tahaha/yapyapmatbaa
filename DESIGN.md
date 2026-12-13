---
name: YapyapMatbaa
description: Sessiz kâğıt zemin, koyu mürekkep yazı, tek düzeltme kırmızısı; rengi müşterilerin basılmış işleri taşır.
colors:
  paper: "#F5F2EC"
  card: "#FFFFFF"
  ink: "#1C2230"
  ink-muted: "#4A4F5A"
  rule-soft: "#CFC8BA"
  rule-control: "#8C8576"
  proof-red: "#C23B22"
  proof-red-deep: "#9C2F1B"
  whatsapp-icon: "#178A45"
  whatsapp-icon-on-ink: "#25D366"
typography:
  display:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "28px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink-muted}"
  button-on-ink:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 16px"
    height: "48px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  card-product:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 14px 14px"
  order-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    padding: "12px 16px"
---

<!-- Hedef sistem: kullanıcı 2026-12-13'te C6 yönünü seçti. Henüz koda uygulanmadı; uygulama ayrı bir WP ile yapılacak. Uygulandıktan sonra $impeccable document ile koddan yeniden doğrulanmalı. Tasarım önizlemesi: https://claude.ai/artifact/VKwSiDpvoacvSiohthMKWD (C6 kartı). -->

# Design System: YapyapMatbaa

## Overview

**Creative North Star: "Kâğıt ve mürekkep"**

Site, matbaanın tezgâhındaki temiz bir kâğıt gibidir: sessiz, sıcak, düzenli. Asıl renk ve gürültü müşterilerin basılmış işlerinden gelir. Sarı-siyah bir oto kurtarma kartviziti ya da turuncu bir menü broşürü bu zeminde olduğu gibi parlar; site onlarla yarışmaz.

Tek vurgu, matbaacının düzeltme kalemi kırmızısıdır. Fiyatı ve en önemli tek kelimeyi işaretler. Yazı koyu mürekkep rengindedir. WhatsApp yeşili marka rengi değildir; yalnız WhatsApp ikonunda görünür, böylece "buradan yazılır" işareti hep tanıdık kalır.

Reddedilenler: lacivert + neon yeşil marka, ızgara arka plan, parlama (glow) gölgeleri, başlık üstü küçük renkli etiketler, hap rozetler, fotoğraf üstü karartma, soyut süs kartları.

**Key Characteristics:**
- Kâğıt zemin, beyaz kartlar, mürekkep yazı.
- Tek vurgu rengi: düzeltme kırmızısı, az ve bilerek.
- Gerçek baskı fotoğrafları tam parlaklıkta, ilk ekranda.
- Fiyat her zaman adetle birlikte yazılır.
- Her sayfada başparmak hizasında sipariş yolu.

## Colors

Sıcak kâğıt ve koyu mürekkep üzerine tek bir kırmızı; bütün doygun renk fotoğraflara bırakılır.

### Primary
- **Mürekkep** (#1C2230): gövde yazısı, başlıklar, birincil buton zemini, alt sipariş çubuğu.
- **Düzeltme kırmızısı** (#C23B22): fiyat rakamı, başlıkta tek vurgu kelimesi, metin linkleri. Kâğıt üzerinde 4.77:1, beyaz üzerinde 5.33:1.
- **Koyu kırmızı** (#9C2F1B): kırmızı linklerin hover ve basılı hâli; küçük (12–13px) kırmızı yazı gerekiyorsa bu ton.

### Neutral
- **Kâğıt** (#F5F2EC): sayfa zemini.
- **Kart** (#FFFFFF): ürün kartı, fiyat kutusu, chip zemini.
- **Soluk mürekkep** (#4A4F5A): ikincil yazı, açıklamalar, teknik özellikler. Kâğıtta 7.35:1.
- **Yumuşak çizgi** (#CFC8BA): yalnız süs amaçlı ayırıcı ve kart kenarı; bilgi taşımaz.
- **Kontrol çizgisi** (#8C8576): form alanı, seçilmemiş chip kenarı gibi etkileşimli öğelerin sınırı (3:1 üstü).

### Tertiary
- **WhatsApp ikonu, açık zeminde** (#178A45) ve **koyu zeminde** (#25D366): yalnız WhatsApp ikonunun çizgisi. Yazı, zemin ya da başka bir öğe için kullanılmaz.

### Named Rules
**Tek Kırmızı Kuralı.** Bir ekranda kırmızı en fazla iki işte görünür: fiyat ve tek bir vurgu. Üçüncü bir kırmızı öğe gerekiyorsa biri mürekkebe döner.

**Renk Fotoğrafın Kuralı.** Doygun renk yalnız müşteri işlerinin fotoğraflarında olur. Arka plan, kart ve bölüm zemini hiçbir zaman renkli değildir.

**Okunurluk Kuralı.** Her yazı zemine karşı en az 4.5:1 (24px ve üstü büyük yazı 3:1). Yeni bir renk eşleşmesi eklenmeden önce oran hesaplanır.

## Typography

**Display / Body / Label Fonts:** Manrope (fallback: system-ui, sans-serif). Tek aile; geniş, sıcak ve Türkçe karakterlerde (İ, ş, ğ) sağlam. Kendi sunucumuzdan 400–800 ağırlıklarında yüklenir; 900 kullanılmaz.

### Hierarchy
- **Display** (800, 2.5rem, 1.05, -0.03em): sayfa başına tek hero başlığı.
- **Headline** (800, 1.75rem, 1.1, -0.025em): bölüm başlıkları (h2).
- **Title** (800, 1.25rem, 1.25, -0.01em): ürün adı, kart başlığı, fiyat.
- **Body** (500, 1rem, 1.5): açıklama ve paragraflar; satır uzunluğu en fazla ~65 karakter.
- **Label** (700, 0.8125rem, 1.4): buton, chip, teknik özellik etiketi, sipariş çubuğu.

**Sıkı Harf Aralığı Sınırı Kuralı.** Harf aralığı -0.035em'den sıkı olmaz; Türkçe büyük harflerde noktalar ve çengeller birbirine değmemeli.

## Layout

Telefon önce: tasarım 390px genişlikte kurulur, sonra genişletilir. İçerik kabı en fazla 72rem (1152px), kenar boşluğu telefonda 16–20px, masaüstünde 32px.

Boşluk ritmi 4'ün katlarıdır: 4 / 8 / 16 / 24 / 40px; bölümler arası 64px. Ürün listesi telefonda kompakt yatay kart ya da iki sütun; masaüstünde 3 sütun.

Ana sayfada ilk ekran şunu göstermeli: ne basıldığı (gerçek fotoğraf), ne kadar tuttuğu (adetle fiyat), ne kadar sürede ve tasarımın ücretsiz olduğu, nereden sipariş verileceği.

## Elevation & Depth

Gölge neredeyse yoktur; derinlik kâğıt (#F5F2EC) ile beyaz kart (#FFFFFF) arasındaki ton farkından gelir.

**Shadow Vocabulary:**
- Yok (varsayılan): kartlar düz, gerekirse 1px yumuşak çizgi (#CFC8BA).
- `0 -4px 16px rgba(28, 34, 48, .10)`: yalnız ekranın altına yapışan sipariş çubuğu, içerikten ayrılsın diye.

**Parlama Yok Kuralı.** Renkli ya da sıfır kaymalı (glow) gölge kullanılmaz.

## Shapes

Yumuşak ama abartısız köşeler: küçük öğe 8px, buton ve fiyat kutusu 12px, ürün kartı 18px, telefon çerçevesi/büyük kap 28px. Fotoğraflar kartın köşesine kırpılır. Hap (tam yuvarlak) şekil yalnız ikon dairelerinde kullanılır, yazı rozetinde kullanılmaz.

## Components

**Birincil buton:** "Bas ve git" kadar net. Mürekkep zemin, beyaz yazı, 12px köşe, en az 48px yükseklik. WhatsApp'a gidiyorsa solunda WhatsApp ikonu. Hover'da soluk mürekkep; odakta 2px mürekkep dış çizgi + 2px boşluk; basılıyken 1px aşağı.

**Koyu zemin butonu:** Sipariş çubuğunun içinde. Beyaz zemin, mürekkep yazı, yeşil WhatsApp ikonu.

**Chip (seçenek ve kategori):** En az 44px yükseklik. Seçilmemiş: beyaz zemin, mürekkep yazı, kontrol çizgisi (#8C8576). Seçili: mürekkep zemin, beyaz yazı ve `aria-pressed="true"`. Mevcut seçimlerle olmayan seçenek: üstü çizili, soluk, seçilemez.

**Ürün kartı:** Beyaz, 18px köşe, gölgesiz. Üstte tam parlaklıkta fotoğraf (üzerinde yazı ya da karartma yok), altında ürün adı (Title) ve "1.000 adet 700 TL'den" biçiminde fiyat; rakam düzeltme kırmızısı.

**Fiyat kutusu:** Beyaz, 12px köşe. İlk satır "Ürün + adet + fiyat", ikinci satır teslim süresi ve "Tasarım desteği ücretsiz" (soluk mürekkep). Fiyat değişince `aria-live="polite"` ile duyurulur.

**Sipariş çubuğu (imza bileşeni):** Telefonda ürün sayfasının altına yapışır. Mürekkep zemin; solda seçili model, adet ve fiyat, sağda "Sipariş ver" koyu zemin butonu. Gönderilecek WhatsApp mesajının özeti butonun hemen üstünde görülebilir.

**Navigasyon:** Kâğıt zemin, solda "YapyapMatbaa" (Title), sağda menü. WhatsApp linkinin her zaman erişilebilir bir adı olur.

## Do's and Don'ts

### Do:
- **Do** gerçek baskı fotoğraflarını ilk ekranda ve tam parlaklıkta göster.
- **Do** fiyatı her yerde adetle yaz: "1.000 adet 700 TL".
- **Do** kırmızıyı (#C23B22) yalnız fiyat ve tek vurgu için kullan.
- **Do** WhatsApp'a giden her butonda WhatsApp ikonunu kullan; etiketler iki tane: "WhatsApp'tan Yaz" (genel), "WhatsApp'tan Sipariş Ver" (ürün).
- **Do** dokunma hedeflerini en az 44px yap.
- **Do** seçili durumları `aria-pressed` ile işaretle.

### Don't:
- **Don't** WhatsApp yeşilini zemin, yazı ya da marka rengi olarak kullanma.
- **Don't** fotoğrafların üstüne karartma, renkli katman ya da opaklık düşürme uygulama.
- **Don't** başlık üstüne küçük renkli etiket (eyebrow) ya da hap rozet koyma.
- **Don't** ızgara arka plan, parlama gölgesi ya da süs amaçlı soyut kart kullanma.
- **Don't** açık gri (#90A1B9 gibi) ya da açık yeşil (#11984B gibi) küçük yazı kullanma; okunurluk sınırını geçmiyor.
- **Don't** `font-black` (900) kullanma; yüklenen en kalın ağırlık 800.

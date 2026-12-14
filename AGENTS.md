# yapyapmatbaa · Uygulayıcı agent kuralları (Gemini CLI)

Bu projede işi Claude planlar ve inceler, sen (Gemini) uygularsın. Seni Claude terminalden çalıştırır.
Görevin her zaman `awp/briefs/` altındaki bir talimat dosyasıdır. Talimat yoksa kod yazma.

Proje: matbaa için statik katalog sitesi. React 19 + Vite 8 + Tailwind 4, pnpm. Backend yok, GitHub Pages.

## Çalışma şekli

1. Sana verilen talimatı (`awp/briefs/WP-xx.md`) baştan sona oku. "Bağlam" bölümündeki dosyaları da oku.
2. Branch'i Claude açmıştır. Branch değiştirme, git komutu çalıştırma (sadece `git status` ve `git diff` serbest).
3. Önce testleri yaz (`tests/`), çalıştır ve başarısız olduklarını gör. Sonra kodu yaz.
4. Adımları talimattaki sırayla uygula. Kendi fikrinle ek özellik, refactor ya da "iyileştirme" ekleme.
5. Bitince çalıştır: `pnpm test` ve `pnpm build`. İkisi de geçmeli.
6. Commit, push ve PR yapma; onları Claude yapar.
7. Son mesajın, talimatın sonundaki "Rapor" bölümünün doldurulmuş hali olsun.

## Kesin kurallar

- Sadece talimattaki "Dokunulacak dosyalar" listesindeki dosyalara dokun. Başka dosya gerekiyorsa DUR ve raporda yaz.
- `docs/site-data.schema.json` dosyasına dokunma.
- `awp/` klasöründeki dosyaları değiştirme (Rapor istenen yer hariç).
- `public/site-data.json` içindeki gerçek veriyi değiştirme; test için `tests/` altında sahte veri kullan.
- Yeni paket ekleme (`pnpm add`) yasak. Gerekirse DUR ve sor.
- Token, şifre, `.env` gibi gizli bilgileri okuma, yazma, loglama.
- Mimari karar verme. Talimatta yazmayan bir seçimle karşılaşırsan DUR, seçenekleri raporda yaz.
- Testleri geçirmek için testi silme ya da gevşetme.
- Tasarım işlerinde `DESIGN.md` kurallarına uy.

## Takıldığında

Talimat belirsizse, bir test bir türlü geçmiyorsa ya da kapsam dışına çıkman gerekiyorsa tahmin yürütme.
Dur ve Rapor bölümüne "Takıldım: ..." diye yaz. Claude yeni talimat yazar.

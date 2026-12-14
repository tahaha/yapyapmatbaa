# yapyapmatbaa

Matbaa için statik katalog sitesi (React 19 + Vite 8 + Tailwind 4, pnpm). Backend yok; GitHub Pages'te yayınlanır. Admin paneli değişiklikleri GitHub API ile `public/site-data.json` dosyasına commit eder.

- Geliştirme: `pnpm dev` · Test: `pnpm test` · Build: `pnpm build`
- Kullanıcıya kısa, sade Türkçe yaz.

## Work Packages (AWP)

Bu projede iş, `awp/work-packages.yaml` içindeki Work Package'lar (WP) üzerinden yürür. Plan `awp/PLAN.md` dosyasında görünür.

### Oturum kuralları

1. Her oturum tek WP ile başlar. WP id'sini, outcome'u, acceptance'ı ve context'i oku.
2. Kod yazmadan önce plan yaz: dokunacağın dosyalar ve yaklaşım. Onay bekle.
3. `build` WP'de önce acceptance'tan başarısız testleri yaz, sonra kodu. `tune` WP'de önce baseline eval al.
4. Mimari karar verme. Gerekiyorsa dur, seçenekleri yaz, açık karar öner.
5. WP'nin `scope` alanı dışındaki dosyaya dokunman gerekiyorsa dur ve sor.
6. Contract alanına (`docs/site-data.schema.json`) sadece `contract` tipli WP dokunur. Değişiklik gerekiyorsa dur ve yeni contract WP öner.
7. Secret, production verisi ve kişisel veri bağlama girmez (GitHub token'ı dahil).
8. Branch adı: `wp/<WP-id>-<kısa-ad>`.
9. Oturum sonunda `awp/work-packages.yaml` içinde WP'nin `status` ve `sessions_actual` alanlarını güncelle.

### Claude + Gemini CLI iş bölümü

Kodu Gemini CLI yazar; Claude planlar, talimat yazar, Gemini'yi çalıştırır ve inceler. Kullanıcı sadece Claude ile konuşur.

1. Claude WP'yi okur, plan yazar, onay alır.
2. Claude `awp/briefs/_SABLON.md` şablonuyla `awp/briefs/WP-xx.md` talimatını yazar ve branch'i açar. Kural dosyası: `AGENTS.md` (Gemini `.gemini/settings.json` ile otomatik okur).
3. Claude Gemini'yi çalıştırır (PowerShell):
   `& "$(npm prefix -g)\gemini.cmd" --approval-mode auto_edit -p "awp/briefs/WP-xx.md talimatını AGENTS.md kurallarına göre uygula."`
   Dosya düzenleme otomatik; kabuk komutu sadece `.gemini/settings.json` içindeki izinli listeden. Kimlik: kullanıcının `GEMINI_API_KEY` ortam değişkeni; değeri asla okunmaz ya da yazdırılmaz.
4. Claude diff'i ve Gemini'nin raporunu kontrol eder, `pnpm test` ve `pnpm build` çalıştırır, R1/R2'de `reviewer` agent'ı çalıştırır. Sorun varsa aynı dosyaya "Düzeltme" bölümü ekler ve Gemini'yi tekrar çalıştırır.
5. Temizse Claude commit ve push eder, PR açar ve `work-packages.yaml` dosyasını günceller.

Claude bu düzende ürün kodunu kendisi yazmaz; küçük düzeltmeler için bile önce kullanıcıya sorar.

### Review

- Review agent: R1/R2 WP'lerde `reviewer` agent'ı (`.claude/agents/reviewer.md`) WP id'siyle çalıştırılır; küçük işlerde `/code-review` da yeterli.
- R0: review agent yeterli.
- R1: review agent + ertesi gün kendi review'un.
- R2: ertesi gün taze gözle derin review + review agent. R2 checklist: yetki ve görünürlük, transaction sınırı, yan etkiler (repoya yazma), migration, kişisel veri.
- En fazla 3 açık R1/R2 PR. Limit doluysa yeni WP açılmaz, önce review.
- Hedef PR boyutu ~400 satır, üretilen dosyalar hariç.

### Sıradaki iş

"Sıradaki WP ne" diye sor. Seçim sırası: kritik yol → başlatılması gereken dış onay → en çok WP'nin önünü açan → en küçük.

import { ChevronRight } from 'lucide-react';
import { useEffect } from 'react';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useSiteContent } from '../hooks/useSiteContent.js';
import { openCookieSettings } from '../lib/analytics.js';
import { homeHref } from '../routing/sitePaths.js';

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-black tracking-[-0.03em] text-[#071b2b]">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-7 text-slate-600">{children}</div>
    </section>
  );
}

export default function KvkkPage() {
  const { contact } = useSiteContent();

  useEffect(() => {
    document.title = 'Gizlilik ve KVKK | YapyapMatbaa';
  }, []);

  const contactLine = [contact.phone, contact.email].filter(Boolean).join(' · ');

  return (
    <main className="min-h-screen bg-[#f6f8f7] text-[#102331]">
      <SiteHeader solid />
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <nav className="mb-8 flex items-center gap-1.5 text-xs font-bold text-slate-400" aria-label="Breadcrumb">
            <a href={homeHref} className="hover:text-[#11984b]">Ana Sayfa</a>
            <ChevronRight size={14} />
            <span className="text-[#11984b]">Gizlilik ve KVKK</span>
          </nav>

          <article className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-10">
            <h1 className="text-3xl font-black tracking-[-0.045em] text-[#071b2b] sm:text-4xl">
              Kişisel Verilerin Korunması Aydınlatma Metni
            </h1>
            <p className="mt-3 text-sm text-slate-400">Son güncelleme: 1 Aralık 2026</p>

            <Section title="1. Veri sorumlusu">
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) kapsamında veri sorumlusu Yapyapmatbaa’dır
                ({contact.productionLocation}). İletişim: {contactLine}.
              </p>
            </Section>

            <Section title="2. Hangi verileri işliyoruz?">
              <ul className="list-disc space-y-1.5 pl-5">
                <li><strong>Kimlik ve iletişim bilgileri:</strong> WhatsApp, telefon veya e-posta ile bize ulaştığınızda paylaştığınız ad, soyad, telefon numarası ve e-posta adresi.</li>
                <li><strong>Sipariş ve teslimat bilgileri:</strong> Sipariş ettiğiniz ürünler, teslimat adresi ve fatura bilgileri.</li>
                <li><strong>Tasarım içerikleri:</strong> Baskı için gönderdiğiniz logo, metin, görsel ve dosyalar.</li>
                <li><strong>Site kullanım bilgileri:</strong> Yalnızca izin verirseniz; ziyaret edilen sayfalar, cihaz ve tarayıcı türü gibi anonim istatistikler (Google Analytics).</li>
              </ul>
            </Section>

            <Section title="3. Verileri hangi amaçla işliyoruz?">
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Fiyat teklifi vermek, tasarım hazırlamak ve siparişinizi üretmek,</li>
                <li>Siparişinizi kargoya vermek ve sizinle iletişim kurmak,</li>
                <li>Fatura düzenlemek ve yasal yükümlülüklerimizi yerine getirmek,</li>
                <li>İzin vermeniz hâlinde sitemizin nasıl kullanıldığını ölçüp hizmetimizi geliştirmek.</li>
              </ul>
            </Section>

            <Section title="4. Hukuki sebep">
              <p>
                Verileriniz KVKK’nın 5. maddesinde yer alan; bir sözleşmenin kurulması ve ifası, hukuki yükümlülüğün
                yerine getirilmesi ve meşru menfaatimiz sebeplerine dayanılarak işlenir. Site istatistikleri için
                kullanılan çerezler ise yalnızca açık rızanız ile çalışır.
              </p>
            </Section>

            <Section title="5. Veriler kimlere aktarılır?">
              <p>
                Verileriniz yalnızca hizmetin gerektirdiği ölçüde; siparişi teslim eden kargo firmalarına, muhasebe ve
                mali müşavirlik hizmeti aldığımız kişilere ve yasal olarak yetkili kamu kurumlarına aktarılabilir.
                WhatsApp (Meta) ve Google Analytics (Google) hizmetlerinin sunucuları yurt dışında bulunduğundan, bu
                hizmetler üzerinden paylaşılan veriler yurt dışına aktarılmış olur.
              </p>
            </Section>

            <Section title="6. Ne kadar süre saklanır?">
              <p>
                Verileriniz işlenme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri (ör. vergi
                mevzuatı gereği fatura bilgileri için 10 yıl) boyunca saklanır, süre sonunda silinir veya anonim hâle
                getirilir.
              </p>
            </Section>

            <Section title="7. Haklarınız">
              <p>KVKK’nın 11. maddesi uyarınca;</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme ve bilgi talep etme,</li>
                <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
                <li>Aktarıldığı üçüncü kişileri bilme,</li>
                <li>Eksik veya yanlış işlenmişse düzeltilmesini, şartlar oluştuğunda silinmesini isteme,</li>
                <li>Otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme,</li>
                <li>Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme</li>
              </ul>
              <p>haklarına sahipsiniz. Taleplerinizi yukarıdaki iletişim bilgilerinden bize iletebilirsiniz; en geç 30 gün içinde yanıtlarız.</p>
            </Section>

            <Section title="8. Çerezler">
              <p>
                Sitemiz, çalışması için zorunlu olmayan hiçbir çerezi izniniz olmadan kullanmaz. İzin verirseniz Google
                Analytics, ziyaret istatistiklerini ölçmek için çerez kullanır. Tercihinizi istediğiniz zaman
                değiştirebilirsiniz.
              </p>
              <button
                type="button"
                onClick={openCookieSettings}
                className="mt-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-extrabold text-[#071b2b] transition hover:border-[#17c964] hover:text-[#11984b]"
              >
                Çerez tercihlerimi değiştir
              </button>
            </Section>
          </article>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

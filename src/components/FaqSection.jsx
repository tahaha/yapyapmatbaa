import { ChevronDown } from 'lucide-react';
import { useSiteContent } from '../hooks/useSiteContent.js';

export default function FaqSection() {
  const { faq } = useSiteContent();
  const items = (faq?.items || []).filter((item) => item.question && item.answer);
  if (items.length === 0) return null;

  // Google'ın arama sonuçlarında soruları gösterebilmesi için yapılandırılmış veri
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section id="sss" className="scroll-mt-8 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-black uppercase tracking-[.18em] text-[#11984b]">{faq.badge}</p>
          <h2 className="text-3xl font-black tracking-[-0.045em] text-[#071b2b] sm:text-5xl">{faq.title}</h2>
        </div>
        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition open:border-[#17c964]/40 open:shadow-[0_10px_30px_rgba(7,27,43,.05)] sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#071b2b] [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown size={20} className="shrink-0 text-[#11984b] transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </section>
  );
}

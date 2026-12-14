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
          <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">{faq.title}</h2>
        </div>
        <div className="space-y-3">
          {items.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-rule-soft bg-card p-5 open:border-rule-control sm:p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown size={20} className="shrink-0 text-ink transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-sm leading-7 text-ink-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </section>
  );
}

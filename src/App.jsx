import { ArrowRight, Check, MessageCircle, Palette, Truck } from 'lucide-react';
import CampaignSection from './components/CampaignSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import FeaturedSection from './components/FeaturedSection.jsx';
import InstagramSection from './components/InstagramSection.jsx';
import ProductCard from './components/ProductCard.jsx';
import { resolveImageSrc } from './components/ProductImage.jsx';
import ReviewsSection from './components/ReviewsSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { createWhatsAppUrl } from './config/contact.js';
import { useSiteContent } from './hooks/useSiteContent.js';
import { useProducts } from './hooks/useProducts.js';
import { formatProofLine, getHeroPhotos, getHeroProof, getOtherProducts } from './lib/heroProof.js';
import { productHref, productsHref } from './routing/sitePaths.js';

const stepIcons = [MessageCircle, Palette, Truck];

export default function Home() {
  const products = useProducts().filter((product) => product.active);
  const content = useSiteContent();

  const whatsappUrl = createWhatsAppUrl();
  const proof = getHeroProof(products);
  const proofLine = formatProofLine(proof);
  const heroPhotos = getHeroPhotos(products);
  const otherProducts = getOtherProducts(products);

  return (
    <main id="top" className="min-h-screen overflow-x-clip bg-paper text-ink">
      <SiteHeader />

      {/* Hero */}
      <section className="bg-paper pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="max-w-2xl">
            <h1 className="text-[2.5rem] font-black leading-[1.06] tracking-[-0.03em] text-balance sm:text-6xl lg:text-[4rem]">
              {content.hero.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted sm:text-xl">
              {content.hero.description}
            </p>

            {proofLine && (
              <a
                href={productHref(proof.slug)}
                className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-rule-soft py-4 text-base font-bold text-ink hover:underline hover:underline-offset-4"
              >
                <span>{proofLine.item}</span>
                <span className="text-2xl font-black tabular-nums text-proof-red">{proofLine.price}</span>
                {proofLine.delivery && (
                  <span className="w-full text-ink-muted sm:w-auto">
                    <span className="hidden sm:inline" aria-hidden="true">· </span>{proofLine.delivery}
                  </span>
                )}
              </a>
            )}
            {content.hero.badge && (
              <p className="mt-3 flex items-center gap-2 text-sm font-bold text-ink">
                <Check size={17} aria-hidden="true" /> {content.hero.badge}
              </p>
            )}

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-ink px-6 py-4 text-base font-extrabold text-card transition hover:bg-ink-muted"
              >
                <MessageCircle size={22} className="text-whatsapp-icon-on-ink" aria-hidden="true" />WhatsApp'tan Yaz
              </a>
              <a href={productsHref} className="flex min-h-11 items-center justify-center gap-1.5 text-sm font-extrabold text-ink underline underline-offset-4">
                Tüm ürünleri gör <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {heroPhotos.length > 0 && (
            <div className="grid grid-cols-[1.35fr_1fr] items-end gap-3 sm:gap-4">
              {heroPhotos.map((photo, i) => (
                <a
                  key={photo.slug}
                  href={productHref(photo.slug)}
                  className={`overflow-hidden rounded-[18px] border border-rule-soft bg-card ${i === 0 ? 'aspect-[4/5]' : 'aspect-square'}`}
                >
                  <img
                    src={resolveImageSrc(photo.src)}
                    alt={photo.alt}
                    className="h-full w-full object-cover"
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Kampanyalar */}
      <CampaignSection />

      {/* Öne Çıkan Ürünler */}
      <FeaturedSection products={products} />

      {/* Ürünlerimiz / Hizmetler */}
      <section id="hizmetler" className="scroll-mt-8 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">{content.services.title}</h2>
            <div className="sm:text-right">
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                {content.services.description}
              </p>
              <a href={productsHref} className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold text-ink underline underline-offset-4">
                Tüm ürünleri gör <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          {otherProducts.length > 0 && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Nasıl Çalışıyoruz */}
      <section id="surec" className="scroll-mt-8 bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">{content.howItWorks.title}</h2>
            <p className="mt-4 text-ink-muted">{content.howItWorks.description}</p>
          </div>
          <ol className="grid gap-5 md:grid-cols-3">
            {content.howItWorks.steps.map((step, i) => {
              const Icon = stepIcons[i] || MessageCircle;
              return (
                <li key={i} className="rounded-[18px] border border-rule-soft bg-paper p-6 sm:p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-paper" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="text-sm font-bold text-ink-muted">Adım {i + 1}</span>
                  </div>
                  <h3 className="text-xl font-extrabold tracking-[-0.02em] text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-pretty text-ink-muted">{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Müşteri Yorumları */}
      <ReviewsSection />

      {/* Instagram Galeri */}
      <InstagramSection />

      {/* Sık Sorulan Sorular */}
      <FaqSection />

      {/* WhatsApp CTA */}
      <section className="border-b border-paper/15 bg-ink py-20 text-paper sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="max-w-2xl text-3xl text-balance font-black leading-tight tracking-[-0.03em] sm:text-5xl">
              {content.cta.title}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-paper/80">
              {content.cta.description}
            </p>
            {content.cta.badge && (
              <p className="mt-4 flex items-center gap-2 text-sm font-bold text-paper">
                <Check size={17} aria-hidden="true" /> {content.cta.badge}
              </p>
            )}
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-card px-6 py-4 font-extrabold text-ink transition hover:bg-paper"
          >
            <MessageCircle size={22} className="text-whatsapp-icon" aria-hidden="true" />WhatsApp'tan Yaz
          </a>
        </div>
      </section>

      <SiteFooter />

      {/* Mobil WhatsApp FAB */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp'tan Yaz"
        className="fixed bottom-4 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-card shadow-[0_8px_24px_rgba(28,34,48,.28)] transition hover:bg-ink-muted sm:hidden"
      >
        <MessageCircle size={26} className="text-whatsapp-icon-on-ink" aria-hidden="true" />
      </a>
    </main>
  );
}

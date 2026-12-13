import { ArrowRight, Clock, Tag } from 'lucide-react';
import { getActiveCampaigns } from '../data/campaignStore.js';
import { formatPrice } from '../data/productStore.js';
import { productHref } from '../routing/sitePaths.js';

function daysLeft(endDate) {
  if (!endDate) return null;
  const diff = Math.ceil((new Date(endDate) - new Date()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : null;
}

export default function CampaignSection() {
  const campaigns = getActiveCampaigns();
  if (campaigns.length === 0) return null;

  return (
    <section className="scroll-mt-8 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 sm:mb-14">
          <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">
            Kaçırmak istemeyeceğiniz fırsatlar.
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((camp) => {
            const remaining = daysLeft(camp.endDate);
            const discount = camp.oldPrice > 0 ? Math.round(((camp.oldPrice - camp.campaignPrice) / camp.oldPrice) * 100) : 0;
            return (
              <article
                key={camp.id}
                className="group relative overflow-hidden rounded-[18px] border border-rule-soft bg-card"
              >
                <div className="p-6 sm:p-7">
                  {/* Kampanya etiketi */}
                  {camp.badgeText && (
                    <p className="mb-4 text-sm font-bold text-ink">{camp.badgeText}</p>
                  )}

                  {/* Baslik */}
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-paper text-ink" aria-hidden="true">
                      <Tag size={19} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-black tracking-[-0.02em] text-ink">{camp.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-muted">{camp.description}</p>
                    </div>
                  </div>

                  {/* Fiyat */}
                  <div className="mt-6 flex items-end gap-3">
                    <span className="text-3xl font-black tracking-[-0.03em] tabular-nums text-proof-red">
                      {formatPrice(camp.campaignPrice)}
                    </span>
                    {camp.oldPrice > 0 && (
                      <span className="mb-0.5 text-lg font-bold tabular-nums text-ink-muted line-through">
                        {formatPrice(camp.oldPrice)}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="mb-1 text-sm font-extrabold text-ink">
                        %{discount}
                      </span>
                    )}
                  </div>

                  {/* Kalan sure */}
                  {remaining && (
                    <div className="mt-4 flex items-center gap-2 text-xs font-bold text-ink-muted">
                      <Clock size={13} aria-hidden="true" />
                      <span>Son {remaining} gün</span>
                    </div>
                  )}

                  {/* Detay butonu */}
                  {camp.productSlug && (
                    <a
                      href={productHref(camp.productSlug)}
                      className="mt-6 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-extrabold text-card transition hover:bg-ink-muted"
                    >
                      Detayları Gör <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

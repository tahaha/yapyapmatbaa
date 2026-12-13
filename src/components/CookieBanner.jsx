import { useEffect, useState } from 'react';
import { getConsent, getGaId, setConsent, subscribeToCookieSettings } from '../lib/analytics.js';
import { kvkkHref } from '../routing/sitePaths.js';

/** Ziyaretçi sayacı açıksa ve ziyaretçi henüz seçim yapmadıysa çerez iznini sorar. */
export default function CookieBanner() {
  const [open, setOpen] = useState(() => Boolean(getGaId()) && getConsent() === null);

  useEffect(() => subscribeToCookieSettings(() => setOpen(Boolean(getGaId()))), []);

  if (!open) return null;

  const choose = (value) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Çerez tercihleri"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-xl border border-rule-soft bg-card p-4 text-ink shadow-[0_-4px_16px_rgba(28,34,48,.10)] sm:bottom-5 sm:p-5"
    >
      <p className="text-sm leading-6 text-ink-muted">
        Sitemizi geliştirmek için, izin verirseniz ziyaret istatistiklerini Google Analytics çerezleriyle ölçüyoruz.{' '}
        <a href={kvkkHref} className="font-bold text-proof-red underline hover:text-proof-red-deep">Ayrıntılar</a>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="min-h-12 flex-1 rounded-xl border border-rule-control bg-card px-4 text-sm font-bold text-ink transition hover:bg-paper"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="min-h-12 flex-1 rounded-xl bg-ink px-4 text-sm font-extrabold text-card transition hover:bg-ink-muted"
        >
          Kabul et
        </button>
      </div>
    </div>
  );
}

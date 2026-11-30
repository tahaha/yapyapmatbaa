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
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-4 text-[#102331] shadow-[0_20px_50px_rgba(7,27,43,.2)] sm:bottom-5 sm:p-5"
    >
      <p className="text-sm leading-6 text-slate-600">
        Sitemizi geliştirmek için, izin verirseniz ziyaret istatistiklerini Google Analytics çerezleriyle ölçüyoruz.{' '}
        <a href={kvkkHref} className="font-bold text-[#11984b] underline">Ayrıntılar</a>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="min-h-11 flex-1 rounded-xl border border-slate-200 px-4 text-sm font-bold text-slate-600 transition hover:bg-slate-50"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="min-h-11 flex-1 rounded-xl bg-[#17c964] px-4 text-sm font-extrabold text-[#061c13] transition hover:bg-[#21d970]"
        >
          Kabul et
        </button>
      </div>
    </div>
  );
}

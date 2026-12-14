import { Menu, MessageCircle, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createWhatsAppUrl } from '../config/contact.js';
import { homeHref, productsHref } from '../routing/sitePaths.js';

/** onInk: koyu (mürekkep) zemin üstünde mi? Footer'da true, header'da false. */
export function Logo({ onInk = false }) {
  return (
    <a href={homeHref} className="group flex items-center gap-2.5" aria-label="YapyapMatbaa ana sayfa">
      <span
        className={`grid h-10 w-10 place-items-center rounded-lg transition-transform group-hover:-rotate-3 ${
          onInk ? 'bg-paper text-ink' : 'bg-ink text-paper'
        }`}
      >
        <Printer size={21} strokeWidth={2.4} />
      </span>
      <span className={`text-[17px] font-extrabold tracking-[-0.03em] ${onInk ? 'text-paper' : 'text-ink'}`}>
        yapyapmatbaa
      </span>
    </a>
  );
}

const menuLinks = [
  { label: 'Ürünler', href: productsHref },
  { label: 'Nasıl çalışır?', href: `${homeHref}#surec` },
  { label: 'İletişim', href: `${homeHref}#iletisim` },
];

export default function SiteHeader({ solid = false }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Menü açıkken Esc ile kapat
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`${solid ? 'relative border-b border-rule-soft bg-paper' : 'absolute'} inset-x-0 top-0 z-30 text-ink`}>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-ink-muted md:flex" aria-label="Ana menü">
          {menuLinks.map((link) => (
            <a key={link.label} className="transition-colors hover:text-ink" href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp'tan yaz"
            className="flex min-h-11 items-center gap-2 rounded-xl border border-rule-control bg-card px-3.5 text-xs font-bold text-ink transition hover:bg-paper sm:px-4 sm:text-sm"
          >
            <MessageCircle size={17} className="text-whatsapp-icon" aria-hidden="true" />{' '}
            <span className="hidden min-[380px]:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobil-menu"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="grid h-11 w-11 place-items-center rounded-xl border border-rule-control bg-card text-ink transition hover:bg-paper md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobil-menu" className="mx-5 rounded-xl border border-rule-soft bg-card p-2 md:hidden" aria-label="Mobil menü">
          {menuLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-4 py-3.5 text-base font-bold text-ink transition hover:bg-paper"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

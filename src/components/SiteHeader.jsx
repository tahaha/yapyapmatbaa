import { Menu, MessageCircle, Printer, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createWhatsAppUrl } from '../config/contact.js';
import { homeHref, productsHref } from '../routing/sitePaths.js';

export function Logo({ dark = true }) {
  return <a href={homeHref} className="group flex items-center gap-2.5" aria-label="YapyapMatbaa ana sayfa"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#17c964] text-[#071b2b] shadow-[0_7px_20px_rgba(23,201,100,.24)] transition-transform group-hover:-rotate-3"><Printer size={21} strokeWidth={2.4} /></span><span className={`text-[17px] font-extrabold tracking-[-0.04em] ${dark ? 'text-white' : 'text-[#071b2b]'}`}>yapyap<span className="text-[#17c964]">matbaa</span></span></a>;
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
    <header className={`${solid ? 'relative bg-[#071b2b]' : 'absolute'} inset-x-0 top-0 z-30`}>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/70 md:flex" aria-label="Ana menü">
          {menuLinks.map((link) => (
            <a key={link.label} className="transition-colors hover:text-white" href={link.href}>{link.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white backdrop-blur transition hover:bg-white/15 sm:px-4 sm:text-sm">
            <MessageCircle size={17} /> <span className="hidden min-[380px]:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobil-menu"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition hover:bg-white/15 md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobil-menu" className="mx-5 rounded-2xl border border-white/10 bg-[#0c293b] p-2 shadow-2xl md:hidden" aria-label="Mobil menü">
          {menuLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-4 py-3.5 text-base font-bold text-white transition hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

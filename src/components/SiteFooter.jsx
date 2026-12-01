import { Camera, Clock, ExternalLink, Mail, MapPin, Phone, Truck } from 'lucide-react';
import { Logo } from './SiteHeader.jsx';
import { useInstagram } from '../hooks/useInstagram.js';
import { useSiteContent } from '../hooks/useSiteContent.js';
import { kvkkHref } from '../routing/sitePaths.js';

function FooterItem({ icon: Icon, label, children }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 shrink-0 text-[#54e98f]" size={20} />
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}

export default function SiteFooter() {
  const { contact, footer } = useSiteContent();
  const { settings: instagram } = useInstagram();
  const mapQuery = String(contact.address || contact.productionLocation || '').trim();
  const mapLink = contact.mapsUrl || (mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : '');

  return (
    <footer id="iletisim" className="bg-[#071b2b] text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <FooterItem icon={MapPin} label="Üretim yeri">
            <p className="font-bold">{contact.productionLocation}</p>
            {contact.address && <p className="mt-1 text-sm leading-6 text-slate-300">{contact.address}</p>}
            {mapLink && (
              <a href={mapLink} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#54e98f] transition hover:text-white">
                Haritada aç <ExternalLink size={14} />
              </a>
            )}
          </FooterItem>
          <FooterItem icon={Phone} label="İletişim">
            <a href={contact.phoneHref} className="block font-bold transition hover:text-[#54e98f]">{contact.phone}</a>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="mt-1 flex items-center gap-1.5 break-all text-sm text-slate-300 transition hover:text-[#54e98f]">
                <Mail size={14} className="shrink-0" /> {contact.email}
              </a>
            )}
          </FooterItem>
          {contact.workingHours && (
            <FooterItem icon={Clock} label="Çalışma saatleri">
              <p className="whitespace-pre-line text-sm leading-6 text-slate-300">{contact.workingHours}</p>
            </FooterItem>
          )}
          <FooterItem icon={Truck} label="Kargo bilgisi">
            <p className="text-sm leading-6 text-slate-300">{contact.shippingInfo}</p>
          </FooterItem>
        </div>
        {contact.showMap !== false && mapQuery && (
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="YapyapMatbaa konumu"
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              className="block h-64 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-center sm:flex-row sm:text-left">
          <Logo />
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-slate-400" aria-label="Alt menü">
            {instagram.profileUrl && (
              <a href={instagram.profileUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 transition hover:text-white">
                <Camera size={16} /> Instagram
              </a>
            )}
            <a href={kvkkHref} className="transition hover:text-white">Gizlilik ve KVKK</a>
          </nav>
          <p className="text-xs text-slate-500">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

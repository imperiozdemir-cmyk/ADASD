import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Download } from 'lucide-react';
import { VeralaqLogo } from './VeralaqLogo';
import { siteSettings } from '../data/siteSettings';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Ana Sayfa' },
    { path: '/modeller', label: 'Kapak Modelleri' },
    { path: '/renkler', label: 'Renk Koleksiyonu' },
    { path: '/ozellikler', label: 'Özellikler' },
    { path: '/vizyon', label: 'VERALAQ Vizyon' },
    { path: '/bayiler', label: 'Yetkili Bayiler' },
    { path: '/hakkimizda', label: 'Hakkımızda' },
    { path: '/iletisim', label: 'İletişim' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8D0C4] bg-[#FCFAF6]/95 backdrop-blur-md">
      <div className="border-b border-[#E6DFD5] bg-[#F1ECE4] px-4 py-1.5 text-[10px] tracking-wider text-[#4D4740]">
        <div className="mx-auto flex max-w-7xl items-center justify-end gap-5 uppercase tracking-[0.14em]">
          <a href={`tel:${siteSettings.phone}`} className="flex items-center gap-1.5 transition-colors hover:text-[#8A6B40]">
            <Phone className="h-3 w-3" />
            <span>{siteSettings.formattedPhone}</span>
          </a>
          <Link to="/katalog-indir" className="flex items-center gap-1.5 font-semibold transition-colors hover:text-[#8A6B40]">
            <Download className="h-3 w-3" />
            <span>Katalog İndir</span>
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-5">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="shrink-0 bg-black px-2 py-1.5">
            <VeralaqLogo size="md" showSubtext={true} />
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 text-[9px] font-semibold uppercase tracking-[0.12em] lg:flex xl:gap-4 xl:text-[10px]">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative whitespace-nowrap py-2 transition-colors ${
                  isActive(link.path)
                    ? 'text-[#2B2722] after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:bg-[#A9824B]'
                    : 'text-[#5F584F] hover:text-[#211E1A]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden shrink-0 lg:flex">
            <Link
              to="/katalog-indir"
              className="inline-flex items-center gap-1.5 whitespace-nowrap bg-[#25211D] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#3A342E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Katalog İndir</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="border border-[#CFC5B8] p-2 text-[#29251F] transition hover:bg-[#F1ECE4] lg:hidden"
            aria-label="Menü"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#E2DBD1] bg-[#FCFAF6] px-6 pb-6 pt-4 lg:hidden">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block border-b border-[#EEE8DE] py-3 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                  isActive(link.path) ? 'text-[#8A6B40]' : 'text-[#4F4840]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            <Link
              to="/katalog-indir"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#25211D] py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
            >
              <Download className="h-4 w-4" /> Katalog İndir
            </Link>
            <a
              href={`tel:${siteSettings.phone}`}
              className="flex items-center justify-center gap-2 border border-[#CFC5B8] bg-white py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#2C2823]"
            >
              <Phone className="h-4 w-4" /> {siteSettings.formattedPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LOGO_URL } from '../data/volikalcerData';

const NAV_LINKS = [
  { href: '#tentang-kami', label: 'Tentang Kami' },
  { href: '#cara-mengikuti-sesi', label: 'Cara Mengikuti Sesi' },
  { href: '#aktivitas', label: 'Rangkaian Aktivitas' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#ulasan', label: 'Ulasan' },
  { href: '#kerja-sama', label: 'Kerja Sama' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#00193d]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 group"
          aria-label="Beranda VoliKalcer"
        >
          <img
            src={LOGO_URL}
            alt="Logo VoliKalcer"
            referrerPolicy="no-referrer"
            className="h-10 w-10 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-2xl font-bold tracking-tight uppercase">
            Voli<span className="text-[#ffc11e]">Kalcer</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-medium text-slate-200"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#ffc11e] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-0 after:bg-[#ffc11e] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center p-2 min-w-[44px] min-h-[44px] text-white hover:text-[#ffc11e] rounded-md transition-colors"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#00122b] border-t border-white/10 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-base font-medium text-slate-100 hover:text-[#ffc11e] hover:bg-white/5 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

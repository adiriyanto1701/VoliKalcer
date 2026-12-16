import {
  HOMEBASE_LABEL,
  INSTAGRAM_URL,
  LOGO_URL,
  OFFICIAL_EMAIL,
  RECLUB_URL,
  TIKTOK_URL,
  WHATSAPP_GROUP_URL,
  YOUTUBE_URL,
} from '../data/volikalcerData';

export function Footer() {
  return (
    <footer className="bg-[#00122b] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={LOGO_URL}
                alt="Logo VoliKalcer"
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain"
              />
              <span className="font-display text-2xl font-bold text-white uppercase tracking-tight">
                Voli<span className="text-[#ffc11e]">Kalcer</span>
              </span>
            </div>
            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              Komunitas Bola Voli #1 di daerah Depok &amp; Bogor yang terbuka untuk semua level
              permainan. Main bareng, berkembang bersama, dan terus bergerak. #VolilagiVolilagi
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Navigasi</p>
            <ul className="space-y-2">
              <li>
                <a href="#tentang-kami" className="hover:text-[#ffc11e] transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#cara-mengikuti-sesi" className="hover:text-[#ffc11e] transition-colors">
                  Cara Mengikuti Sesi
                </a>
              </li>
              <li>
                <a href="#aktivitas" className="hover:text-[#ffc11e] transition-colors">
                  Rangkaian Aktivitas
                </a>
              </li>
              <li>
                <a href="#galeri" className="hover:text-[#ffc11e] transition-colors">
                  Galeri
                </a>
              </li>
              <li>
                <a href="#kerja-sama" className="hover:text-[#ffc11e] transition-colors">
                  Kerja Sama
                </a>
              </li>
              <li>
                <a href="#ulasan" className="hover:text-[#ffc11e] transition-colors">
                  Ulasan
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-semibold text-white">Kontak &amp; Lokasi</p>
            <p>{HOMEBASE_LABEL}</p>
            <p>
              Email:{' '}
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="text-[#ffc11e] hover:underline"
              >
                {OFFICIAL_EMAIL}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ffc11e] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ffc11e] transition-colors"
              >
                TikTok
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ffc11e] transition-colors"
              >
                YouTube
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={RECLUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#ffc11e] transition-colors"
              >
                Reclub
              </a>
            </div>
            <p>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ffc11e] hover:underline font-semibold"
              >
                Mari bergabung bersama kami (Grup WhatsApp)
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 VoliKalcer Community. Seluruh hak cipta dilindungi.</p>
          <p>#VolilagiVolilagi · {HOMEBASE_LABEL}</p>
        </div>
      </div>
    </footer>
  );
}

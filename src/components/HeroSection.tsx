import { useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Users } from 'lucide-react';
import {
  COMMUNITY_METRICS,
  HERO_IMAGE_URL,
  HOMEBASE_LABEL,
  LOGO_URL,
  RECLUB_URL,
  WHATSAPP_GROUP_URL,
} from '../data/volikalcerData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative bg-[#00193d] text-white overflow-hidden">
      {/* Background 16:9 Action Photography with High-Contrast Scrim */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={HERO_IMAGE_URL}
            alt="Pertandingan komunitas VoliKalcer di lapangan indoor"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center opacity-50"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#00193d] via-[#0a2852] to-[#00122b]" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#00193d] via-[#00193d]/88 to-[#00193d]/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#00122b] via-transparent to-[#00193d]/40"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#ffc11e] tracking-wide mb-4">
              Komunitas Voli Urban · {HOMEBASE_LABEL} · #VolilagiVolilagi
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.02] mb-6"
              style={{
                fontSize: 'clamp(2.65rem, 4.8vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              Main Voli Bareng, Bangun Koneksi Tanpa Batas.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
              VoliKalcer adalah rumah bagi pecinta bola voli lintas level di {HOMEBASE_LABEL}—dari
              sesi fun game rutin yang hangat, coaching clinic bersama pelatih berpengalaman, hingga
              turnamen antar-komunitas yang sportif dan penuh energi.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Mari bergabung bersama kami</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={RECLUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-white hover:text-[#ffc11e] bg-white/10 hover:bg-white/15 border border-white/25 hover:border-[#ffc11e]/60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>Reclub</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Spotlight Card: Official Emblem & HomeBase */}
          <div className="lg:col-span-5 flex items-center">
            <div className="w-full bg-[#0a2852]/85 backdrop-blur-md border border-white/15 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-5 pb-6 border-b border-white/10">
                <div className="bg-white rounded-lg p-2.5 shrink-0">
                  <img
                    src={LOGO_URL}
                    alt="Emblem Resmi VoliKalcer"
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#ffc11e] mb-1">
                    Komunitas Voli Terbuka
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    VoliKalcer · #VolilagiVolilagi
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#ffc11e] shrink-0" />
                  <span>HomeBase Utama: {HOMEBASE_LABEL}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#ffc11e] shrink-0" />
                  <span>Terbuka untuk Pemula, Menengah &amp; Kompetitif</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-300">Grup Koordinasi Anggota</p>
                  <p className="text-sm font-semibold text-[#ffc11e]">
                    Komunitas WhatsApp Resmi
                  </p>
                </div>
                <a
                  href="#tentang-kami"
                  className="px-4 py-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Tentang Kami
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {COMMUNITY_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#ffc11e] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

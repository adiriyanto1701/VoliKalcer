import { useState } from 'react';
import { ChevronLeft, ChevronRight, Medal, Trophy } from 'lucide-react';
import {
  ABOUT_PILLARS,
  AMBASSADOR_PROFILE,
  KALCER_BOARD_IMAGE_URL,
  KALCER_BOARD_MEMBERS,
  LOGO_URL,
} from '../data/volikalcerData';

const YEAR_FILTERS = ['Semua', '2026', '2025', '2024', '2023', '2022'] as const;
type YearFilter = (typeof YEAR_FILTERS)[number];

export function AboutSection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [selectedYear, setSelectedYear] = useState<YearFilter>('Semua');
  const [selectedBoardId, setSelectedBoardId] = useState<string | null>(null);

  const photos = AMBASSADOR_PROFILE.photos;
  const activePhoto = photos[activePhotoIndex] ?? photos[0];

  const goldCount = AMBASSADOR_PROFILE.achievements.filter(
    (a) => a.medal === 'Emas'
  ).length;
  const silverCount = AMBASSADOR_PROFILE.achievements.filter(
    (a) => a.medal === 'Perak'
  ).length;

  const filteredAchievements =
    selectedYear === 'Semua'
      ? AMBASSADOR_PROFILE.achievements
      : AMBASSADOR_PROFILE.achievements.filter((a) => a.year === selectedYear);

  return (
    <section id="tentang-kami" className="py-20 lg:py-24 bg-[#F8F9FB] text-[#00193d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Brand Crest Showcase & Community Quote */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#00193d] text-white rounded-xl p-8 sm:p-10">
            <div>
              <p className="text-xs font-medium text-[#ffc11e] mb-6">Tentang Kami</p>

              <div className="bg-white rounded-xl p-6 sm:p-8 flex items-center justify-center mb-8">
                <img
                  src={LOGO_URL}
                  alt="Logo Resmi VoliKalcer — Volilagi Volilagi"
                  referrerPolicy="no-referrer"
                  className="w-44 h-44 sm:w-52 sm:h-52 object-contain"
                />
              </div>
            </div>

            <blockquote className="pt-6 border-t border-white/15 space-y-3">
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                “Ada masa ketika seragam pertandingan harus dilipat, dan lapangan tergantikan oleh
                meja kerja. Tapi bagi jiwa seorang atlet, panggilan lapangan tak pernah benar-benar
                hilang. Dari kerinduan itulah VoliKalcer tumbuh, bukan sekadar tempat mencari
                keringat di sela kesibukan, melainkan rumah kedua bagi para mantan atlet untuk tetap
                menghidupkan hobi, bertemu kawan-kawan seru, dan bermain voli dengan bahagia sampai
                tua nanti.”
              </p>
              <footer className="text-xs sm:text-sm text-[#ffc11e] font-medium">
                Muhammad Adi Riyanto - Pendiri VoliKalcer
              </footer>
            </blockquote>
          </div>

          {/* Right: Editorial Narrative & Numbered Principles */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#00193d]/70 mb-2">Tentang Kami</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00193d] leading-[1.06] mb-6"
              style={{ textWrap: 'balance' }}
            >
              Menjadi Rumah Bola Voli yang Hangat, Solid, dan Menginspirasi untuk Tumbuh Bersama.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
              Lahir dari kerinduan menjaga api kecintaan pada bola voli di tengah kesibukan
              rutinitas, VoliKalcer hadir dengan homebase di Depok &amp; Bogor sebagai wadah yang
              hangat, humanis, dan terbuka bagi siapa saja, mulai dari yang baru belajar passing,
              pekerja, mahasiswa, hingga mantan atlet. Kami percaya voli bukan sekadar mengejar
              kemenangan atau skor 25 poin, melainkan ruang untuk merawat kebersamaan, memperluas
              relasi, menghargai proses, dan bertumbuh menjadi pribadi yang kuat, peduli, serta
              berprestasi hingga masa tua.
            </p>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-sm font-semibold text-[#eab00e] tabular-nums">
                      {pillar.index}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#00193d] leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="sm:col-span-8 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kepengurusan Inti Section */}
        <div className="mt-16 pt-14 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00193d]">
                Kepengurusan Inti
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Para pendiri dan penggerak utama di balik berjalannya setiap sesi dan program
              komunitas VoliKalcer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Founders Group Photo */}
            <div className="lg:col-span-8 flex items-center justify-center">
              <img
                src={KALCER_BOARD_IMAGE_URL}
                alt="Kepengurusan Inti — Abshir M.H., M. Adi R., dan Zhafira N.I."
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[460px] object-contain"
              />
            </div>

            {/* Founders Role Cards */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              {KALCER_BOARD_MEMBERS.map((member) => {
                const isSelected = selectedBoardId === member.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedBoardId(member.id)}
                    className={`rounded-xl border p-5 sm:p-6 flex-1 flex flex-col justify-center text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#00193d] border-[#00193d] text-white'
                        : 'bg-white border-slate-200 text-[#00193d] hover:border-[#00193d]/40'
                    }`}
                  >
                    <div className="mb-1.5">
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-[#ffc11e]' : 'text-[#eab00e]'
                        }`}
                      >
                        {member.role}
                      </span>
                    </div>
                    <h4
                      className={`font-display text-2xl sm:text-3xl font-bold leading-tight ${
                        isSelected ? 'text-white' : 'text-[#00193d]'
                      }`}
                    >
                      {member.name}
                    </h4>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ambassador VoliKalcer Section */}
        <div className="mt-16 pt-14 border-t border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00193d]">
                Ambassador VoliKalcer
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Sosok atlet nasional yang turut membawa energi, inspirasi, dan standar permainan bagi
              komunitas VoliKalcer.
            </p>
          </div>

          <div className="rounded-xl bg-[#00193d] text-white border border-[#00193d] p-5 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left: Compact Interactive 5-Photo Spotlight */}
              <div className="lg:col-span-5 space-y-2.5">
                <div className="relative aspect-[5/4] w-full rounded-lg overflow-hidden bg-[#0a2852] border border-white/15">
                  <img
                    src={activePhoto.imageUrl}
                    alt={`${AMBASSADOR_PROFILE.name} — ${activePhoto.caption}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-opacity duration-200 ${activePhoto.imagePosition}`}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00122b]/95 via-[#00122b]/50 to-transparent p-3.5 flex items-end justify-between gap-3"
                  >
                    <p className="text-xs font-medium text-slate-100 leading-snug">
                      {activePhoto.caption}
                    </p>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex(
                            (prev) => (prev - 1 + photos.length) % photos.length
                          )
                        }
                        aria-label="Foto ambassador sebelumnya"
                        className="w-8 h-8 rounded-md bg-[#00193d]/85 border border-white/20 text-white hover:text-[#ffc11e] hover:border-[#ffc11e]/60 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((prev) => (prev + 1) % photos.length)
                        }
                        aria-label="Foto ambassador berikutnya"
                        className="w-8 h-8 rounded-md bg-[#00193d]/85 border border-white/20 text-white hover:text-[#ffc11e] hover:border-[#ffc11e]/60 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 5-Thumbnail Selector Strip */}
                <div className="grid grid-cols-5 gap-2">
                  {photos.map((photo, idx) => {
                    const isActive = idx === activePhotoIndex;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        aria-label={`Lihat foto: ${photo.caption}`}
                        aria-pressed={isActive}
                        className={`relative aspect-[4/3] rounded-md overflow-hidden border transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#ffc11e] ring-2 ring-[#ffc11e]/35 opacity-100'
                            : 'border-white/15 opacity-60 hover:opacity-95'
                        }`}
                      >
                        <img
                          src={photo.imageUrl}
                          alt={photo.caption}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${photo.imagePosition}`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Identity, Summary & Compact Year-Tabbed Achievements */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none">
                    {AMBASSADOR_PROFILE.name}
                  </h4>
                  <p className="text-sm sm:text-base font-medium text-[#ffc11e] mt-1.5">
                    {AMBASSADOR_PROFILE.role}
                  </p>
                </div>

                {/* Summary & Year Tabs Row */}
                <div className="my-4 py-3 border-y border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    <span className="font-semibold text-white">
                      Prestasi 5 Tahun Terakhir (2022–2026)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[#ffc11e] tabular-nums">
                      {goldCount} Emas
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-slate-200 tabular-nums">
                      {silverCount} Perak
                    </span>
                  </div>

                  <div
                    className="flex flex-wrap items-center gap-1 bg-[#00122b]/70 border border-white/10 p-1 rounded-md self-start sm:self-auto"
                    role="tablist"
                    aria-label="Filter tahun prestasi Daffa Naufal Mauluddani"
                  >
                    {YEAR_FILTERS.map((year) => {
                      const isActive = selectedYear === year;
                      return (
                        <button
                          key={year}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedYear(year)}
                          className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer tabular-nums whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'bg-[#ffc11e] text-[#00193d]'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {year}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Achievements Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {filteredAchievements.map((item) => {
                    const isGold = item.medal === 'Emas';
                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-2.5 py-1 border-b border-white/10"
                      >
                        {isGold ? (
                          <Trophy
                            className="w-4 h-4 text-[#ffc11e] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        ) : (
                          <Medal
                            className="w-4 h-4 text-slate-300 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono tabular-nums leading-none mb-1">
                            <span className="text-slate-400">{item.year}</span>
                            <span className="text-white/30 mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span
                              className={`font-semibold ${
                                isGold ? 'text-[#ffc11e]' : 'text-slate-300'
                              }`}
                            >
                              {item.medal}
                            </span>
                          </p>
                          <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                            {item.title}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

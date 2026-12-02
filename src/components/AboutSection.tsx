import { ABOUT_PILLARS, LOGO_URL } from '../data/volikalcerData';

export function AboutSection() {
  return (
    <section id="tentang-kami" className="py-20 lg:py-24 bg-[#F8F9FB] text-[#00193d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Brand Crest Showcase & Community Quote */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#00193d] text-white rounded-xl p-8 sm:p-10">
            <div>
              <p className="text-xs font-medium text-[#ffc11e] mb-6">
                Identitas &amp; Semangat Komunitas
              </p>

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
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed font-medium">
                “Kami mulai dari satu lapangan dan dua belas orang yang kangen main voli selepas jam
                kerja. Sekarang, setiap smash dan tawa di lapangan selalu ditutup dengan kalimat
                yang sama: volilagi, volilagi.”
              </p>
              <footer className="text-xs sm:text-sm text-slate-300">
                Raka Prasetyo · Pendiri &amp; Koordinator Utama VoliKalcer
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
              Menghidupkan Kultur Bola Voli Modern yang Ramah, Energik, dan Terbuka.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
              Berdiri sejak 2023 dengan HomeBase di Depok &amp; Bogor, VoliKalcer mempertemukan
              pekerja kreatif, mahasiswa, hingga mantan atlet kampus dalam ekosistem olahraga yang
              konsisten. Kami percaya bermain voli tidak harus menunggu kompetisi resmi—cukup bawa
              sepatu lapangan dan semangat berteman.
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
      </div>
    </section>
  );
}

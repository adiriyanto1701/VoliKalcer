import {
  ABOUT_PILLARS,
  KALCER_BOARD_IMAGE_URL,
  KALCER_BOARD_MEMBERS,
  LOGO_URL,
} from '../data/volikalcerData';

export function AboutSection() {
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
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex items-center justify-center">
              <img
                src={KALCER_BOARD_IMAGE_URL}
                alt="Kepengurusan Inti — Abshir M.H., M. Adi R., dan Zhafira N.I."
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[460px] object-contain rounded-lg"
              />
            </div>

            {/* Founders Role Cards */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-4">
              {KALCER_BOARD_MEMBERS.map((member, index) => (
                <div
                  key={member.id}
                  className={`rounded-xl border p-5 sm:p-6 flex-1 flex flex-col justify-center ${
                    index === 0
                      ? 'bg-[#00193d] text-white border-[#00193d]'
                      : 'bg-white text-[#00193d] border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span
                      className={`text-xs font-semibold ${
                        index === 0 ? 'text-[#ffc11e]' : 'text-[#eab00e]'
                      }`}
                    >
                      {member.role}
                    </span>
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        index === 0 ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      {member.jerseyNumber}
                    </span>
                  </div>
                  <h4
                    className={`font-display text-2xl sm:text-3xl font-bold leading-tight ${
                      index === 0 ? 'text-white' : 'text-[#00193d]'
                    }`}
                  >
                    {member.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

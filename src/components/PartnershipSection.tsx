import { FormEvent, useState } from 'react';
import { CheckCircle2, ExternalLink, FileText, X } from 'lucide-react';
import {
  BRAND_PARTNERS,
  MEDIA_PARTNERS,
  PARTNERSHIP_TRACKS,
  PARTNERSHIP_WA_NUMBER,
} from '../data/volikalcerData';
import { BrandLogoMark } from './BrandLogoMark';

const PARTNERSHIP_TYPES = [
  'Sponsor Turnamen Internal & Turnamen Eksternal',
  'Kolaborasi Promosi Ambassador VoliKalcer',
  'Brand Activation & Booth Lapangan',
  'Kolaborasi Apparel & Jersey',
  'Kemitraan Venue / GOR',
  'Liputan Media & Publikasi',
  'Sparring Korporasi / Komunitas',
];

export function PartnershipSection() {
  const [contactName, setContactName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [partnerType, setPartnerType] = useState(PARTNERSHIP_TYPES[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [waRedirectUrl, setWaRedirectUrl] = useState<string | null>(null);
  const [showDeckModal, setShowDeckModal] = useState(false);
  const [selectedBrandId, setSelectedBrandId] = useState<string>(BRAND_PARTNERS[0].id);
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(null);

  const selectedBrand =
    BRAND_PARTNERS.find((b) => b.id === selectedBrandId) ?? BRAND_PARTNERS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !contactName.trim() ||
      !organization.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !message.trim()
    ) {
      setErrorMsg('Mohon lengkapi seluruh kolom isian sebelum melanjutkan.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Alamat email belum valid. Periksa kembali format email Anda.');
      return;
    }
    const cleanedPhone = phone.replace(/\s|-/g, '');
    if (!/^[+0-9()]{3,20}$/.test(cleanedPhone)) {
      setErrorMsg('Nomor WhatsApp hanya boleh berisi angka.');
      return;
    }

    setErrorMsg('');

    const formattedText = [
      'Halo Tim VoliKalcer, kami ingin mengajukan kerja sama dengan detail berikut:',
      '',
      `Nama Lengkap: ${contactName.trim()}`,
      `Brand / Instansi / Komunitas: ${organization.trim()}`,
      `Email Resmi: ${email.trim()}`,
      `Nomor WhatsApp: ${phone.trim()}`,
      `Bentuk Kerja Sama: ${partnerType}`,
      `Ringkasan Rencana Kolaborasi: ${message.trim()}`,
    ].join('\n');

    const waUrl = `https://wa.me/${PARTNERSHIP_WA_NUMBER}?text=${encodeURIComponent(formattedText)}`;
    setWaRedirectUrl(waUrl);

    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <section id="kerja-sama" className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand & Partner Kolaborator Showcase */}
        <div className="mb-16 pb-14 border-b border-slate-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#00193d]/70 mb-1.5">
                Rekam Jejak Kolaborasi
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00193d] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Brand yang Pernah Berkolaborasi Bersama VoliKalcer
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              Klik salah satu logo brand di bawah untuk melihat detail bentuk kolaborasi yang
              telah berjalan di lapangan.
            </p>
          </div>

          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            role="tablist"
            aria-label="Daftar brand kolaborator VoliKalcer"
          >
            {BRAND_PARTNERS.map((brand) => {
              const isSelected = brand.id === selectedBrandId;
              return (
                <button
                  key={brand.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedBrandId(brand.id)}
                  className={`p-4 sm:p-5 rounded-xl border text-left transition-colors duration-150 flex flex-col justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#00193d] border-[#00193d] text-white'
                      : 'bg-[#F8F9FB] border-slate-200 text-[#00193d] hover:border-[#00193d]/40'
                  }`}
                >
                  <div className="flex items-center justify-start min-h-[44px]">
                    <BrandLogoMark brandId={brand.id} isActive={isSelected} />
                  </div>
                  <div className="space-y-0.5">
                    <p
                      className={`text-xs font-semibold ${
                        isSelected ? 'text-[#ffc11e]' : 'text-[#00193d]'
                      }`}
                    >
                      {brand.role}
                    </p>
                    <p
                      className={`text-xs tabular-nums ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {brand.year}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Collaboration Highlight Strip */}
          <div className="mt-4 bg-[#F8F9FB] border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-bold text-[#00193d]">{selectedBrand.name}</span>
                {selectedBrand.program && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{selectedBrand.program}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedBrand.year}</span>
              </div>
              <p className="text-sm sm:text-base text-[#00193d] leading-relaxed">
                {selectedBrand.highlight}
              </p>
            </div>
            <a
              href="#form-kerja-sama"
              onClick={() => setPartnerType(PARTNERSHIP_TYPES[1])}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
            >
              Kolaborasi Serupa
            </a>
          </div>

          {/* Media Partners Showcase (TRANS7 & SCTV) */}
          <div className="mt-10 pt-10 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#00193d]">
                Media yang Pernah Berkolaborasi
              </h3>
              <span className="text-xs sm:text-sm text-slate-500">
                Liputan TV Nasional &amp; Publikasi Komunitas
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MEDIA_PARTNERS.map((media) => {
                const isSelected = selectedMediaId === media.id;
                return (
                  <button
                    key={media.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedMediaId(media.id)}
                    className={`rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#00193d] border-[#00193d] text-white'
                        : 'bg-white border-slate-200 text-[#00193d] hover:border-[#00193d]/40'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <BrandLogoMark brandId={media.id} isActive={isSelected} />
                      </div>
                      <div className="space-y-1">
                        <p
                          className={`text-xs font-semibold ${
                            isSelected ? 'text-[#ffc11e]' : 'text-[#c99200]'
                          }`}
                        >
                          {media.role} · {media.program} · {media.year}
                        </p>
                        <p
                          className={`text-sm leading-relaxed ${
                            isSelected ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          {media.highlight}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Partnership Tracks & Audience Reach */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#00193d]/70 mb-2">Kerja Sama</p>
              <h2
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00193d] leading-[1.06] mb-4"
                style={{ textWrap: 'balance' }}
              >
                Berkolaborasi di Lapangan Bersama Audiens Aktif &amp; Loyal.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                VoliKalcer membuka peluang kerja sama bagi brand olahraga, minuman hidrasi,
                pengelola venue, hingga perusahaan yang ingin membangun aktivasi berbasis komunitas
                yang autentik.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {PARTNERSHIP_TRACKS.map((track) => (
                <div key={track.index} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#00193d]">
                      <span className="font-mono text-sm text-[#eab00e] mr-2 tabular-nums">
                        {track.index}
                      </span>
                      {track.title}
                    </h3>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {track.metric}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{track.description}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowDeckModal(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#00193d] bg-[#F8F9FB] hover:bg-slate-100 border border-slate-300 rounded-md transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#00193d]" />
                <span>Lihat Ringkasan Paket Kerja Sama</span>
              </button>
            </div>
          </div>

          {/* Right Column: Validated Partnership Inquiry Form */}
          <div id="form-kerja-sama" className="lg:col-span-6">
            <div className="bg-[#F8F9FB] border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#00193d] mb-1.5">
                Ajukan Proposal Kerja Sama
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Tim kemitraan kami merespons setiap pengajuan dalam 1x24 jam hari kerja.
              </p>

              {waRedirectUrl ? (
                <div className="bg-white border border-emerald-200 rounded-lg p-5 sm:p-6 space-y-5">
                  <div className="flex items-start gap-3 text-emerald-700">
                    <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-base text-[#00193d]">
                        Ringkasan Pengajuan Kerja Sama
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        Data Anda sudah dirangkum dan diarahkan ke WhatsApp Tim VoliKalcer. Jika
                        tab WhatsApp belum terbuka otomatis, klik tombol di bawah.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-[#F8F9FB] border border-slate-200 rounded-lg p-4 space-y-2.5 text-xs sm:text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-semibold text-slate-500">Nama Lengkap</dt>
                      <dd className="sm:col-span-2 font-medium text-[#00193d]">{contactName}</dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-semibold text-slate-500">Brand / Instansi</dt>
                      <dd className="sm:col-span-2 font-medium text-[#00193d]">{organization}</dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-semibold text-slate-500">Email Resmi</dt>
                      <dd className="sm:col-span-2 font-medium text-[#00193d]">{email}</dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-semibold text-slate-500">Nomor WhatsApp</dt>
                      <dd className="sm:col-span-2 font-medium text-[#00193d]">{phone}</dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1">
                      <dt className="font-semibold text-slate-500">Bentuk Kerja Sama</dt>
                      <dd className="sm:col-span-2 font-medium text-[#00193d]">{partnerType}</dd>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 pt-1 border-t border-slate-200">
                      <dt className="font-semibold text-slate-500">Rencana Kolaborasi</dt>
                      <dd className="sm:col-span-2 text-[#00193d] whitespace-pre-line">
                        {message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={waRedirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors"
                    >
                      <span>Kirim ke WhatsApp Sekarang</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setWaRedirectUrl(null)}
                      className="py-2.5 px-4 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer"
                    >
                      Ubah Data
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partner-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="partner-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Nama PIC"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-org"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Brand / Instansi / Komunitas
                      </label>
                      <input
                        id="partner-org"
                        type="text"
                        required
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Nama perusahaan atau komunitas"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="partner-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Resmi
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@brand.co.id"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="partner-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0812xxxxxxxx"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-type"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Bentuk Kerja Sama
                    </label>
                    <select
                      id="partner-type"
                      value={partnerType}
                      onChange={(e) => setPartnerType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                    >
                      {PARTNERSHIP_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-msg"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Ringkasan Rencana Kolaborasi
                    </label>
                    <textarea
                      id="partner-msg"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ceritakan target waktu, konsep aktivasi, atau kebutuhan acara Anda..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#00193d]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors cursor-pointer"
                  >
                    Kirim Pengajuan Kerja Sama
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Ringkasan Paket Kerja Sama */}
      {showDeckModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#00122b]/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="deck-modal-title"
          onClick={() => setShowDeckModal(false)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white text-[#00193d] rounded-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#00193d] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#ffc11e]">Profil &amp; Rate Card</p>
                <h3 id="deck-modal-title" className="font-display text-2xl font-bold">
                  Ringkasan Paket Kerja Sama VoliKalcer
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowDeckModal(false)}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-300 hover:text-white rounded-md cursor-pointer"
                aria-label="Tutup ringkasan"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="p-4 bg-[#F8F9FB] border border-slate-200 rounded-lg">
                <p className="font-bold text-[#00193d]">Paket Main Partner (Turnamen Series)</p>
                <p className="text-slate-600 mt-1">
                  Penempatan logo di jersey tim &amp; panitia, backdrop arena, banner pinggir
                  lapangan, ad-libs MC selama acara, serta penyebutan resmi di seluruh dokumentasi
                  foto dan video media sosial.
                </p>
              </div>
              <div className="p-4 bg-[#F8F9FB] border border-slate-200 rounded-lg">
                <p className="font-bold text-[#00193d]">Paket Weekly Court Activation</p>
                <p className="text-slate-600 mt-1">
                  Product sampling saat sesi Fun mingguan, banner lapangan, serta Instagram Story tag
                  peserta.
                </p>
              </div>
              <div className="p-4 bg-[#F8F9FB] border border-slate-200 rounded-lg">
                <p className="font-bold text-[#00193d]">Paket Corporate &amp; Campus Sparring</p>
                <p className="text-slate-600 mt-1">
                  Penyelenggaraan friendly match lengkap dengan wasit, dokumentasi foto, dan
                  koordinator lapangan VoliKalcer.
                </p>
              </div>
              <div className="p-4 bg-[#00193d] text-white border border-[#00193d] rounded-lg">
                <p className="font-bold text-[#ffc11e]">
                  Paket Promosi Ambassador VoliKalcer (Daffa Naufal Mauluddani)
                </p>
                <p className="text-slate-200 mt-1">
                  Program kolaborasi promosi produk atau brand bersama Ambassador VoliKalcer dengan
                  benefit penyebutan resmi di seluruh dokumentasi foto dan video media sosial melalui
                  kolaborasi akun resmi Ambassador dan VoliKalcer (Collaboration).
                </p>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowDeckModal(false)}
                  className="px-5 py-2.5 text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md cursor-pointer"
                >
                  Tutup Ringkasan
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

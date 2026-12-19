import {
  ASICS_LOGO_URL,
  AYAM_GEPREK_MUKBANG_LOGO_URL,
  BEBEK_SLAMET_LOGO_URL,
  BUKAN_OLAHRAGA_BIASA_LOGO_URL,
  CLEO_LOGO_URL,
  FIXCH_LOGO_URL,
  KLIK_GALERI_LOGO_URL,
  MBOK_DARMI_LOGO_URL,
  SCTV_LOGO_URL,
  TRANS7_LOGO_URL,
} from '../data/volikalcerData';

interface BrandLogoMarkProps {
  brandId: string;
  isActive?: boolean;
}

export function BrandLogoMark({ brandId, isActive = false }: BrandLogoMarkProps) {
  switch (brandId) {
    case 'asics':
      return (
        <img
          src={ASICS_LOGO_URL}
          alt="Logo ASICS"
          referrerPolicy="no-referrer"
          className={`h-9 sm:h-10 w-auto max-w-[160px] object-contain object-left transition-[filter] duration-150 ${
            isActive ? 'brightness-0 invert' : ''
          }`}
        />
      );

    case 'fixch':
      return (
        <div
          className={`inline-flex items-center justify-center rounded-lg transition-colors duration-150 ${
            !isActive ? 'bg-[#00193d] px-2.5 py-1.5' : ''
          }`}
        >
          <img
            src={FIXCH_LOGO_URL}
            alt="Logo FIXCH"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto max-w-[150px] object-contain object-left"
          />
        </div>
      );

    case 'susu-mbok-darmi':
      return (
        <div
          className={`inline-flex items-center justify-center rounded-lg transition-colors duration-150 ${
            isActive ? 'bg-white p-1.5' : ''
          }`}
        >
          <img
            src={MBOK_DARMI_LOGO_URL}
            alt="Logo Susu Mbok Darmi"
            referrerPolicy="no-referrer"
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
          />
        </div>
      );

    case 'bukan-olahraga-biasa':
      return (
        <div
          className={`inline-flex items-center justify-center rounded-lg transition-colors duration-150 ${
            !isActive ? 'bg-[#00193d] px-2.5 py-1.5' : ''
          }`}
        >
          <img
            src={BUKAN_OLAHRAGA_BIASA_LOGO_URL}
            alt="Logo Bukan Olahraga Biasa"
            referrerPolicy="no-referrer"
            className="h-9 sm:h-10 w-auto max-w-[140px] object-contain object-left"
          />
        </div>
      );

    case 'bebek-hj-slamet':
      return (
        <div
          className={`inline-flex items-center justify-center rounded-lg transition-colors duration-150 ${
            isActive ? 'bg-white px-2.5 py-1.5' : ''
          }`}
        >
          <img
            src={BEBEK_SLAMET_LOGO_URL}
            alt="Logo Bebek Goreng H. Slamet"
            referrerPolicy="no-referrer"
            className="h-11 sm:h-12 w-auto max-w-[165px] object-contain object-left"
          />
        </div>
      );

    case 'trans7':
      return (
        <img
          src={TRANS7_LOGO_URL}
          alt="Logo TRANS7"
          referrerPolicy="no-referrer"
          className={`h-10 sm:h-11 w-auto max-w-[175px] rounded-md object-contain object-left border ${
            isActive ? 'border-white/15' : 'border-slate-200'
          }`}
        />
      );

    case 'sctv':
      return (
        <div
          className={`inline-flex items-center justify-center rounded-md transition-colors duration-150 ${
            isActive ? 'bg-white px-3 py-1.5' : ''
          }`}
        >
          <img
            src={SCTV_LOGO_URL}
            alt="Logo SCTV"
            referrerPolicy="no-referrer"
            className="h-8 sm:h-9 w-auto max-w-[160px] object-contain object-left"
          />
        </div>
      );

    case 'ayam-geprek-mukbang':
      return (
        <img
          src={AYAM_GEPREK_MUKBANG_LOGO_URL}
          alt="Logo Ayam Geprek Mukbang"
          referrerPolicy="no-referrer"
          className="h-11 sm:h-12 w-auto max-w-[140px] rounded-md object-contain object-left"
        />
      );

    case 'klik-galeri':
      return (
        <img
          src={KLIK_GALERI_LOGO_URL}
          alt="Logo Klik Galeri"
          referrerPolicy="no-referrer"
          className={`h-8 sm:h-9 w-auto max-w-[145px] object-contain object-left transition-[filter] duration-150 ${
            isActive ? 'brightness-0 invert' : ''
          }`}
        />
      );

    case 'cleo':
    default:
      return (
        <img
          src={CLEO_LOGO_URL}
          alt="Logo Cleo"
          referrerPolicy="no-referrer"
          className="h-12 sm:h-14 w-auto max-w-[140px] object-contain object-left"
        />
      );
  }
}

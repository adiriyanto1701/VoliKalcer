import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, Users } from 'lucide-react';
import {
  COMMUNITY_METRICS,
  HERO_FALLBACK_IMAGE_URL,
  HERO_VIDEO_URL,
  HOMEBASE_LABEL,
  LOGO_URL,
  RECLUB_URL,
  WHATSAPP_GROUP_URL,
} from '../data/volikalcerData';

interface NetworkConnection {
  saveData?: boolean;
  effectiveType?: 'slow-2g' | '2g' | '3g' | '4g';
}

export function HeroSection() {
  const [fallbackImgError, setFallbackImgError] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const nav = navigator as Navigator & { connection?: NetworkConnection };
    const connection = nav.connection;
    const isSlowNetwork = Boolean(
      connection?.saveData ||
        connection?.effectiveType === 'slow-2g' ||
        connection?.effectiveType === '2g'
    );

    if (prefersReducedMotion || isSlowNetwork) {
      setShouldLoadVideo(false);
      return;
    }

    // Jika koneksi lambat dan video belum siap diputar dalam 8 detik, pertahankan foto backup
    const timeoutId = window.setTimeout(() => {
      setIsVideoPlaying((playing) => {
        if (!playing) {
          setShouldLoadVideo(false);
        }
        return playing;
      });
    }, 8000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const applyCinematicSlowMo = () => {
    if (videoRef.current) {
      videoRef.current.defaultPlaybackRate = 0.75;
      videoRef.current.playbackRate = 0.75;
    }
  };

  return (
    <section className="relative bg-[#00193d] text-white overflow-hidden">
      {/* Background Video Slowmotion + Foto Backup Saat Jaringan Lambat */}
      <div className="absolute inset-0">
        {!fallbackImgError ? (
          <img
            src={HERO_FALLBACK_IMAGE_URL}
            alt="Kebersamaan komunitas VoliKalcer di lapangan indoor"
            referrerPolicy="no-referrer"
            onError={() => setFallbackImgError(true)}
            className="w-full h-full object-cover object-center opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#00193d] via-[#0a2852] to-[#00122b]" />
        )}

        {shouldLoadVideo && (
          <video
            ref={videoRef}
            src={HERO_VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_FALLBACK_IMAGE_URL}
            onLoadedMetadata={applyCinematicSlowMo}
            onPlay={applyCinematicSlowMo}
            onPlaying={() => {
              applyCinematicSlowMo();
              setIsVideoPlaying(true);
            }}
            onCanPlay={() => {
              applyCinematicSlowMo();
              if (videoRef.current && videoRef.current.paused) {
                videoRef.current.play().catch(() => {
                  setShouldLoadVideo(false);
                });
              }
            }}
            onError={() => {
              setIsVideoPlaying(false);
              setShouldLoadVideo(false);
            }}
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
              isVideoPlaying ? 'opacity-55' : 'opacity-0'
            }`}
          />
        )}

        {/* Cinematic Navy Scrim agar teks tetap tajam dan mudah dibaca */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#00193d]/95 via-[#00193d]/82 to-[#00193d]/48"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#00122b] via-transparent to-[#00193d]/45"
          aria-hidden="true"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#ffc11e] tracking-wide mb-4">
              Komunitas Bola Voli #1 di daerah {HOMEBASE_LABEL} #VolilagiVolilagi
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.02] mb-6"
              style={{
                fontSize: 'clamp(2.65rem, 4.8vw, 4.35rem)',
                textWrap: 'balance',
              }}
            >
              Ruang Positif untuk Pencinta Bola Voli
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-8">
              VoliKalcer adalah komunitas bola voli yang hangat, solid, dan menginspirasi. Kami
              menghadirkan ruang yang positif bagi para pencinta bola voli untuk berlatih dan
              bertumbuh bersama, menumbuhkan semangat kebersamaan, serta menjadikan bola voli
              sebagai perjalanan untuk berkembang dan berprestasi.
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
                    Komunitas Bola Voli di daerah {HOMEBASE_LABEL}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                    VoliKalcer · #VolilagiVolilagi
                  </h2>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-200">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#ffc11e] shrink-0" />
                  <span>Homebase utama: Kota Depok</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-4 h-4 text-[#ffc11e] shrink-0" />
                  <span>Terbuka untuk Semua jenis kelamin dan semua level.</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <p className="text-sm font-semibold text-[#ffc11e]">
                  Grup Komunitas VoliKalcer
                </p>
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

        {/* Container-Aligned Kinetic Athletic Ticker Band */}
        <div
          className="marquee-wrapper mt-10 relative w-full overflow-hidden rounded-lg border border-[#ffc11e]/25 bg-gradient-to-r from-[#00122b]/90 via-[#071f42]/85 to-[#00122b]/90 backdrop-blur-md py-3.5"
          aria-label="Program kegiatan VoliKalcer: Fun Game, Intermediete Up, Coaching Clinic, Turnamen Internal, Turnamen Eksternal, Pertandingan Persahabatan, Pekerjaan Freelance"
        >
          <div className="w-full overflow-hidden marquee-fade-mask">
            <div className="animate-marquee items-center">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex items-center shrink-0"
                >
                  {[
                    { label: 'Fun Game', accent: false },
                    { label: 'Intermediete Up', accent: true },
                    { label: 'Coaching Clinic', accent: false },
                    { label: 'Turnamen Internal', accent: true },
                    { label: 'Turnamen Eksternal', accent: false },
                    { label: 'Pertandingan Persahabatan', accent: true },
                    { label: 'Pekerjaan Freelance', accent: false },
                  ].map((item) => (
                    <div
                      key={`${dupIndex}-${item.label}`}
                      className="inline-flex items-center shrink-0"
                    >
                      <a
                        href="#aktivitas"
                        tabIndex={dupIndex === 1 ? -1 : undefined}
                        className="group inline-flex items-center px-5 sm:px-7 whitespace-nowrap shrink-0 transition-opacity duration-150"
                      >
                        <span
                          className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-150 ${
                            item.accent
                              ? 'text-[#ffc11e] group-hover:text-white'
                              : 'text-white group-hover:text-[#ffc11e]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </a>
                      <span
                        className="inline-block w-2 h-2 rounded-full bg-[#ffc11e] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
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

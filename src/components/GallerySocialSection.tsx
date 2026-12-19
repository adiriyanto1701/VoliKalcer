import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
} from '../data/volikalcerData';

const GALLERY_FILTERS: GalleryCategory[] = [
  'Fun Game',
  'Intermediete up',
  'Coaching',
  'Turnamen',
  'Pertandingan Persahabatan',
  'Hangout',
];

export function GallerySocialSection() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('Fun Game');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const filteredPhotos: GalleryPhoto[] = GALLERY_PHOTOS.filter(
    (p) => p.category === galleryFilter
  );
  const isScrollable = filteredPhotos.length > 6;

  const updateScrollButtons = () => {
    const el = scrollContainerRef.current;
    if (!el) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollLeft = 0;
    }
    const rafId = window.requestAnimationFrame(updateScrollButtons);
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [galleryFilter, filteredPhotos.length]);

  const handleScrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.68, 300);
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="galeri" className="bg-[#F8F9FB] border-t border-slate-200">
      {/* Galeri Momen Lapangan */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#00193d]/70 mb-2">Galeri</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00193d] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Momen Terbaik di Atas dan Pinggir Lapangan.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto"
            role="tablist"
            aria-label="Filter album galeri"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isActive = galleryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setGalleryFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#00193d] text-[#ffc11e]'
                      : 'text-slate-600 hover:text-[#00193d] hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Responsive Gallery Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <ImageIcon className="w-8 h-8 text-[#00193d]/35 mx-auto mb-3" />
            <p className="font-display text-xl font-bold text-[#00193d]">
              {galleryFilter}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Dokumentasi foto untuk kategori ini akan segera ditambahkan.
            </p>
          </div>
        ) : (
        <>
          {isScrollable && (
            <div className="flex items-center justify-between gap-4 mb-4">
              <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                Menampilkan 6 dari {filteredPhotos.length} foto · Geser ke samping untuk melihat
                lainnya
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleScrollBy('left')}
                  disabled={!canScrollLeft}
                  aria-label="Geser galeri ke kiri"
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-[#00193d] flex items-center justify-center transition-colors duration-150 hover:border-[#00193d] hover:bg-[#00193d] hover:text-[#ffc11e] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScrollBy('right')}
                  disabled={!canScrollRight}
                  aria-label="Geser galeri ke kanan"
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white text-[#00193d] flex items-center justify-center transition-colors duration-150 hover:border-[#00193d] hover:bg-[#00193d] hover:text-[#ffc11e] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          <div
            ref={isScrollable ? scrollContainerRef : undefined}
            onScroll={isScrollable ? updateScrollButtons : undefined}
            role={isScrollable ? 'region' : undefined}
            aria-label={
              isScrollable
                ? `Galeri ${galleryFilter} yang dapat digeser ke samping`
                : undefined
            }
            className={
              isScrollable
                ? 'review-scrollbar grid grid-rows-2 grid-flow-col gap-4 lg:gap-6 auto-cols-[85vw] sm:auto-cols-[calc(50%-8px)] md:auto-cols-[calc(33.333%-10.667px)] lg:auto-cols-[calc(33.333%-16px)] overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5'
                : `grid gap-4 lg:gap-6 ${
                    filteredPhotos.length === 1
                      ? 'grid-cols-1 max-w-3xl'
                      : filteredPhotos.length === 3 || filteredPhotos.length === 6
                        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
                        : filteredPhotos.length === 5
                          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-6'
                          : 'grid-cols-1 md:grid-cols-2'
                  }`
            }
          >
            {filteredPhotos.map((photo, index) => {
              const hasFailed = failedImages[photo.id];
              const spanClass = isScrollable
                ? 'snap-start'
                : filteredPhotos.length === 3 && index === 2
                  ? 'sm:col-span-2 md:col-span-1'
                  : filteredPhotos.length === 5
                    ? index < 2
                      ? 'lg:col-span-3'
                      : index === 4
                        ? 'md:col-span-2 lg:col-span-2'
                        : 'lg:col-span-2'
                    : '';

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-[#00193d] text-left cursor-pointer w-full aspect-[16/10] ${spanClass}`}
                >
                  {!hasFailed ? (
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                        photo.imagePosition ?? 'object-center'
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#00193d] to-[#0a2852] flex flex-col items-center justify-center p-6 text-center text-white">
                      <ImageIcon className="w-8 h-8 text-[#ffc11e] mb-2" />
                      <span className="font-semibold text-sm">{photo.title}</span>
                    </div>
                  )}

                  {/* Contrast Scrim */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#00122b]/90 via-[#00122b]/30 to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                    <p className="text-[11px] lg:text-xs font-medium text-[#ffc11e] mb-0.5 lg:mb-1">
                      {photo.displayLabel ?? `${photo.category} · ${photo.date} · ${photo.location}`}
                    </p>
                    <h3
                      className={`font-display font-bold text-white leading-snug ${
                        photo.title.length > 60
                          ? 'text-xs md:text-sm lg:text-base'
                          : 'text-base md:text-lg lg:text-xl'
                      }`}
                    >
                      {photo.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </>
        )}
      </div>

      {/* Lightbox Modal for Gallery */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#00122b]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#00193d] border border-white/15 rounded-xl overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div className="text-xs sm:text-sm text-slate-300">
                <span className="text-[#ffc11e] font-semibold">
                  {activePhoto.displayLabel ?? activePhoto.category}
                </span>
                {!activePhoto.displayLabel && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{activePhoto.date}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{activePhoto.location}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-300 hover:text-white rounded-md cursor-pointer"
                aria-label="Tutup galeri"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[65vh]">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[65vh] object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 p-2.5 rounded-full bg-[#00193d]/80 text-white hover:text-[#ffc11e] border border-white/20 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 p-2.5 rounded-full bg-[#00193d]/80 text-white hover:text-[#ffc11e] border border-white/20 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1.5">
                {activePhoto.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

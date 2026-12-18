import { useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { MEMBER_REVIEWS } from '../data/volikalcerData';

export function ReviewSection() {
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const averageRating = (
    MEMBER_REVIEWS.reduce((sum, item) => sum + item.rating, 0) / MEMBER_REVIEWS.length
  ).toFixed(1);

  return (
    <section id="ulasan" className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Overall Star Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#00193d]/70 mb-2">Ulasan Anggota</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00193d] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Cerita &amp; Penilaian Anggota Setelah Turun ke Lapangan.
            </h2>
          </div>

          <div className="flex items-center gap-4 self-start lg:self-auto">
            <div className="text-left lg:text-right">
              <div className="flex items-center lg:justify-end gap-1 mb-1" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-[#ffc11e] text-[#ffc11e]" />
                ))}
              </div>
              <p className="font-display text-3xl font-extrabold text-[#00193d] tabular-nums leading-none">
                {averageRating} / 5.0
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Berdasarkan {MEMBER_REVIEWS.length} ulasan anggota
              </p>
            </div>
          </div>
        </div>

        {/* 5-Card Symmetric Member Review Grid (2+3 on desktop, 2+2+full on tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {MEMBER_REVIEWS.map((review, index) => {
            const isSpotlightNavy = index === 0;
            const hasPhotoFailed = failedPhotos[review.id];
            const initials = review.name
              .split(' ')
              .slice(0, 2)
              .map((part) => part[0])
              .join('');
            const colSpanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === 4
                  ? 'md:col-span-2 lg:col-span-2'
                  : 'lg:col-span-2';

            return (
              <article
                key={review.id}
                className={`${colSpanClass} rounded-xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-150 ${
                  isSpotlightNavy
                    ? 'bg-[#00193d] border-[#00193d] text-white'
                    : 'bg-[#F8F9FB] border-slate-200 text-[#00193d] hover:border-[#00193d]/35'
                }`}
              >
                {/* Top Graphic: Member Portrait + Stars + Quote Mark */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border ${
                        isSpotlightNavy ? 'border-white/20 bg-[#0a2852]' : 'border-slate-200 bg-slate-100'
                      }`}
                    >
                      {!hasPhotoFailed ? (
                        <img
                          src={review.photoUrl}
                          alt={`Foto ${review.name}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedPhotos((prev) => ({ ...prev, [review.id]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-[#ffc11e] bg-[#00193d]">
                          {initials}
                        </div>
                      )}
                    </div>

                    <div>
                      <h3
                        className={`font-display text-xl sm:text-2xl font-bold leading-tight ${
                          isSpotlightNavy ? 'text-white' : 'text-[#00193d]'
                        }`}
                      >
                        {review.name}
                      </h3>
                      <p
                        className={`text-xs font-medium mt-0.5 ${
                          isSpotlightNavy ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {review.role}
                      </p>

                      {/* Star Rating Graphic */}
                      <div
                        className="flex items-center gap-1 mt-2"
                        aria-label={`Rating ${review.rating} dari 5 bintang`}
                      >
                        {[1, 2, 3, 4, 5].map((starIndex) => {
                          const isFilled = starIndex <= review.rating;
                          return (
                            <Star
                              key={starIndex}
                              className={`w-4 h-4 ${
                                isFilled
                                  ? 'fill-[#ffc11e] text-[#ffc11e]'
                                  : isSpotlightNavy
                                    ? 'text-white/25'
                                    : 'text-slate-300'
                              }`}
                            />
                          );
                        })}
                        <span
                          className={`ml-1.5 text-xs font-bold tabular-nums ${
                            isSpotlightNavy ? 'text-[#ffc11e]' : 'text-[#00193d]'
                          }`}
                        >
                          {review.rating}.0
                        </span>
                      </div>
                    </div>
                  </div>

                  <Quote
                    className={`w-7 h-7 shrink-0 ${
                      isSpotlightNavy ? 'text-[#ffc11e]/40' : 'text-[#00193d]/15'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Quote Review Body */}
                <blockquote
                  className={`text-sm sm:text-base leading-relaxed pt-4 border-t whitespace-pre-line ${
                    isSpotlightNavy
                      ? 'border-white/15 text-slate-200'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

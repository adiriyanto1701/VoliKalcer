import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Share2,
  X,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
  INITIAL_POLL_OPTIONS,
  INSTAGRAM_URL,
  PollOption,
  RECLUB_URL,
  SOCIAL_POSTS,
  SocialPlatform,
  SocialPost,
  TIKTOK_URL,
  WHATSAPP_GROUP_URL,
  YOUTUBE_URL,
} from '../data/volikalcerData';

const GALLERY_FILTERS: GalleryCategory[] = [
  'Semua',
  'Fun Game',
  'Coaching',
  'Turnamen',
  'Hangout',
];

const PLATFORM_FILTERS: ('Semua' | SocialPlatform)[] = [
  'Semua',
  'Instagram',
  'TikTok',
  'YouTube',
];

export function GallerySocialSection() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('Semua');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Social feed interactive state
  const [platformFilter, setPlatformFilter] = useState<'Semua' | SocialPlatform>('Semua');
  const [posts, setPosts] = useState<SocialPost[]>(SOCIAL_POSTS);
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('volikalcer_liked_posts');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Live Weekend Poll state
  const [pollOptions, setPollOptions] = useState<PollOption[]>(() => {
    try {
      const saved = localStorage.getItem('volikalcer_poll_options');
      return saved ? JSON.parse(saved) : INITIAL_POLL_OPTIONS;
    } catch {
      return INITIAL_POLL_OPTIONS;
    }
  });
  const [votedPollId, setVotedPollId] = useState<string | null>(() => {
    try {
      return localStorage.getItem('volikalcer_voted_poll');
    } catch {
      return null;
    }
  });

  const filteredPhotos: GalleryPhoto[] =
    galleryFilter === 'Semua'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === galleryFilter);

  const filteredPosts =
    platformFilter === 'Semua'
      ? posts
      : posts.filter((p) => p.platform === platformFilter);

  const totalPollVotes = pollOptions.reduce((sum, opt) => sum + opt.votes, 0);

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

  const handleToggleLike = (postId: string) => {
    setLikedPostIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      try {
        localStorage.setItem('volikalcer_liked_posts', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleAddComment = (e: FormEvent, postId: string) => {
    e.preventDefault();
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;

    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                { author: 'Kamu (Member)', text, time: 'Baru saja' },
              ],
            }
          : post
      )
    );
    setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
  };

  const handleShare = (post: SocialPost) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(post.externalUrl).catch(() => {});
    }
    setCopiedId(post.id);
    setTimeout(() => setCopiedId((cur) => (cur === post.id ? null : cur)), 2000);
  };

  const handleVotePoll = (optionId: string) => {
    if (votedPollId === optionId) return;
    setPollOptions((prev) => {
      const next = prev.map((opt) => {
        if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
        if (opt.id === votedPollId) return { ...opt, votes: Math.max(0, opt.votes - 1) };
        return opt;
      });
      try {
        localStorage.setItem('volikalcer_poll_options', JSON.stringify(next));
        localStorage.setItem('volikalcer_voted_poll', optionId);
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setVotedPollId(optionId);
  };

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <section id="galeri" className="bg-[#F8F9FB] border-t border-slate-200">
      {/* Part 1: Galeri Momen Lapangan */}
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

        {/* Asymmetric 3-Column Bento Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => {
            const isWide = galleryFilter === 'Semua' && index === 0;
            const hasFailed = failedImages[photo.id];

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-[#00193d] text-left cursor-pointer ${
                  isWide ? 'md:col-span-2 aspect-[16/9] md:aspect-[2/1]' : 'aspect-[4/3]'
                }`}
              >
                {!hasFailed ? (
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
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

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#ffc11e] mb-1">
                    {photo.category} · {photo.date} · {photo.location}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {photo.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Part 2: Integrasi Media Sosial Interaktif */}
      <div className="bg-[#00193d] text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#ffc11e] mb-2">
                Integrasi Media Sosial
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Terhubung Langsung dengan Aktivitas VoliKalcer.
              </h2>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0a2852] border border-white/10 rounded-lg self-start lg:self-auto"
              role="tablist"
              aria-label="Filter kanal media sosial"
            >
              {PLATFORM_FILTERS.map((platform) => {
                const isActive = platformFilter === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setPlatformFilter(platform)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#ffc11e] text-[#00193d]'
                        : 'text-slate-200 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Cols: Interactive Social Feed Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredPosts.map((post) => {
                const isLiked = !!likedPostIds[post.id];
                const displayLikes = post.likes + (isLiked ? 1 : 0);
                const isCopied = copiedId === post.id;

                return (
                  <article
                    key={post.id}
                    className={`bg-[#0a2852] border border-white/15 rounded-xl overflow-hidden flex flex-col justify-between ${
                      filteredPosts.length === 3 && post.id === filteredPosts[0].id
                        ? 'md:col-span-2'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#00122b]">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#00122b]/75 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-medium text-slate-100">
                          <span>
                            {post.platform} · {post.handle}
                          </span>
                          <span className="text-[#ffc11e]">{post.formatLabel}</span>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6">
                        <p className="text-xs text-slate-300 mb-1.5">{post.publishedAt}</p>
                        <h3 className="font-display text-2xl font-bold text-white leading-snug mb-2">
                          {post.title}
                        </h3>
                        <p className="text-sm text-slate-200 leading-relaxed mb-4">
                          {post.caption}
                        </p>

                        {/* Action Bar: Like, Comment count, Share, External Link */}
                        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-t border-b border-white/10">
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => handleToggleLike(post.id)}
                              aria-pressed={isLiked}
                              className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ${
                                isLiked
                                  ? 'text-[#ffc11e]'
                                  : 'text-slate-200 hover:text-[#ffc11e]'
                              }`}
                            >
                              <Heart
                                className={`w-4 h-4 ${isLiked ? 'fill-[#ffc11e]' : ''}`}
                              />
                              <span className="tabular-nums">{displayLikes}</span>
                            </button>

                            <span className="inline-flex items-center gap-1.5 text-sm text-slate-300">
                              <MessageCircle className="w-4 h-4" />
                              <span className="tabular-nums">{post.comments.length}</span>
                            </span>

                            <button
                              type="button"
                              onClick={() => handleShare(post)}
                              className="inline-flex items-center gap-1.5 text-sm text-slate-200 hover:text-[#ffc11e] transition-colors cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-4 h-4 text-emerald-400" />
                                  <span className="text-xs text-emerald-300">Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Share2 className="w-4 h-4" />
                                  <span className="text-xs">Bagikan</span>
                                </>
                              )}
                            </button>
                          </div>

                          <a
                            href={post.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#ffc11e] hover:underline whitespace-nowrap shrink-0"
                          >
                            <span>Buka {post.platform}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        {/* Interactive Comments List + Quick Input */}
                        <div className="mt-4 space-y-2.5">
                          {post.comments.slice(-2).map((c, cIdx) => (
                            <div key={cIdx} className="text-xs text-slate-200 leading-relaxed">
                              <span className="font-semibold text-white">{c.author}</span>{' '}
                              <span className="text-slate-300">{c.text}</span>{' '}
                              <span className="text-slate-400">· {c.time}</span>
                            </div>
                          ))}

                          <form
                            onSubmit={(e) => handleAddComment(e, post.id)}
                            className="flex items-center gap-2 pt-2"
                          >
                            <input
                              type="text"
                              value={commentInputs[post.id] || ''}
                              onChange={(e) =>
                                setCommentInputs((prev) => ({
                                  ...prev,
                                  [post.id]: e.target.value,
                                }))
                              }
                              placeholder="Tulis komentar singkat..."
                              aria-label={`Tulis komentar untuk ${post.title}`}
                              className="flex-1 min-w-0 px-3 py-2 text-xs bg-[#00193d] border border-white/15 rounded-md text-white placeholder:text-slate-400"
                            />
                            <button
                              type="submit"
                              className="px-3 py-2 text-xs font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              Kirim
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right 4 Cols: Community Poll + Official Channels */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Interactive Area Poll */}
              <div className="bg-[#0a2852] border border-white/15 rounded-xl p-6">
                <p className="text-xs font-medium text-[#ffc11e] mb-1.5">
                  Voting Area HomeBase
                </p>
                <h3 className="font-display text-2xl font-bold text-white leading-snug mb-2">
                  Pilih Area Lapangan Favorit Komunitas
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mb-5">
                  Suara anggota membantu kami menentukan titik kumpul utama di Depok &amp; Bogor.
                </p>

                <div className="space-y-3">
                  {pollOptions.map((option) => {
                    const pct =
                      totalPollVotes > 0
                        ? Math.round((option.votes / totalPollVotes) * 100)
                        : 0;
                    const isSelected = votedPollId === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleVotePoll(option.id)}
                        className={`w-full text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#00193d] border-[#ffc11e]'
                            : 'bg-[#00193d]/60 border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-sm font-semibold text-white mb-1">
                          <span>{option.label}</span>
                          <span className="font-mono text-xs text-[#ffc11e] tabular-nums shrink-0">
                            {pct}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                          <span>{option.detail}</span>
                          <span className="tabular-nums">{option.votes} suara</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isSelected ? 'bg-[#ffc11e]' : 'bg-white/40'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 text-xs text-slate-300 tabular-nums">
                  Total partisipasi: {totalPollVotes} suara anggota
                </p>
              </div>

              {/* Direct Social Channel Directory */}
              <div className="bg-[#0a2852] border border-white/15 rounded-xl p-6 space-y-4">
                <h3 className="font-display text-2xl font-bold text-white">
                  Kanal Resmi VoliKalcer
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Ikuti dokumentasi pertandingan, video latihan singkat, dan grup koordinasi
                  komunitas di Depok &amp; Bogor.
                </p>
                <div className="space-y-2.5 pt-1">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-[#00193d] hover:bg-[#00122b] border border-white/15 rounded-md transition-colors"
                  >
                    <span>Instagram · @volikalcer</span>
                    <ExternalLink className="w-4 h-4 text-[#ffc11e]" />
                  </a>
                  <a
                    href={TIKTOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-[#00193d] hover:bg-[#00122b] border border-white/15 rounded-md transition-colors"
                  >
                    <span>TikTok · @volikalcer</span>
                    <ExternalLink className="w-4 h-4 text-[#ffc11e]" />
                  </a>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-[#00193d] hover:bg-[#00122b] border border-white/15 rounded-md transition-colors"
                  >
                    <span>YouTube · @VoliKalcer</span>
                    <ExternalLink className="w-4 h-4 text-[#ffc11e]" />
                  </a>
                  <a
                    href={RECLUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold bg-[#00193d] hover:bg-[#00122b] border border-white/15 rounded-md transition-colors"
                  >
                    <span>Reclub · @volikalcer</span>
                    <ExternalLink className="w-4 h-4 text-[#ffc11e]" />
                  </a>
                  <a
                    href={WHATSAPP_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors"
                  >
                    <span>Mari bergabung bersama kami</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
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
                <span className="text-[#ffc11e] font-semibold">{activePhoto.category}</span>
                <span aria-hidden="true"> · </span>
                <span>{activePhoto.date}</span>
                <span aria-hidden="true"> · </span>
                <span>{activePhoto.location}</span>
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

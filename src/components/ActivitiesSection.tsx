import { useState } from 'react';
import { ArrowRight, ExternalLink, Layers, MapPin, Repeat } from 'lucide-react';
import {
  ActivityCategory,
  ActivityItem,
  RECLUB_URL,
  WHATSAPP_GROUP_URL,
} from '../data/volikalcerData';

interface ActivitiesSectionProps {
  activities: ActivityItem[];
}

const CATEGORIES: ActivityCategory[] = [
  'Semua',
  'Fun Game Session',
  'Intermediete up Session',
  'Coaching Clinic Session',
  'Turnamen Eksternal',
  'Turnamen Internal',
  'Pertandingan Persahabatan',
  'Volunteer Crew of Event',
];

export function ActivitiesSection({ activities }: ActivitiesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ActivityCategory>('Semua');

  const filtered =
    activeCategory === 'Semua'
      ? activities
      : activities.filter((item) => item.category === activeCategory);

  return (
    <section id="aktivitas" className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Full-Width Segmented Filter Controls */}
        <div className="space-y-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#00193d]/70 mb-2">Rangkaian Aktivitas</p>
            <h2
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00193d] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Program Lapangan &amp; Aktivitas Rutin Komunitas.
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FB] border border-slate-200 rounded-xl w-full lg:w-auto"
            role="tablist"
            aria-label="Filter kategori aktivitas"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#00193d] text-[#ffc11e] ring-1 ring-[#ffc11e]'
                      : 'text-slate-600 hover:text-[#00193d] hover:bg-slate-200/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((activity, idx) => {
            const isAllMode = activeCategory === 'Semua';
            const isFeatured = isAllMode && idx === 0;
            const isWideClosing = isAllMode && idx === filtered.length - 1;

            return (
              <article
                key={activity.id}
                className={`rounded-xl border transition-colors duration-150 flex flex-col justify-between p-6 sm:p-7 ${
                  isFeatured
                    ? 'md:col-span-2 lg:col-span-2 bg-[#00193d] text-white border-[#00193d]'
                    : isWideClosing
                      ? 'lg:col-span-2 bg-[#F8F9FB] text-[#00193d] border-slate-200 hover:border-[#00193d]/35'
                      : filtered.length === 1
                        ? 'md:col-span-2 lg:col-span-3 bg-[#00193d] text-white border-[#00193d]'
                        : 'bg-[#F8F9FB] text-[#00193d] border-slate-200 hover:border-[#00193d]/35'
                }`}
              >
                <div>
                  {/* Unboxed Metadata Header */}
                  <div
                    className={`flex flex-wrap items-center gap-2 text-xs font-medium mb-3 ${
                      isFeatured || filtered.length === 1 ? 'text-[#ffc11e]' : 'text-slate-500'
                    }`}
                  >
                    <span>{activity.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activity.level}</span>
                  </div>

                  <h3
                    className={`font-display text-2xl sm:text-3xl font-bold leading-tight mb-3 ${
                      isFeatured || filtered.length === 1 ? 'text-white' : 'text-[#00193d]'
                    }`}
                  >
                    {activity.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-base leading-relaxed mb-6 ${
                      isFeatured || filtered.length === 1
                        ? 'text-slate-200 max-w-2xl'
                        : 'text-slate-600'
                    }`}
                  >
                    {activity.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t space-y-2 text-sm ${
                    isFeatured || filtered.length === 1
                      ? 'border-white/15 text-slate-200'
                      : 'border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Repeat
                      className={`w-4 h-4 shrink-0 ${
                        isFeatured || filtered.length === 1 ? 'text-[#ffc11e]' : 'text-[#00193d]'
                      }`}
                    />
                    <span>{activity.frequency}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Layers
                      className={`w-4 h-4 shrink-0 ${
                        isFeatured || filtered.length === 1 ? 'text-[#ffc11e]' : 'text-[#00193d]'
                      }`}
                    />
                    <span>{activity.format}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin
                      className={`w-4 h-4 shrink-0 ${
                        isFeatured || filtered.length === 1 ? 'text-[#ffc11e]' : 'text-[#00193d]'
                      }`}
                    />
                    <span>{activity.area}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Community Join Bar */}
        <div className="mt-10 bg-[#F8F9FB] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#00193d]">
              Ingin Ikut Meramaikan Lapangan Bersama VoliKalcer?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Masuk ke grup WhatsApp resmi kami untuk informasi kumpul bareng di area Depok &amp;
              Bogor.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 self-start sm:self-center shrink-0">
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#00193d] bg-[#ffc11e] hover:bg-[#ffd04d] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Mari bergabung bersama kami</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={RECLUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#00193d] bg-white hover:bg-slate-100 border border-slate-300 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Reclub</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

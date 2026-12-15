import { Fragment, useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import {
  HOW_TO_JOIN_STEPS,
  HowToJoinStep,
  RECLUB_URL,
  WA_SESI_GROUP_URL,
} from '../data/volikalcerData';

interface StepCardProps {
  item: HowToJoinStep;
  highlight?: boolean;
}

function StepCard({ item, highlight = false }: StepCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      className={`group w-[220px] sm:w-[232px] xl:w-auto shrink-0 snap-start h-full flex flex-col rounded-xl overflow-hidden border transition-colors duration-200 ${
        highlight
          ? 'bg-[#0a2852] border-[#ffc11e]/60 hover:border-[#ffc11e]'
          : 'bg-[#0a2852]/90 border-white/15 hover:border-[#ffc11e]/60'
      }`}
    >
      <div className="aspect-[4/3] w-full bg-[#00122b] overflow-hidden shrink-0">
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={`Langkah ${item.step} ${item.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#00122b] text-[#ffc11e] font-mono text-sm font-bold">
            {item.step}
          </div>
        )}
      </div>

      <div className="p-3.5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono text-xs font-bold text-[#ffc11e] tabular-nums">
            {item.step}
          </span>
          <span className="text-[11px] font-medium text-slate-300 truncate">{item.subtitle}</span>
        </div>

        <h3 className="font-display text-lg font-bold text-white leading-tight mb-1.5">
          {item.title}
        </h3>

        <p className="text-xs text-slate-300 leading-relaxed flex-1">{item.description}</p>

        {item.actionUrl && item.actionLabel && (
          <div className="mt-2.5 pt-2 border-t border-white/10">
            <a
              href={item.actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ffc11e] hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{item.actionLabel}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

function SideArrow() {
  return (
    <div
      className="flex items-center justify-center self-center shrink-0"
      aria-hidden="true"
    >
      <div className="w-6 h-6 rounded-full bg-[#ffc11e] text-[#00193d] flex items-center justify-center shadow-sm">
        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
      </div>
    </div>
  );
}

export function HowToJoinSection() {
  return (
    <section
      id="cara-mengikuti-sesi"
      className="py-14 lg:py-16 bg-[#00193d] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Header + Quick Links */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#ffc11e] mb-1">Cara Mengikuti Sesi</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              6 Langkah Mudah Ikut Sesi VoliKalcer.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={WA_SESI_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg bg-[#ffc11e] text-[#00193d] font-bold text-xs sm:text-sm hover:bg-[#e5ad15] transition-colors whitespace-nowrap"
            >
              Gabung Grup WA
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={RECLUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg border border-white/25 text-white font-semibold text-xs sm:text-sm hover:border-[#ffc11e] hover:text-[#ffc11e] transition-colors whitespace-nowrap"
            >
              Buka Reclub
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Minimalist Single-Row Horizontal Flow (01 -> 02 -> 03 -> 04 -> 05 -> 06) */}
        <div className="flex items-stretch gap-2 overflow-x-auto pb-2 snap-x snap-mandatory xl:grid xl:grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr_24px_1fr_24px_1fr] xl:gap-1.5 xl:overflow-visible xl:pb-0">
          {HOW_TO_JOIN_STEPS.map((item, idx) => (
            <Fragment key={item.step}>
              <StepCard item={item} highlight={idx === HOW_TO_JOIN_STEPS.length - 1} />
              {idx < HOW_TO_JOIN_STEPS.length - 1 && <SideArrow />}
            </Fragment>
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-400 xl:hidden">
          Geser ke samping untuk melihat seluruh langkah 01 sampai 06.
        </p>
      </div>
    </section>
  );
}

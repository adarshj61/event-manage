import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { clientSectors, deliveryHighlights } from '../../data/trust';
import SectionBadge from '../common/SectionBadge';

export default function ClientsReviews() {
  const [index, setIndex] = useState(0);
  const current = deliveryHighlights[index];

  const prev = () =>
    setIndex((i) => (i - 1 + deliveryHighlights.length) % deliveryHighlights.length);
  const next = () => setIndex((i) => (i + 1) % deliveryHighlights.length);

  return (
    <section
      aria-label="Client sectors and delivery standards"
      className="bg-[var(--dark-wine)] text-white py-12 sm:py-24 section-pad overflow-hidden border-t border-[rgba(255,255,255,0.12)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-12">
        <div className="space-y-2.5 sm:space-y-3">
          <SectionBadge text="SECTORS & DELIVERY STANDARDS" variant="crimson" />
          <h2
            className="font-display uppercase font-normal leading-[0.94] tracking-[-0.035em] display-gradient"
            style={{ fontSize: 'clamp(1.95rem, 4.6vw, 4.8rem)' }}
          >
            CLIENTS &amp; SECTORS
          </h2>
        </div>

        <Link
          to="/clients-reviews"
          className="link-underline text-[var(--soft-pink)] hover:text-white self-start lg:self-end"
        >
          <span>Explore Clients &amp; Standards</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Sectors served grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-[rgba(255,255,255,0.16)] mb-8 sm:mb-14">
        {clientSectors.map((sector) => (
          <div
            key={sector.id}
            className="py-4 sm:py-7 px-2.5 sm:px-4 flex flex-col items-center justify-center text-center border-r border-b lg:border-b-0 border-[rgba(255,255,255,0.1)]"
          >
            <span className="font-display text-[11px] sm:text-[14px] tracking-[0.04em] text-[rgba(255,255,255,0.9)] leading-tight">
              {sector.name}
            </span>
            <span className="text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.05em] text-[var(--soft-pink)] opacity-75 mt-1">
              {sector.sub}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">
        <div className="lg:col-span-9 space-y-4 sm:space-y-6">
          <SectionBadge text={current.pillar} />
          <blockquote
            className="font-display font-normal leading-[1.24] tracking-[-0.02em] text-white"
            style={{ fontSize: 'clamp(1.12rem, 2.5vw, 2.25rem)' }}
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <div className="pt-2 border-t border-[rgba(255,255,255,0.14)] flex flex-wrap items-center justify-between gap-2 text-[12px] sm:text-[13.5px] text-[rgba(255,255,255,0.78)]">
            <span>{current.division}</span>
            <span className="text-[var(--soft-pink)]">{current.region}</span>
          </div>
        </div>

        <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-3">
          <span className="text-[12px] font-display text-[rgba(255,255,255,0.68)]">
            {String(index + 1).padStart(2, '0')} / {String(deliveryHighlights.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous delivery standard"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.3)] inline-flex items-center justify-center text-white hover:bg-white hover:text-[var(--burgundy)] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next delivery standard"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[rgba(255,255,255,0.3)] inline-flex items-center justify-center text-white hover:bg-white hover:text-[var(--burgundy)] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

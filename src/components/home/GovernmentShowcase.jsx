import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { governmentCapabilities } from '../../data/content';
import { siteMedia } from '../../data/media';
import SectionHeading from '../common/SectionHeading';
import SectionBadge from '../common/SectionBadge';

const govGallery = [
  siteMedia.govEvent01,
  siteMedia.cultural01,
  siteMedia.cultural02,
  siteMedia.cultural08,
];

export default function GovernmentShowcase() {
  const [expanded, setExpanded] = useState(false);
  const half = Math.ceil(governmentCapabilities.length / 2);
  const colA = governmentCapabilities.slice(0, half);
  const colB = governmentCapabilities.slice(half);

  return (
    <section
      aria-label="Government event capabilities"
      className="bg-[var(--burgundy)] text-white py-12 sm:py-24 lg:py-32 section-pad overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-4 sm:space-y-6">
          <SectionBadge text="OFFICIAL & PUBLIC EVENTS" variant="crimson" />
          <SectionHeading
            lines={['GOVERNMENT', 'EVENTS']}
            size="clamp(2.2rem, 4.35vw, 5.1rem)"
          />
          <p className="text-[14.5px] sm:text-[17px] leading-[1.54] sm:leading-[1.6] text-[rgba(255,255,255,0.88)] max-w-md">
            Structured planning, protocol-aware coordination, production and on-ground execution for official functions, ceremonies, conferences and public events across Bihar.
          </p>
          <p className="text-[12px] sm:text-[12.5px] leading-[1.48] text-[var(--soft-pink)] opacity-90 max-w-md border-l border-[rgba(243,203,211,0.4)] pl-3">
            Independent event-management and production capabilities delivered with strict adherence to institutional protocols and authorised schedules across Bihar.
          </p>
          <div className="pt-1">
            <Link to="/government-events" className="link-underline text-[var(--soft-pink)] hover:text-white">
              <span>Explore Government Events</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="duotone-wrap relative w-full aspect-[16/10] border border-[rgba(255,255,255,0.18)]">
            <img
              src={siteMedia.govCeremony.src}
              alt={siteMedia.govCeremony.alt}
              className="w-full h-full object-cover img-duotone"
              style={{ objectPosition: siteMedia.govCeremony.objectPosition || '50% 42%' }}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Government Events 4-photo strip */}
      <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {govGallery.map((media, idx) => (
          <Link
            key={idx}
            to="/government-events"
            aria-label={`View ${media.label} on Government Events page`}
            className="group relative aspect-[4/3] overflow-hidden bg-[var(--deep-black)] border border-[rgba(255,255,255,0.22)]"
          >
            <img
              src={media.src}
              alt={media.alt}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
              loading="lazy"
            />
          </Link>
        ))}
      </div>

      {/* Mobile: collapsible list */}
      <div className="md:hidden mt-7 pt-5 border-t border-[rgba(255,255,255,0.18)]">
        <ul className="divide-y divide-[rgba(255,255,255,0.12)]">
          {(expanded ? governmentCapabilities : governmentCapabilities.slice(0, 4)).map((item, idx) => (
            <li key={item} className="py-2.5 flex items-baseline gap-3 text-[13.5px] text-[rgba(255,255,255,0.9)]">
              <span className="font-display text-[11px] text-[var(--soft-pink)] opacity-80 w-5 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-4 w-full py-2.5 px-4 rounded-full border border-[rgba(255,255,255,0.34)] text-[12.5px] font-medium text-[var(--soft-pink)] flex items-center justify-center gap-2"
        >
          <span>{expanded ? 'Show fewer capabilities' : 'View all 16 capabilities'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Tablet & Desktop: full two-column capabilities directory */}
      <div className="hidden md:grid mt-12 sm:mt-16 pt-8 border-t border-[rgba(255,255,255,0.18)] grid-cols-2 gap-x-12">
        <ul className="divide-y divide-[rgba(255,255,255,0.14)]">
          {colA.map((item, idx) => (
            <li key={item} className="py-3.5 flex items-baseline gap-4 text-[15px] text-[rgba(255,255,255,0.9)]">
              <span className="font-display text-[12px] text-[var(--soft-pink)] opacity-80 w-6 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <ul className="divide-y divide-[rgba(255,255,255,0.14)]">
          {colB.map((item, idx) => (
            <li key={item} className="py-3.5 flex items-baseline gap-4 text-[15px] text-[rgba(255,255,255,0.9)]">
              <span className="font-display text-[12px] text-[var(--soft-pink)] opacity-80 w-6 shrink-0">
                {String(half + idx + 1).padStart(2, '0')}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

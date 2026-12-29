import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { portfolioCategories, projects } from '../../data/projects';
import SectionHeading from '../common/SectionHeading';
import SectionBadge from '../common/SectionBadge';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioGallery({ limit = 8, showAllLink = true }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileShowAll, setMobileShowAll] = useState(false);
  const gridRef = useRef(null);

  const filteredAll =
    activeCategory === 'All'
      ? projects.slice(0, limit)
      : projects.filter((p) => p.category === activeCategory);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.wall-card', {
          y: 24,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [activeCategory] }
  );

  return (
    <section
      aria-label="Our Work photographic gallery"
      className="bg-[var(--deep-black)] text-white py-12 sm:py-24 lg:py-32 section-pad overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-12">
        <div className="space-y-3 sm:space-y-4">
          <SectionBadge text="PORTFOLIO & CAPABILITIES" variant="crimson" />
          <SectionHeading lines={['OUR WORK']} />
        </div>

        <div className="max-w-md space-y-3 sm:space-y-4">
          <p className="text-[14px] sm:text-[16.5px] leading-[1.52] sm:leading-[1.56] text-[rgba(255,255,255,0.78)]">
            Selected stage productions, institutional ceremonies, exhibitions, cultural programmes, and brand activations across Bihar.
          </p>
          {showAllLink && (
            <Link to="/our-work" className="link-underline text-[var(--soft-pink)] hover:text-white">
              <span>Open Full Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex lg:flex-wrap gap-2 overflow-x-auto no-scrollbar pb-5 sm:pb-10 border-b border-[rgba(255,255,255,0.12)] mb-7 sm:mb-12 -mx-1 px-1"
      >
        {portfolioCategories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-[12px] sm:text-[12.5px] border transition-all duration-200 whitespace-nowrap ${
                active
                  ? 'bg-white text-[var(--burgundy)] border-white font-medium'
                  : 'border-[rgba(255,255,255,0.22)] text-[rgba(255,255,255,0.82)] hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Staggered editorial gallery wall */}
      <div
        ref={gridRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 sm:gap-x-6 lg:gap-x-7 gap-y-7 sm:gap-y-12 items-start"
      >
        {filteredAll.map((item, idx) => {
          const isCircle = item.shape === 'circle';
          const aspectClass = isCircle
            ? 'rounded-full aspect-square'
            : item.aspect === 'wide'
              ? 'aspect-[4/3]'
              : item.aspect === 'square'
                ? 'aspect-square'
                : 'aspect-[4/5]';
          const hiddenOnMobile = !mobileShowAll && showAllLink && idx >= 4;
          const staggerOffset =
            idx % 4 === 1
              ? 'lg:mt-16'
              : idx % 4 === 2
                ? 'lg:mt-6'
                : idx % 4 === 3
                  ? 'lg:mt-20'
                  : '';

          return (
            <Link
              key={item.slug}
              to={`/our-work/${item.slug}`}
              className={`wall-card group block ${staggerOffset} ${
                hiddenOnMobile ? 'hidden lg:block' : ''
              }`}
            >
              {item.image ? (
                <div
                  className={`duotone-wrap relative overflow-hidden border border-[rgba(255,255,255,0.16)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${aspectClass}`}
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="w-full h-full object-cover img-duotone group-hover:scale-105"
                    style={item.image.objectPosition ? { objectPosition: item.image.objectPosition } : undefined}
                    loading="lazy"
                  />
                </div>
              ) : (
                <div
                  className={`relative overflow-hidden border border-[rgba(243,203,211,0.28)] bg-gradient-to-br from-[var(--burgundy)] via-[var(--dark-wine)] to-[var(--deep-black)] flex flex-col items-center justify-center text-center p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 ${aspectClass}`}
                >
                  <div className="absolute inset-4 rounded-full border border-dashed border-[rgba(243,203,211,0.25)] pointer-events-none" />
                  <div className="absolute inset-9 rounded-full border border-[rgba(255,255,255,0.14)] pointer-events-none" />
                  <span className="relative z-10 font-display text-[11px] uppercase tracking-[0.14em] text-[var(--soft-pink)]">
                    {item.neutralLabel || item.category}
                  </span>
                </div>
              )}

              <div className="pt-2.5 sm:pt-4 space-y-1">
                <span className="inline-block text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[var(--soft-pink)] opacity-90">
                  {item.category}
                </span>
                <h3 className="font-display text-[14.5px] sm:text-[20px] leading-[1.18] text-white group-hover:text-[var(--soft-pink)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[11px] sm:text-[12px] text-[rgba(255,255,255,0.62)]">
                  {item.location}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile clean expand button */}
      {showAllLink && filteredAll.length > 4 && (
        <div className="lg:hidden mt-7 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setMobileShowAll((v) => !v)}
            className="px-5 py-2.5 rounded-full border border-[rgba(255,255,255,0.34)] text-[12.5px] font-medium text-white hover:border-[var(--soft-pink)]"
          >
            {mobileShowAll ? 'Show less' : `Show all ${filteredAll.length} projects`}
          </button>
        </div>
      )}

      {filteredAll.length === 0 && (
        <p className="py-10 text-center text-[rgba(255,255,255,0.72)]">
          No projects match this filter right now. Select &ldquo;All&rdquo; to view the full portfolio.
        </p>
      )}
    </section>
  );
}

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { services } from '../../data/services';
import SectionHeading from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function ServiceDirectory() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.dir-row', {
          y: 22,
          duration: 0.68,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.dir-list',
            start: 'top 88%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Oversized service directory"
      className="bg-[var(--deep-black)] text-white py-12 sm:py-24 lg:py-32 section-pad"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 mb-8 sm:mb-16 lg:mb-20">
        <SectionHeading lines={['WHAT WE DO']} />
        <p className="text-[14.5px] sm:text-[17.5px] leading-[1.52] sm:leading-[1.56] text-[rgba(255,255,255,0.82)] max-w-md">
          Nine integrated capabilities structured for corporate summits, government functions, exhibitions, inaugurations, cultural events and campaigns across Bihar.
        </p>
      </div>

      {/* Mobile: compact rows. Desktop: oversized editorial lineup rows */}
      <div className="dir-list border-t border-[rgba(255,255,255,0.16)]">
        {services.map((srv) => (
          <Link
            key={srv.slug}
            to={`/services/${srv.slug}`}
            className="dir-row group relative grid grid-cols-[54px_1fr_auto] lg:grid-cols-[auto_1fr_minmax(190px,280px)] items-center gap-3.5 sm:gap-7 lg:gap-10 py-3.5 sm:py-7 lg:py-9 border-b border-[rgba(255,255,255,0.14)] transition-colors duration-300 hover:bg-[rgba(164,30,54,0.06)]"
          >
            {/* Circular natural-color thumbnail */}
            <div className="w-[54px] h-[54px] sm:w-24 sm:h-24 lg:w-[116px] lg:h-[116px] rounded-full overflow-hidden border border-[rgba(255,255,255,0.34)] shrink-0 transition-all duration-500 ease-out group-hover:scale-105 group-hover:border-[var(--soft-pink)]">
              <img
                src={srv.image.src}
                alt={srv.image.alt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                style={srv.image.objectPosition ? { objectPosition: srv.image.objectPosition } : undefined}
                loading="lazy"
              />
            </div>

            {/* Title + compact 1-line descriptor on mobile */}
            <div className="min-w-0">
              <h3
                className="font-display uppercase font-normal leading-[0.96] tracking-[-0.03em] display-gradient-lr transition-transform duration-400 ease-out lg:group-hover:translate-x-2.5 text-[clamp(1.3rem,5.2vw,1.9rem)] lg:text-[var(--text-service-row)]"
              >
                {srv.uppercaseTitle}
              </h3>
              <p className="lg:hidden text-[12px] text-[rgba(255,255,255,0.68)] truncate mt-1">
                {srv.number} · {srv.shortScope}
              </p>
            </div>

            {/* Mobile arrow */}
            <ArrowUpRight className="lg:hidden w-4 h-4 text-[var(--soft-pink)] shrink-0" />

            {/* Desktop clean right-aligned metadata */}
            <div className="hidden lg:block lg:text-right space-y-1">
              <p className="text-[11.5px] uppercase tracking-[0.08em] text-[var(--soft-pink)]">
                Service {srv.number} · Bihar
              </p>
              <p className="text-[13px] sm:text-[13.5px] leading-[1.45] text-[rgba(255,255,255,0.74)] group-hover:text-white transition-colors">
                {srv.shortScope}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-5 text-[11.5px] sm:text-[12px] text-[rgba(255,255,255,0.6)]">
        Every service category can be commissioned individually or combined into a single coordinated event brief across Bihar.
      </p>
    </section>
  );
}

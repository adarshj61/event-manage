import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { services } from '../../data/services';
import { siteMedia } from '../../data/media';
import SectionHeading from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function CircularServices() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.circ-service-node', {
          y: 24,
          scale: 0.94,
          duration: 0.72,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.circ-service-track',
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
      aria-label="Nine services overview"
      className="bg-[var(--burgundy)] text-white py-12 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8 mb-8 sm:mb-16 lg:mb-20 section-pad">
        <SectionHeading lines={['ONE PARTNER.', 'NINE SERVICES.']} />

        <div className="max-w-md space-y-3 sm:space-y-5">
          <p className="text-[14.5px] sm:text-[17px] leading-[1.52] sm:leading-[1.58] text-[rgba(255,255,255,0.88)]">
            From planning and production to promotion and on-ground execution, Amar Art and Work brings event and marketing services together across Bihar.
          </p>
          <Link
            to="/services"
            className="link-underline text-[var(--white)] hover:text-[var(--soft-pink)]"
          >
            <span>Explore All Services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Overlapping circle timeline */}
      <div className="circ-service-track relative w-full overflow-x-auto no-scrollbar snap-x snap-mandatory">
        <div className="relative flex items-center min-w-max lg:min-w-0 lg:w-full px-4 sm:px-6 lg:px-0 py-2">
          <div className="hidden lg:block absolute inset-y-4 left-0 right-0 pointer-events-none overflow-hidden">
            <img
              src={siteMedia.exhibition03.src}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover opacity-50 scale-105"
              style={{ objectPosition: siteMedia.exhibition03.objectPosition || '50% 45%' }}
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(91,12,31,0.82) 0%, rgba(164,30,54,0.22) 48%, rgba(91,12,31,0.84) 100%)',
              }}
            />
          </div>

          {services.map((srv, idx) => (
            <Link
              key={srv.slug}
              to={`/services/${srv.slug}`}
              className={`circ-service-node snap-start group relative rounded-full border border-[rgba(255,255,255,0.52)] overflow-hidden shrink-0 lg:shrink aspect-square w-[142px] sm:w-[196px] lg:w-[13.15%] transition-all duration-500 ease-out hover:z-30 hover:scale-[1.09] hover:border-white ${
                idx > 0 ? '-ml-4 sm:-ml-6 lg:-ml-[2.28%]' : ''
              }`}
              style={{ zIndex: idx + 1 }}
              aria-label={`Explore ${srv.title} services`}
            >
              <img
                src={srv.image.src}
                alt={srv.image.alt}
                className="w-full h-full object-cover opacity-0 lg:group-hover:opacity-95 transition-opacity duration-500"
                style={srv.image.objectPosition ? { objectPosition: srv.image.objectPosition } : undefined}
                loading="lazy"
              />
              <div className="absolute inset-0 transition-opacity duration-500 lg:bg-[rgba(22,4,8,0.42)] lg:group-hover:bg-[rgba(22,4,8,0.26)] bg-[rgba(22,4,8,0.54)]" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3 sm:p-4">
                <span className="font-display text-[15px] sm:text-[19px] font-medium tracking-[-0.02em] text-white mb-0.5">
                  {srv.number}
                </span>
                <span className="text-[11.5px] sm:text-[13.5px] lg:text-[clamp(11.5px,1vw,14px)] leading-[1.15] text-[rgba(255,255,255,0.92)] group-hover:text-[var(--soft-pink)] transition-colors">
                  {srv.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-5 sm:mt-8 section-pad flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-[12px] text-[rgba(255,255,255,0.72)]">
        <span className="lg:hidden">Swipe left to explore all 9 services →</span>
        <span className="hidden lg:inline">Nine integrated event and marketing capabilities across Bihar.</span>
        <span>Turnkey planning, production &amp; on-ground execution.</span>
      </div>
    </section>
  );
}

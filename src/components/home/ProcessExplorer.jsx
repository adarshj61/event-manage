import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { processSteps } from '../../data/content';
import { siteMedia } from '../../data/media';
import SectionHeading from '../common/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const stepMedia = [
  siteMedia.cultural01,
  siteMedia.exhibition03,
  siteMedia.cultural03,
  siteMedia.cultural07,
];

export default function ProcessExplorer() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const blocks = gsap.utils.toArray('.process-step-block');
        blocks.forEach((block, i) => {
          ScrollTrigger.create({
            trigger: block,
            start: 'top 56%',
            end: 'bottom 44%',
            onEnter: () => setActiveIndex(i),
            onEnterBack: () => setActiveIndex(i),
          });
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const active = processSteps[activeIndex];
  const activeImg = stepMedia[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-label="Event planning to execution process"
      className="bg-[var(--crimson)] text-white py-12 sm:py-24 lg:py-32 section-pad"
    >
      <div className="mb-8 sm:mb-16 lg:mb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
        <SectionHeading lines={['FROM PLAN', 'TO PRODUCTION.']} />
        <p className="text-[14.5px] sm:text-[17px] leading-[1.52] sm:leading-[1.58] text-[rgba(255,255,255,0.88)] max-w-md">
          A structured four-stage workflow designed to keep planning, vendor coordination, production readiness and event-day execution aligned across Bihar.
        </p>
      </div>

      {/* Interactive segmented pills for mobile */}
      <div className="lg:hidden grid grid-cols-4 gap-1.5 mb-7" role="tablist" aria-label="Process steps">
        {processSteps.map((step, i) => {
          const activeTab = i === activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              role="tab"
              aria-selected={activeTab}
              onClick={() => setActiveIndex(i)}
              className={`py-2 px-1 rounded-full border text-center text-[11px] font-medium transition-all ${
                activeTab
                  ? 'bg-white text-[var(--burgundy)] border-white'
                  : 'border-[rgba(255,255,255,0.34)] text-white'
              }`}
            >
              {step.number}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Sticky left circular viewport */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="relative mx-auto max-w-[270px] sm:max-w-[360px] lg:max-w-[440px] aspect-square flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-[var(--burgundy)]/85 border border-[rgba(255,255,255,0.16)]" />
            <div
              className="absolute inset-4 sm:inset-7 rounded-full border border-dashed border-[rgba(255,255,255,0.34)] transition-transform duration-700 ease-out"
              style={{ transform: `rotate(${activeIndex * 45}deg)` }}
            />
            <div className="relative z-10 w-[68%] aspect-square rounded-full overflow-hidden border border-[rgba(255,255,255,0.52)]">
              {stepMedia.map((media, idx) => (
                <img
                  key={idx}
                  src={media.src}
                  alt={media.alt}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-108 pointer-events-none'
                  }`}
                  style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
                  loading="lazy"
                />
              ))}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(164,30,54,0.14) 0%, rgba(22,4,8,0.48) 100%)',
                }}
              />
            </div>

            <div className="absolute bottom-3 sm:bottom-8 left-1/2 -translate-x-1/2 z-20">
              <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[var(--dark-wine)] border border-[rgba(255,255,255,0.62)] text-[13px] sm:text-[15px] font-medium text-white whitespace-nowrap">
                <span className="text-[var(--soft-pink)] font-display">{active.number}</span>
                <span>{active.pill}</span>
              </span>
            </div>

            <div className="hidden lg:flex absolute top-6 left-1/2 -translate-x-1/2 z-20 items-center gap-2">
              {processSteps.map((step, i) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`View step ${step.number}: ${step.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? 'w-7 bg-white'
                      : 'w-2 bg-[rgba(255,255,255,0.4)] hover:bg-[var(--soft-pink)]'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-center mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[rgba(255,255,255,0.78)]">
            {activeImg.label}
          </p>
        </div>

        {/* Mobile: Single active step card */}
        <div className="lg:hidden border-y border-[rgba(255,255,255,0.24)] py-6 space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.45)] text-[10.5px] uppercase tracking-[0.08em]">
            {active.number} · {active.meta}
          </span>
          <h3 className="font-display font-normal text-white text-[28px] leading-[1.02]">
            {active.title}
          </h3>
          <p className="text-[15px] leading-[1.56] text-[rgba(255,255,255,0.92)]">
            {active.description}
          </p>
        </div>

        {/* Desktop: Right vertical scrolling steps */}
        <div className="hidden lg:block lg:col-span-7 border-t border-[rgba(255,255,255,0.24)]">
          {processSteps.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={step.number}
                onClick={() => setActiveIndex(idx)}
                className={`process-step-block cursor-pointer py-20 border-b border-[rgba(255,255,255,0.24)] transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-48 hover:opacity-80'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.45)] text-[11.5px] uppercase tracking-[0.08em]">
                    {step.number} · {step.meta}
                  </span>
                </div>
                <h3
                  className="font-display font-normal text-white leading-[0.98] tracking-[-0.03em] mb-4"
                  style={{ fontSize: 'clamp(2rem, 4.2vw, 3.85rem)' }}
                >
                  {step.title}
                </h3>
                <p className="text-[18.5px] leading-[1.58] text-[rgba(255,255,255,0.92)] max-w-xl">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { company } from '../../data/company';
import { siteMedia } from '../../data/media';
import Button from '../common/Button';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        });

        tl.to(
          '.hero-group-left',
          { xPercent: -36, yPercent: -12, opacity: 0.14, ease: 'none' },
          0
        )
          .to(
            '.hero-group-amp',
            { yPercent: -85, rotation: 16, opacity: 0.2, scale: 1.12, ease: 'none' },
            0
          )
          .to(
            '.hero-group-right',
            { xPercent: 32, yPercent: 10, opacity: 0.14, ease: 'none' },
            0
          )
          .to(
            '.hero-scroll-fade',
            { y: -28, opacity: 0, ease: 'none' },
            0
          )
          .to(
            '.hero-bg-img',
            { yPercent: 15, scale: 1.08, ease: 'none' },
            0
          );
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Hero showcase"
      className="relative w-full min-h-[calc(100svh-var(--nav-h))] flex flex-col justify-between overflow-hidden bg-[var(--deep-black)]"
    >
      {/* Authentic stage production photography with burgundy editorial grading */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={siteMedia.heroStage.src}
          alt={siteMedia.heroStage.alt}
          className="hero-bg-img w-full h-full object-cover scale-[1.02] brightness-[0.95] contrast-[1.04] saturate-[0.95]"
          style={{ objectPosition: siteMedia.heroStage.objectPosition || '46% 35%' }}
          loading="eager"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(91,12,31,0.78) 0%, rgba(56,8,20,0.44) 22%, rgba(22,4,8,0.10) 40%, rgba(38,6,14,0.20) 56%, rgba(44,6,14,0.58) 70%, rgba(22,4,8,0.92) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 46% 48%, rgba(164,30,54,0.12) 0%, rgba(22,4,8,0.16) 58%, rgba(22,4,8,0.48) 100%)',
          }}
        />
      </div>

      {/* Upper area: location & positioning right */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-start lg:justify-end gap-6 pt-6 sm:pt-9 section-pad hero-scroll-fade">

        <div className="flex flex-col items-start lg:items-end gap-3.5 max-w-md lg:text-right">
          <div className="grid grid-cols-2 gap-5 border-t border-[rgba(255,255,255,0.34)] pt-3">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
                Base Location
              </p>
              <p className="text-[14px] sm:text-[15.5px] text-white font-medium mt-0.5">
                {company.location}
              </p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
                Service Area
              </p>
              <p className="text-[14px] sm:text-[15.5px] text-white font-medium mt-0.5">
                {company.serviceArea}
              </p>
            </div>
          </div>

          <p className="text-[14.5px] sm:text-[16px] leading-[1.48] text-[rgba(255,255,255,0.94)] max-w-sm drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            {company.heroSupport}
          </p>
        </div>
      </div>

      {/* Lower area: Monumental TWO-LINE editorial typography splitting on scroll + CTAs */}
      <div className="relative z-10 pb-8 sm:pb-12 pt-12 sm:pt-16 section-pad">
        <h1
          className="font-display uppercase font-normal leading-[0.89] tracking-[-0.04em] select-none mb-7 sm:mb-8"
          style={{ fontSize: 'clamp(2.35rem, 7.65vw, 10.6rem)' }}
        >
          <span className="flex flex-wrap lg:flex-nowrap items-baseline gap-x-[0.2em] overflow-visible">
            <span className="hero-group-left inline-block display-gradient-lr will-change-transform">
              360° EVENT
            </span>
            <span className="hero-group-amp inline-block text-[var(--soft-pink)] will-change-transform">
              &amp;
            </span>
          </span>
          <span className="hero-group-right block display-gradient-lr will-change-transform lg:whitespace-nowrap mt-1 sm:mt-0.5">
            MARKETING SOLUTIONS
          </span>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-t border-[rgba(255,255,255,0.24)] pt-5 hero-scroll-fade">
          <div className="flex flex-wrap items-center gap-3">
            <Button to="/contact" variant="primary" size="md" showArrow>
              Request a Proposal
            </Button>
            <Button to="/our-work" variant="outline" size="md">
              Explore Our Work
            </Button>
          </div>

          <div className="flex flex-col md:items-end gap-0.5 text-[12.5px] sm:text-[13.5px] text-[rgba(255,255,255,0.88)]">
            <span className="text-[var(--soft-pink)]">
              Events · Advertising · Exhibitions · Campaigns · Bihar
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

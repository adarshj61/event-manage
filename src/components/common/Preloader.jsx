import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteMedia } from '../../data/media';
import { company } from '../../data/company';
import BrandLogo from './BrandLogo';

// Curated rapid-fire kinetic reel using the client-supplied photographs
const reelMedia = [
  siteMedia.cultural09,
  siteMedia.exhibition01,
  siteMedia.govEvent03,
  siteMedia.cultural06,
  siteMedia.exhibition05,
  siteMedia.celebrity01,
  siteMedia.award03,
  siteMedia.govEvent02,
  siteMedia.cultural02,
  siteMedia.exhibition06,
  siteMedia.award01,
  siteMedia.cultural07,
  siteMedia.exhibition03,
  siteMedia.govEvent04,
  siteMedia.cultural08,
  siteMedia.award02,
  siteMedia.teamFounder,
  siteMedia.teamOperations,
  siteMedia.exhibition04,
  siteMedia.cultural05,
  siteMedia.cultural04,
  siteMedia.cultural03,
  siteMedia.cultural01,
];

const DURATION_MS = 2500;
const FRAME_MS = 108;

export default function Preloader() {
  const rootRef = useRef(null);
  const finishedRef = useRef(false);

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [percent, setPercent] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);

  const runExit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';

    const el = rootRef.current;
    if (!el) {
      setVisible(false);
      return;
    }

    gsap.to(el, {
      yPercent: -100,
      duration: 0.85,
      ease: 'expo.inOut',
      onComplete: () => setVisible(false),
    });
  };

  useEffect(() => {
    if (!visible) return;

    document.body.style.overflow = 'hidden';

    // Warm browser image cache so rapid photo cuts never flash blank
    reelMedia.forEach((m) => {
      const img = new Image();
      img.src = m.src;
    });

    // Rapid background photo reel ticker
    const frameTimer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % reelMedia.length);
    }, FRAME_MS);

    // Smooth ease-out 0% -> 100% progress animation
    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const raw = Math.min(1, (now - start) / DURATION_MS);
      // Smooth cubic deceleration approaching 100%
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setPercent(Math.round(eased * 100));

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPercent(100);
        window.clearInterval(frameTimer);
        window.setTimeout(runExit, 240);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.clearInterval(frameTimer);
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
    };
  }, [visible]);

  if (!visible) return null;

  const statusText =
    percent < 35
      ? 'CURATING MOMENTS'
      : percent < 75
        ? 'ASSEMBLING STAGE'
        : percent < 100
          ? 'ALMOST READY'
          : 'WELCOME TO BIHAR’S STAGE';

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading Amar Art and Work ${percent}%`}
      className="fixed inset-0 z-[200] bg-[var(--deep-black)] text-white overflow-hidden select-none will-change-transform"
    >
      {/* Rapid kinetic photo reel layer — all client-supplied photographs */}
      <div className="absolute inset-0">
        {reelMedia.map((media, idx) => (
          <img
            key={idx}
            src={media.src}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-150 ease-out ${
              idx === frameIdx ? 'opacity-100 scale-[1.06]' : 'opacity-0 scale-100'
            }`}
            style={{
              objectPosition: media.objectPosition || '50% 35%',
              willChange: 'opacity, transform',
            }}
          />
        ))}

        {/* Deep burgundy & crimson editorial scrim keeping foreground razor-sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(56,8,20,0.74) 0%, rgba(22,4,8,0.48) 42%, rgba(91,12,31,0.72) 78%, rgba(22,4,8,0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(164,30,54,0.14) 0%, rgba(22,4,8,0.68) 100%)',
          }}
        />
      </div>

      {/* Narrow burgundy outer gutter matching site frame */}
      <div
        className="relative z-10 h-full w-full flex flex-col justify-between"
        style={{
          borderLeft: 'var(--gutter) solid var(--burgundy)',
          borderRight: 'var(--gutter) solid var(--burgundy)',
          paddingInline: 'var(--pad-x)',
          paddingTop: 'clamp(1.25rem, 3.2vw, 2.5rem)',
          paddingBottom: 'clamp(1.75rem, 4vw, 3.25rem)',
        }}
      >
        {/* Top bar: brand logo left, Skip button right */}
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(255,255,255,0.18)] pb-4">
          <div className="space-y-1.5">
            <BrandLogo className="h-[32px] sm:h-[38px] w-auto" />
            <p className="text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.12em] text-[var(--soft-pink)]">
              {company.tagline} · {company.location}
            </p>
          </div>

          <button
            type="button"
            onClick={runExit}
            className="px-4 py-1.5 rounded-full border border-[rgba(255,255,255,0.38)] bg-[rgba(22,4,8,0.42)] text-[11.5px] uppercase tracking-[0.08em] text-white hover:bg-white hover:text-[var(--burgundy)] transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Center subtle editorial aperture ring */}
        <div className="flex-1 flex items-center justify-center pointer-events-none my-4">
          <div className="relative flex items-center justify-center w-[240px] sm:w-[340px] lg:w-[400px] aspect-square">
            <div className="absolute inset-0 rounded-full border border-[rgba(243,203,211,0.3)]" />
            <div
              className="absolute inset-3 sm:inset-5 rounded-full border border-dashed border-[rgba(255,255,255,0.36)] transition-transform duration-300"
              style={{ transform: `rotate(${percent * 2.4}deg)` }}
            />
            {/* Secondary sharp mini-frame mirroring active reel cut */}
            <div className="relative w-[62%] aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.65)] shadow-[0_24px_60px_rgba(22,4,8,0.68)]">
              <img
                src={reelMedia[frameIdx].src}
                alt=""
                className="w-full h-full object-cover"
                style={{ objectPosition: reelMedia[frameIdx].objectPosition || '50% 35%' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar: live status left, balanced numerical counter right */}
        <div className="flex items-end justify-between gap-6 border-t border-[rgba(255,255,255,0.2)] pt-4 sm:pt-5">
          <div className="space-y-1.5 pb-1">
            <p className="text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[var(--soft-pink)]">
              {statusText}
            </p>
            <p className="font-display text-[13px] sm:text-[15px] text-[rgba(255,255,255,0.8)] tabular-nums">
              Frame {String(frameIdx + 1).padStart(2, '0')} / {String(reelMedia.length).padStart(2, '0')}
            </p>
          </div>

          {/* Reduced, balanced bottom-right percentage counter */}
          <p
            className="font-display font-normal leading-[0.88] tracking-[-0.04em] display-gradient-lr tabular-nums text-right"
            style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.85rem)' }}
          >
            {percent}
            <span className="text-[0.52em] align-top ml-1 text-[var(--soft-pink)]">%</span>
          </p>
        </div>
      </div>

      {/* Edge-to-edge thin bottom progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[rgba(255,255,255,0.16)]">
        <div
          className="h-full transition-[width] duration-75 ease-linear"
          style={{
            width: `${percent}%`,
            background: 'linear-gradient(90deg, #a41e36 0%, #f3cbd3 60%, #ffffff 100%)',
          }}
        />
      </div>
    </div>
  );
}

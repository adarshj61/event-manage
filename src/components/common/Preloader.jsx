import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { siteMedia } from '../../data/media';
import { company } from '../../data/company';
import BrandLogo from './BrandLogo';

// Rapid-fire kinetic highlight reel (starts with heroStage so reveal is instant)
const reelMedia = [
  siteMedia.heroStage,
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
  siteMedia.exhibition04,
  siteMedia.cultural05,
  siteMedia.cultural04,
  siteMedia.cultural03,
  siteMedia.cultural01,
];

const DURATION_MS = 2400;
const FRAME_MS = 108;
const EXIT_HOLD_MS = 180;
const EXIT_ANIM_S = 0.72;
const HARD_TIMEOUT_MS = DURATION_MS + EXIT_HOLD_MS + EXIT_ANIM_S * 1000 + 1200;

function getStatusText(pct) {
  if (pct < 35) return 'CURATING MOMENTS';
  if (pct < 75) return 'ASSEMBLING STAGE';
  if (pct < 100) return 'ALMOST READY';
  return 'WELCOME TO BIHAR’S STAGE';
}

export default function Preloader() {
  const rootRef = useRef(null);
  const progressBarRef = useRef(null);
  const percentTextRef = useRef(null);
  const statusTextRef = useRef(null);
  const ringRef = useRef(null);
  const exitTweenRef = useRef(null);
  const exitTimerRef = useRef(null);
  const hardTimeoutRef = useRef(null);
  const frameTimerRef = useRef(null);
  const rafIdRef = useRef(0);
  const finishedRef = useRef(false);
  const exitingRef = useRef(false);

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Track only the active and previous frame index so at most 2 background imgs mount
  const [frameState, setFrameState] = useState({ current: 0, prev: null });

  const completeAndHide = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    if (frameTimerRef.current) {
      window.clearInterval(frameTimerRef.current);
      frameTimerRef.current = null;
    }
    if (rafIdRef.current) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    if (hardTimeoutRef.current) {
      window.clearTimeout(hardTimeoutRef.current);
      hardTimeoutRef.current = null;
    }
    if (exitTweenRef.current) {
      exitTweenRef.current.kill();
      exitTweenRef.current = null;
    }
    setVisible(false);
  }, []);

  const runExit = useCallback(() => {
    if (exitingRef.current || finishedRef.current) return;
    exitingRef.current = true;
    document.body.style.overflow = '';

    if (frameTimerRef.current) {
      window.clearInterval(frameTimerRef.current);
      frameTimerRef.current = null;
    }
    if (rafIdRef.current) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    if (exitTimerRef.current) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }

    const el = rootRef.current;
    if (!el) {
      completeAndHide();
      return;
    }

    // Fallback in case GSAP onComplete is delayed/skipped (e.g. backgrounded tab)
    exitTimerRef.current = window.setTimeout(
      completeAndHide,
      EXIT_ANIM_S * 1000 + 220
    );

    exitTweenRef.current = gsap.to(el, {
      yPercent: -100,
      duration: EXIT_ANIM_S,
      ease: 'expo.inOut',
      force3D: true,
      overwrite: 'auto',
      onComplete: completeAndHide,
    });
  }, [completeAndHide]);

  useEffect(() => {
    if (!visible) return;

    finishedRef.current = false;
    exitingRef.current = false;
    document.body.style.overflow = 'hidden';

    // Warm image cache asynchronously without blocking the main thread
    const preloadedImages = reelMedia.map((media) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = media.src;
      return img;
    });

    const onKeyDown = (e) => {
      if (e.key === 'Escape') runExit();
    };
    window.addEventListener('keydown', onKeyDown);

    // Advance reel frames gently (~8 React renders total instead of 150+)
    frameTimerRef.current = window.setInterval(() => {
      setFrameState((prev) => ({
        prev: prev.current,
        current: (prev.current + 1) % reelMedia.length,
      }));
    }, FRAME_MS);

    // Update progress bar, counter, status, and ring rotation directly via DOM refs
    // so 60fps progress animation triggers zero React re-renders.
    const start = performance.now();
    let lastPct = -1;
    let lastStatus = '';

    const updateProgressUI = (pct) => {
      const clamped = Math.max(0, Math.min(100, pct));
      const rounded = Math.round(clamped);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamped / 100})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `rotate(${clamped * 2.2}deg)`;
      }
      if (rounded !== lastPct) {
        lastPct = rounded;
        if (percentTextRef.current) {
          percentTextRef.current.textContent = String(rounded);
        }
        if (rootRef.current) {
          rootRef.current.setAttribute(
            'aria-label',
            `Loading Amar Art and Work ${rounded}%`
          );
        }
        const nextStatus = getStatusText(rounded);
        if (nextStatus !== lastStatus && statusTextRef.current) {
          lastStatus = nextStatus;
          statusTextRef.current.textContent = nextStatus;
        }
      }
    };

    updateProgressUI(0);

    const tick = (now) => {
      if (exitingRef.current || finishedRef.current) return;

      const elapsed = now - start;
      const raw = Math.min(1, elapsed / DURATION_MS);
      // Gentle ease-out that keeps moving briskly all the way to 100%
      const eased = 1 - Math.pow(1 - raw, 1.35);
      updateProgressUI(eased * 100);

      if (raw < 1) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        updateProgressUI(100);
        if (frameTimerRef.current) {
          window.clearInterval(frameTimerRef.current);
          frameTimerRef.current = null;
        }
        exitTimerRef.current = window.setTimeout(runExit, EXIT_HOLD_MS);
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);

    // Unconditional safety net so the preloader can never hang in any environment
    hardTimeoutRef.current = window.setTimeout(() => {
      if (frameTimerRef.current) {
        window.clearInterval(frameTimerRef.current);
        frameTimerRef.current = null;
      }
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      updateProgressUI(100);
      runExit();
    }, HARD_TIMEOUT_MS);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (frameTimerRef.current) {
        window.clearInterval(frameTimerRef.current);
        frameTimerRef.current = null;
      }
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
      if (exitTimerRef.current) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (hardTimeoutRef.current) {
        window.clearTimeout(hardTimeoutRef.current);
        hardTimeoutRef.current = null;
      }
      if (exitTweenRef.current) {
        exitTweenRef.current.kill();
        exitTweenRef.current = null;
      }
      preloadedImages.length = 0;
      document.body.style.overflow = '';
    };
  }, [visible, runExit]);

  if (!visible) return null;

  const activeMedia = reelMedia[frameState.current];
  const prevMedia =
    frameState.prev !== null && frameState.prev !== frameState.current
      ? reelMedia[frameState.prev]
      : null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="Loading Amar Art and Work 0%"
      className="fixed inset-0 z-[200] bg-[var(--deep-black)] text-white overflow-hidden select-none will-change-transform"
      style={{ height: '100dvh' }}
    >
      {/* Lightweight background reel: mounts only active & outgoing slide */}
      <div className="absolute inset-0 overflow-hidden">
        {prevMedia && (
          <img
            key={`prev-${frameState.prev}`}
            src={prevMedia.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-200"
            style={{ objectPosition: prevMedia.objectPosition || '50% 35%' }}
          />
        )}
        <img
          key={`cur-${frameState.current}`}
          src={activeMedia.src}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-100 scale-[1.03] transition-transform duration-500 ease-out"
          style={{ objectPosition: activeMedia.objectPosition || '50% 35%' }}
        />

        {/* Deep burgundy & crimson editorial scrim keeping foreground razor-sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(56,8,20,0.78) 0%, rgba(22,4,8,0.5) 42%, rgba(91,12,31,0.74) 78%, rgba(22,4,8,0.95) 100%)',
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
        className="relative z-10 h-full w-full flex flex-col justify-between overflow-hidden"
        style={{
          borderLeft: 'var(--gutter) solid var(--burgundy)',
          borderRight: 'var(--gutter) solid var(--burgundy)',
          paddingInline: 'var(--pad-x)',
          paddingTop: 'max(0.9rem, min(2.4rem, 3.2dvh))',
          paddingBottom:
            'max(1.1rem, calc(env(safe-area-inset-bottom, 0px) + min(1.8rem, 3dvh)))',
        }}
      >
        {/* Top bar: brand logo left, Skip button right */}
        <div className="shrink-0 flex items-start justify-between gap-4 border-b border-[rgba(255,255,255,0.18)] pb-3 sm:pb-4">
          <div className="space-y-1">
            <BrandLogo className="h-[28px] sm:h-[36px] w-auto" />
            <p className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[var(--soft-pink)]">
              {company.tagline} · {company.location}
            </p>
          </div>

          <button
            type="button"
            onClick={runExit}
            className="shrink-0 px-3.5 sm:px-4 py-1.5 rounded-full border border-[rgba(255,255,255,0.38)] bg-[rgba(22,4,8,0.42)] text-[11px] uppercase tracking-[0.08em] text-white hover:bg-white hover:text-[var(--burgundy)] transition-colors"
          >
            Skip
          </button>
        </div>

        {/* Center editorial aperture ring — scales dynamically to viewport height & width */}
        <div className="flex-1 min-h-0 flex items-center justify-center pointer-events-none py-2 sm:py-4 overflow-hidden">
          <div
            className="relative flex items-center justify-center aspect-square shrink-0"
            style={{
              width: 'min(360px, 68vw, 44dvh)',
              height: 'min(360px, 68vw, 44dvh)',
            }}
          >
            <div className="absolute inset-0 rounded-full border border-[rgba(243,203,211,0.3)]" />
            <div
              ref={ringRef}
              className="absolute inset-2.5 sm:inset-4 rounded-full border border-dashed border-[rgba(255,255,255,0.36)] will-change-transform"
            />
            {/* Secondary sharp mini-frame mirroring active reel cut */}
            <div className="relative w-[62%] aspect-[4/3] overflow-hidden border border-[rgba(255,255,255,0.65)] shadow-[0_24px_60px_rgba(22,4,8,0.68)] bg-[var(--deep-black)]">
              <img
                src={activeMedia.src}
                alt=""
                decoding="async"
                className="w-full h-full object-cover"
                style={{ objectPosition: activeMedia.objectPosition || '50% 35%' }}
              />
            </div>
          </div>
        </div>

        {/* Bottom bar: live status left, balanced numerical counter right */}
        <div className="shrink-0 flex items-end justify-between gap-4 sm:gap-6 border-t border-[rgba(255,255,255,0.2)] pt-3 sm:pt-4">
          <div className="space-y-1 pb-0.5 min-w-0">
            <p
              ref={statusTextRef}
              className="text-[10px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[var(--soft-pink)] truncate"
            >
              CURATING MOMENTS
            </p>
            <p className="font-display text-[12.5px] sm:text-[14.5px] text-[rgba(255,255,255,0.84)] tabular-nums leading-tight">
              Frame {String(frameState.current + 1).padStart(2, '0')} /{' '}
              {String(reelMedia.length).padStart(2, '0')}
            </p>
          </div>

          <p
            className="shrink-0 font-display font-normal leading-[0.88] tracking-[-0.04em] display-gradient-lr tabular-nums text-right"
            style={{ fontSize: 'clamp(1.95rem, min(4.4vw, 7dvh), 3.6rem)' }}
          >
            <span ref={percentTextRef}>0</span>
            <span className="text-[0.52em] align-top ml-1 text-[var(--soft-pink)]">
              %
            </span>
          </p>
        </div>
      </div>

      {/* GPU-composited bottom progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[rgba(255,255,255,0.16)] overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: 'scaleX(0)',
            background:
              'linear-gradient(90deg, #a41e36 0%, #f3cbd3 60%, #ffffff 100%)',
          }}
        />
      </div>
    </div>
  );
}

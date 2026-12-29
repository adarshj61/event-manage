import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MoveHorizontal, ArrowRight } from 'lucide-react';
import { siteMedia } from '../../data/media';

const MIN_SPLIT = 18;
const MAX_SPLIT = 82;
const KEYBOARD_STEP = 6;
const PRESETS = [
  { label: 'Government', value: 74 },
  { label: '50 / 50', value: 50 },
  { label: 'Cultural', value: 26 },
];

const clamp = (val) => Math.max(MIN_SPLIT, Math.min(MAX_SPLIT, val));

export default function SplitShowcase() {
  const containerRef = useRef(null);
  const handleRef = useRef(null);
  const draggingRef = useRef(false);
  const activePointerIdRef = useRef(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(clamp(pct));
  };

  const startDrag = (e, fromHandle = false) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.stopPropagation();

    if (fromHandle) {
      handleRef.current?.focus({ preventScroll: true });
    }

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported for this event.
    }

    activePointerIdRef.current = e.pointerId;
    draggingRef.current = true;
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const moveDrag = (e) => {
    if (!draggingRef.current || activePointerIdRef.current !== e.pointerId) return;
    updateFromClientX(e.clientX);
  };

  const endDrag = (e) => {
    if (
      activePointerIdRef.current !== null &&
      e?.pointerId !== undefined &&
      activePointerIdRef.current !== e.pointerId
    ) {
      return;
    }

    if (e?.pointerId !== undefined) {
      try {
        if (e.currentTarget?.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors when pointer was already released.
      }
    }

    activePointerIdRef.current = null;
    draggingRef.current = false;
    setDragging(false);
  };

  const handleContainerPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    startDrag(e, false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplit((v) => clamp(v - KEYBOARD_STEP));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplit((v) => clamp(v + KEYBOARD_STEP));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplit(MIN_SPLIT);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplit(MAX_SPLIT);
    }
  };

  return (
    <section
      aria-label="Government and Cultural events comparison"
      className="relative bg-[var(--deep-black)] text-white overflow-hidden"
    >
      {/* Desktop & tablet interactive split screen */}
      <div
        ref={containerRef}
        onPointerDown={handleContainerPointerDown}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        className="relative w-full h-[390px] sm:h-[580px] lg:h-[740px] select-none touch-pan-y overflow-hidden cursor-ew-resize"
      >
        {/* RIGHT BASE PANEL: Cultural Events */}
        <div className="absolute inset-0">
          <img
            src={siteMedia.cultural06.src}
            alt={siteMedia.cultural06.alt}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
            style={{ objectPosition: siteMedia.cultural06.objectPosition || '50% 35%' }}
            loading="lazy"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,4,8,0.72) 0%, rgba(164,30,54,0.38) 48%, rgba(22,4,8,0.9) 100%)',
            }}
          />
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14 items-end text-right pointer-events-none">
            <div className="max-w-[165px] sm:max-w-sm space-y-1.5 sm:space-y-2.5 border-t border-[rgba(255,255,255,0.28)] pt-2.5 sm:pt-4">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
                Festivals &amp; Performances
              </p>
              <p className="hidden sm:block text-[13.5px] sm:text-[15.5px] leading-[1.52] text-[rgba(255,255,255,0.92)]">
                Cultural programmes, festivals, live stage performances, musical concerts, lighting direction and backstage production.
              </p>
            </div>
            <div className="max-w-lg space-y-2 sm:space-y-3.5">
              <h3
                className="font-display uppercase font-normal leading-[0.88] tracking-[-0.04em] display-gradient-lr"
                style={{ fontSize: 'clamp(1.65rem, 5.4vw, 5.8rem)' }}
              >
                CULTURAL
                <br />
                EVENTS
              </h3>
              <Link
                to="/services/cultural-events"
                className="pointer-events-auto link-underline text-[12px] sm:text-[14px] text-[var(--white)] hover:text-[var(--soft-pink)]"
              >
                <span className="sm:hidden">Explore Cultural</span>
                <span className="hidden sm:inline">Explore Cultural Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* LEFT CLIPPED PANEL: Government Events */}
        <div
          className="absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: `inset(0 ${100 - split}% 0 0)`,
            transition: dragging ? 'none' : 'clip-path 0.35s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <img
            src={siteMedia.govEvent02.src}
            alt={siteMedia.govEvent02.alt}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
            style={{ objectPosition: siteMedia.govEvent02.objectPosition || '50% 45%' }}
            loading="lazy"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(56,8,20,0.74) 0%, rgba(91,12,31,0.46) 48%, rgba(22,4,8,0.9) 100%)',
            }}
          />
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-10 lg:p-14 items-start text-left pointer-events-none">
            <div className="max-w-[165px] sm:max-w-sm space-y-1.5 sm:space-y-2.5 border-t border-[rgba(255,255,255,0.28)] pt-2.5 sm:pt-4">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
                Official &amp; Public Events
              </p>
              <p className="hidden sm:block text-[13.5px] sm:text-[15.5px] leading-[1.52] text-[rgba(255,255,255,0.92)]">
                Government ceremonies, official functions, conferences and public events across Bihar, supported by protocol-aware planning, production and on-ground coordination.
              </p>
            </div>
            <div className="max-w-lg space-y-2 sm:space-y-3.5">
              <h3
                className="font-display uppercase font-normal leading-[0.88] tracking-[-0.04em] display-gradient-lr"
                style={{ fontSize: 'clamp(1.65rem, 5.4vw, 5.8rem)' }}
              >
                GOVERNMENT
                <br />
                EVENTS
              </h3>
              <Link
                to="/government-events"
                className="pointer-events-auto link-underline text-[12px] sm:text-[14px] text-[var(--white)] hover:text-[var(--soft-pink)]"
              >
                <span className="sm:hidden">Explore Govt</span>
                <span className="hidden sm:inline">Explore Government Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Thin vertical divider & draggable circular handle */}
        <div
          className="absolute top-0 bottom-0 z-20 w-px bg-[rgba(255,255,255,0.65)] pointer-events-none will-change-[left]"
          style={{
            left: `${split}%`,
            transition: dragging ? 'none' : 'left 0.35s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <button
            ref={handleRef}
            type="button"
            role="slider"
            aria-label="Adjust split between Government Events and Cultural Events"
            aria-valuemin={MIN_SPLIT}
            aria-valuemax={MAX_SPLIT}
            aria-valuenow={Math.round(split)}
            onKeyDown={handleKeyDown}
            onPointerDown={(e) => startDrag(e, true)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onLostPointerCapture={endDrag}
            className={`pointer-events-auto touch-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-[rgba(255,255,255,0.72)] text-white flex items-center justify-center transition-colors cursor-ew-resize ${
              dragging ? 'bg-[var(--crimson)] scale-95' : 'bg-[var(--deep-black)] hover:bg-[var(--crimson)]'
            }`}
          >
            <MoveHorizontal className="w-5 h-5 pointer-events-none" />
          </button>
        </div>
      </div>

      {/* Interactive control bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-10 lg:px-14 py-3.5 bg-[var(--deep-black)] border-t border-[rgba(255,255,255,0.12)] text-[11.5px] text-[rgba(255,255,255,0.72)]">
        <span>Drag handle or use arrow keys to explore Government &amp; Cultural event capabilities across Bihar.</span>
        <div className="flex items-center gap-2">
          {PRESETS.map((preset) => {
            const isActive = Math.round(split) === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSplit(preset.value)}
                className={`px-3 py-1 rounded-full border transition-colors ${
                  isActive
                    ? 'border-[var(--soft-pink)] text-[var(--soft-pink)] bg-[rgba(164,30,54,0.22)]'
                    : 'border-[rgba(255,255,255,0.24)] hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

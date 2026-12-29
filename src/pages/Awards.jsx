import { useEffect, useState } from 'react';
import { Award, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { awardsList } from '../data/trust';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';

export default function Awards() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentMeta(
    'Awards & Recognition — Amar Art and Work',
    'Moments of institutional felicitation and appreciation presented to Amar Art and Work across Bihar.'
  );

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % awardsList.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + awardsList.length) % awardsList.length);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <>
      <PageHero
        eyebrow="AWARDS & RECOGNITION"
        titleLines={['AWARDS &', 'RECOGNITION.']}
        subtitle="Moments of recognition and institutional appreciation presented to Amar Art and Work across events and exhibitions in Bihar."
        image={{ ...siteMedia.award03, objectPosition: '50% 30%' }}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Awards & Recognition' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
      />

      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-16 sm:py-24 lg:py-28 section-pad">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {awardsList.map((item, idx) => (
            <article
              key={item.id}
              className="border border-[rgba(25,8,12,0.16)] bg-white p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-[32px] leading-none text-[var(--burgundy)]">
                    {item.number}
                  </span>
                  <Award className="w-6 h-6 text-[var(--burgundy)] opacity-70" />
                </div>

                {/* Clickable recognition photograph in natural color */}
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open recognition photograph ${item.number} in full view`}
                  className="group relative block w-full aspect-[4/3] overflow-hidden bg-[var(--deep-black)] border border-[rgba(25,8,12,0.16)]"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    style={{ objectPosition: item.objectPosition || '50% 25%' }}
                    loading="lazy"
                  />
                </button>

                <div className="space-y-2.5">
                  <h2 className="font-display text-[23px] leading-[1.16] text-[var(--ink-dark)]">
                    {item.title}
                  </h2>
                  <p className="text-[13.5px] text-[var(--burgundy)]">
                    {item.issuer} · {item.region}
                  </p>
                  <p className="text-[14.5px] leading-[1.58] text-[var(--ink-muted)]">
                    {item.note}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-[rgba(25,8,12,0.16)] flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[var(--ink-muted)]">
            Click any photograph to view it full screen.
          </p>
          <Button to="/contact" variant="dark" showArrow>
            Request a Proposal
          </Button>
        </div>
      </section>

      {/* Keyboard-accessible lightbox */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Recognition photo preview"
          className="fixed inset-0 z-[120] bg-[rgba(22,4,8,0.96)] text-white flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-4xl w-full space-y-4">
            <div className="flex items-center justify-center">
              <img
                src={awardsList[lightboxIdx].image.src}
                alt={awardsList[lightboxIdx].image.alt}
                className="max-h-[75vh] w-auto object-contain border border-[rgba(255,255,255,0.2)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-[var(--soft-pink)]">
                {awardsList[lightboxIdx].title} — {awardsList[lightboxIdx].issuer}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (i) => (i - 1 + awardsList.length) % awardsList.length
                    )
                  }
                  aria-label="Previous recognition photo"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[13px] font-display">
                  {lightboxIdx + 1} / {awardsList.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i + 1) % awardsList.length)
                  }
                  aria-label="Next recognition photo"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

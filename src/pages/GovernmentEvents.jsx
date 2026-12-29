import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { governmentCapabilities, processSteps } from '../data/content';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';
import FAQ from '../components/home/FAQ';

const govGallery = [
  siteMedia.govEvent01,
  siteMedia.govEvent02,
  siteMedia.govEvent03,
  siteMedia.govEvent04,
];

const govFaqs = [
  {
    q: 'How does Amar Art and Work support official and institutional protocols?',
    a: 'Amar Art and Work operates as an independent event-management and production partner, delivering protocol-aware venue planning, staging, audio-visual setup, and on-ground coordination aligned with authorised stakeholder instructions.',
  },
  {
    q: 'What types of official and public events can be coordinated?',
    a: 'Government ceremonies, official functions, conferences, inaugurations, awareness programmes and public events across Bihar, with protocol-aware planning and production readiness.',
  },
  {
    q: 'How is documentation and venue handover handled?',
    a: 'Post-event documentation, reporting and structured venue handover are included whenever specified in the agreed project scope.',
  },
];

export default function GovernmentEvents() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentMeta(
    'Government Events — Amar Art and Work | Official & Public Events in Bihar',
    'Protocol-aware planning, production, vendor coordination and event-day supervision for government ceremonies, official functions, conferences and public events across Bihar.'
  );

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % govGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + govGallery.length) % govGallery.length);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  return (
    <>
      <PageHero
        eyebrow="OFFICIAL & PUBLIC EVENTS ACROSS BIHAR"
        titleLines={['GOVERNMENT', 'EVENTS.']}
        subtitle="Formal, protocol-aware planning, production, stakeholder coordination and on-ground execution for official ceremonies, conferences and public programmes across Bihar, India."
        image={siteMedia.govCeremony}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Government Events' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        secondaryCta={{ label: 'All Services', to: '/services' }}
      />

      {/* Independent execution statement */}
      <section className="bg-[var(--dark-wine)] text-white py-6 section-pad border-b border-[rgba(255,255,255,0.14)]">
        <div className="flex flex-wrap items-center justify-between gap-4 text-[13px] text-[var(--soft-pink)]">
          <p className="max-w-3xl">
            Independent event-management and production capabilities tailored for official functions, institutional summits, and civic programmes across Bihar in strict adherence to authorised protocols.
          </p>
          <SectionBadge text="PROTOCOL-AWARE EXECUTION" variant="crimson" />
        </div>
      </section>

      {/* Government Events Photographs Gallery */}
      <section className="bg-[var(--deep-black)] text-white py-16 sm:py-24 section-pad">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div className="space-y-2.5">
            <p className="text-[11.5px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
              Event Photographs
            </p>
            <h2
              className="font-display uppercase font-normal leading-[0.94] display-gradient"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.8rem)' }}
            >
              GOVERNMENT EVENTS GALLERY
            </h2>
          </div>
          <span className="text-[12px] text-[rgba(255,255,255,0.68)]">
            Click any photo to view full screen
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {govGallery.map((media, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Open ${media.label} in lightbox`}
              className="group relative aspect-[16/10] overflow-hidden bg-[var(--dark-wine)] border border-[rgba(255,255,255,0.18)] text-left"
            >
              <img
                src={media.src}
                alt={media.alt}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Complete 16 Operational Capabilities */}
      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-20 sm:py-28 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)]">
              Operational Scope
            </p>
            <h2
              className="font-display uppercase font-normal leading-[0.94]"
              style={{ fontSize: 'clamp(2.2rem, 4.2vw, 4.4rem)' }}
            >
              SIXTEEN CORE CAPABILITIES
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-[var(--ink-muted)]">
              Every official or public event is structured around clear communication lines, agreed permissions responsibility, technical readiness and disciplined event-day supervision.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="duotone-wrap relative aspect-[16/10] border border-[rgba(25,8,12,0.16)]">
              <img
                src={siteMedia.govEvent04.src}
                alt={siteMedia.govEvent04.alt}
                className="w-full h-full object-cover img-duotone"
                style={{ objectPosition: siteMedia.govEvent04.objectPosition || '50% 30%' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(25,8,12,0.16)]">
          {governmentCapabilities.map((cap, idx) => (
            <div
              key={cap}
              className="py-6 pr-6 border-b border-[rgba(25,8,12,0.14)] flex items-start gap-3"
            >
              <span className="font-display text-[13px] text-[var(--burgundy)] pt-0.5 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-[15px] leading-[1.45] text-[var(--ink-dark)]">
                {cap}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Four-stage execution workflow */}
      <section className="bg-[var(--burgundy)] text-white py-20 sm:py-24 section-pad">
        <h2
          className="font-display uppercase font-normal leading-[0.94] display-gradient mb-12"
          style={{ fontSize: 'clamp(2.2rem, 4.4vw, 4.6rem)' }}
        >
          EXECUTION WORKFLOW
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(255,255,255,0.2)]">
          {processSteps.map((step, i) => (
            <div
              key={step.number}
              className={`py-8 ${i > 0 ? 'border-t md:border-t-0 lg:border-l lg:pl-7' : ''} md:pr-6 border-[rgba(255,255,255,0.16)]`}
            >
              <span className="font-display text-[36px] text-[var(--soft-pink)]">
                {step.number}
              </span>
              <h3 className="font-display text-[22px] text-white mt-3 mb-2">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[1.58] text-[rgba(255,255,255,0.84)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FAQ items={govFaqs} />

      {/* Keyboard-accessible Gallery Lightbox */}
      {lightboxIdx !== null && govGallery[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Government Events gallery preview"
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

          <div className="max-w-5xl w-full space-y-4">
            <div className="flex items-center justify-center">
              <img
                src={govGallery[lightboxIdx].src}
                alt={govGallery[lightboxIdx].alt}
                className="max-h-[75vh] w-auto object-contain border border-[rgba(255,255,255,0.2)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-[var(--soft-pink)]">
                {govGallery[lightboxIdx].label}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + govGallery.length) % govGallery.length)
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[13px] font-display">
                  {lightboxIdx + 1} / {govGallery.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i + 1) % govGallery.length)
                  }
                  aria-label="Next image"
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

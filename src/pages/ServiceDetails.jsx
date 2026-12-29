import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getServiceBySlug, services } from '../data/services';
import { projects } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';
import FAQ from '../components/home/FAQ';
import NotFound from './NotFound';

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentMeta(
    service
      ? `${service.title} — Amar Art and Work | Bihar`
      : 'Service Not Found — Amar Art and Work',
    service
      ? service.overview
      : 'Requested service page could not be found.'
  );

  useEffect(() => {
    setLightboxIdx(null);
  }, [slug]);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null || !service?.gallery?.length) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % service.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i - 1 + service.gallery.length) % service.gallery.length);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, service]);

  if (!service) return <NotFound />;

  const related = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <>
      <PageHero
        eyebrow={service.heroTag}
        titleLines={[service.uppercaseTitle]}
        subtitle={service.overview}
        image={service.heroNeutral ? null : service.image}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        secondaryCta={{ label: 'All Services', to: '/services' }}
        tone="black"
      />

      {/* Service Photo Gallery */}
      {service.gallery?.length > 0 && (
        <section className="bg-[var(--deep-black)] text-white py-16 sm:py-24 section-pad border-t border-[rgba(255,255,255,0.12)]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5">
              <p className="text-[11.5px] uppercase tracking-[0.1em] text-[var(--soft-pink)]">
                {service.number} · {service.title} Gallery
              </p>
              <h2
                className="font-display uppercase font-normal leading-[0.94] display-gradient"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.8rem)' }}
              >
                {service.uppercaseTitle} PHOTOGRAPHS
              </h2>
            </div>
            <span className="text-[12px] text-[rgba(255,255,255,0.68)]">
              Click any photo to view full screen
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.gallery.map((media, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                aria-label={`Open ${service.title} photo ${idx + 1} in lightbox`}
                className="group relative aspect-[4/3] overflow-hidden bg-[var(--dark-wine)] border border-[rgba(255,255,255,0.18)] text-left"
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
      )}

      {/* Scope & Deliverables */}
      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-20 sm:py-28 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)]">
              Scope of Services
            </p>
            <h2
              className="font-display uppercase font-normal leading-[0.94]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.8rem)' }}
            >
              What is covered
            </h2>
            <ul className="divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)]">
              {service.scopeItems.map((item, idx) => (
                <li
                  key={item}
                  className="py-3.5 flex items-baseline gap-4 text-[15px] text-[var(--ink-dark)]"
                >
                  <span className="font-display text-[12px] text-[var(--burgundy)] w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)]">
              Deliverables
            </p>
            <h2
              className="font-display uppercase font-normal leading-[0.94]"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.8rem)' }}
            >
              Agreed outputs
            </h2>
            <ul className="divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)]">
              {service.deliverables.map((del) => (
                <li key={del} className="py-3.5 text-[15px] text-[var(--ink-muted)]">
                  {del}
                </li>
              ))}
            </ul>
            <p className="text-[12.5px] text-[var(--ink-muted)] pt-2">
              Deliverables and technical production specifications are finalised per brief and project agreement.
            </p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-[var(--burgundy)] text-white py-20 sm:py-24 section-pad">
        <h2
          className="font-display uppercase font-normal leading-[0.94] display-gradient mb-12"
          style={{ fontSize: 'clamp(2.1rem, 4.2vw, 4.4rem)' }}
        >
          HOW WE DELIVER {service.uppercaseTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(255,255,255,0.2)]">
          {service.process.map((step, i) => (
            <div
              key={step.step}
              className={`py-8 ${i > 0 ? 'border-t md:border-t-0 lg:border-l lg:pl-7' : ''} md:pr-6 border-[rgba(255,255,255,0.16)]`}
            >
              <span className="font-display text-[36px] text-[var(--soft-pink)]">
                {step.step}
              </span>
              <h3 className="font-display text-[21px] text-white mt-4 mb-2">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[1.58] text-[rgba(255,255,255,0.82)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Portfolio */}
      {related.length > 0 && (
        <section className="bg-[var(--deep-black)] text-white py-20 sm:py-24 section-pad">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="space-y-2.5">
              <SectionBadge text="PORTFOLIO SHOWCASE" variant="crimson" />
              <h2 className="font-display uppercase text-[clamp(2rem,4vw,3.8rem)] leading-[0.95]">
                RELATED WORK
              </h2>
            </div>
            <Link to="/our-work" className="link-underline text-[var(--soft-pink)]">
              <span>View All Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((proj) => (
              <Link
                key={proj.slug}
                to={`/our-work/${proj.slug}`}
                className="group block space-y-3"
              >
                <div className="duotone-wrap relative aspect-[4/3] border border-[rgba(255,255,255,0.16)]">
                  {proj.image ? (
                    <img
                      src={proj.image.src}
                      alt={proj.image.alt}
                      className="w-full h-full object-cover img-duotone group-hover:scale-105"
                      style={proj.image.objectPosition ? { objectPosition: proj.image.objectPosition } : undefined}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[var(--burgundy)] via-[var(--dark-wine)] to-[var(--deep-black)] flex items-center justify-center p-4">
                      <span className="font-display text-[11px] uppercase tracking-[0.12em] text-[var(--soft-pink)]">
                        {proj.neutralLabel || proj.category}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--soft-pink)]">
                  {proj.category}
                </p>
                <h3 className="font-display text-[20px] text-white group-hover:text-[var(--soft-pink)] transition-colors">
                  {proj.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Other services quick links */}
      <section className="bg-[var(--dark-wine)] text-white py-12 section-pad border-t border-[rgba(255,255,255,0.14)]">
        <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-4">
          Other Service Categories
        </p>
        <div className="flex flex-wrap gap-2.5">
          {services
            .filter((s) => s.slug !== service.slug)
            .map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="px-4 py-2 rounded-full border border-[rgba(255,255,255,0.24)] text-[13px] hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] transition-colors"
              >
                {s.number} · {s.title}
              </Link>
            ))}
        </div>
      </section>

      {service.faqs?.length > 0 && <FAQ items={service.faqs} />}

      {/* Keyboard-accessible Gallery Lightbox */}
      {lightboxIdx !== null && service.gallery?.[lightboxIdx] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Service gallery preview"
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
                src={service.gallery[lightboxIdx].src}
                alt={service.gallery[lightboxIdx].alt}
                className="max-h-[75vh] w-auto object-contain border border-[rgba(255,255,255,0.2)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-[var(--soft-pink)]">
                {service.gallery[lightboxIdx].label}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i - 1 + service.gallery.length) % service.gallery.length)
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[13px] font-display">
                  {lightboxIdx + 1} / {service.gallery.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i + 1) % service.gallery.length)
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

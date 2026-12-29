import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { getProjectBySlug } from '../data/projects';
import { getServiceBySlug } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/common/PageHero';
import Button from '../components/common/Button';
import NotFound from './NotFound';

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useDocumentMeta(
    project
      ? `${project.title} — Amar Art and Work`
      : 'Project Not Found — Amar Art and Work',
    project ? project.summary : 'Requested project was not found.'
  );

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxIdx === null || !project) return;
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx(
          (i) => (i - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, project]);

  if (!project) return <NotFound />;

  const relatedService = getServiceBySlug(project.relatedServiceSlug);

  return (
    <>
      <PageHero
        eyebrow={project.category}
        titleLines={[project.title]}
        subtitle={project.summary}
        image={project.image}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/our-work' },
          { label: project.title },
        ]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        tone="black"
      />

      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-20 sm:py-24 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Metadata table */}
          <dl className="lg:col-span-5 divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)] h-fit">
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                Event Category
              </dt>
              <dd className="text-[15px] font-medium text-right">{project.category}</dd>
            </div>
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                Service Region
              </dt>
              <dd className="text-[15px] text-right text-[var(--ink-muted)]">
                {project.location}
              </dd>
            </div>
            <div className="py-4 flex justify-between gap-4">
              <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                Venue Format
              </dt>
              <dd className="text-[15px] text-right text-[var(--ink-muted)]">
                {project.venueFormat}
              </dd>
            </div>
            <div className="py-4 space-y-2">
              <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                Project Scope
              </dt>
              <dd className="text-[15px] text-[var(--ink-muted)] leading-[1.55]">
                {project.scope}
              </dd>
            </div>
            <div className="py-4 space-y-2">
              <dt className="text-[12px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                Key Deliverables
              </dt>
              <dd className="flex flex-wrap gap-2">
                {project.servicesDelivered.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full border border-[rgba(25,8,12,0.22)] text-[12.5px]"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          {/* Clickable Gallery with Accessible Lightbox */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display uppercase text-[28px] sm:text-[34px] leading-[1.02]">
              Project Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.gallery.map((media, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${project.title} photo ${idx + 1} in lightbox`}
                  className={`group relative overflow-hidden bg-[var(--deep-black)] border border-[rgba(25,8,12,0.16)] text-left ${
                    idx === 0 ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            <div className="pt-6 border-t border-[rgba(25,8,12,0.16)] flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/our-work"
                className="link-underline text-[var(--burgundy)]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Our Work</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                {relatedService && (
                  <Button
                    to={`/services/${relatedService.slug}`}
                    variant="outline-dark"
                    size="sm"
                  >
                    Related: {relatedService.title}
                  </Button>
                )}
                <Button to="/contact" variant="dark" size="sm" showArrow>
                  Request a Proposal
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project photo lightbox"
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
            <div className="relative flex items-center justify-center">
              <img
                src={project.gallery[lightboxIdx].src}
                alt={project.gallery[lightboxIdx].alt}
                className="max-h-[72vh] w-auto object-contain border border-[rgba(255,255,255,0.2)]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-[var(--soft-pink)]">
                {project.gallery[lightboxIdx].label}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (i) => (i - 1 + project.gallery.length) % project.gallery.length
                    )
                  }
                  aria-label="Previous image"
                  className="w-10 h-10 rounded-full border border-[rgba(255,255,255,0.34)] flex items-center justify-center hover:bg-white hover:text-[var(--burgundy)]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[13px] font-display">
                  {lightboxIdx + 1} / {project.gallery.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((i) => (i + 1) % project.gallery.length)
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

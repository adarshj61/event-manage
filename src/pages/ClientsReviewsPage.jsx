import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { clientSectors, deliveryHighlights } from '../data/trust';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';

export default function ClientsReviewsPage() {
  useDocumentMeta(
    'Clients & Sectors — Amar Art and Work | Event & Marketing Solutions in Bihar',
    'Industries, institutional sectors, and client delivery standards served by Amar Art and Work across Bihar.'
  );

  return (
    <>
      <PageHero
        eyebrow="SECTORS & DELIVERY STANDARDS"
        titleLines={['CLIENTS &', 'SECTORS.']}
        subtitle="Supporting government bodies, corporate enterprises, exhibition organisers, medical forums, educational institutions, and regional brand campaigns across Bihar."
        image={siteMedia.culturalStage}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Clients & Sectors' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
      />

      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-20 sm:py-28 section-pad">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)] mb-2">
              Who We Work With
            </p>
            <h2 className="font-display uppercase text-[clamp(2rem,3.8vw,3.6rem)] leading-[0.95]">
              SECTORS SERVED ACROSS BIHAR
            </h2>
          </div>
          <SectionBadge text="SIX CORE VERTICALS" variant="light" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-y border-[rgba(25,8,12,0.16)] mb-20">
          {clientSectors.map((sector) => (
            <div
              key={sector.id}
              className="py-10 px-4 flex flex-col items-center justify-center text-center border-r border-b lg:border-b-0 border-[rgba(25,8,12,0.12)] last:border-r-0"
            >
              <span className="font-display text-[14px] tracking-[0.04em] text-[var(--ink-dark)]">
                {sector.name}
              </span>
              <span className="text-[10.5px] uppercase tracking-[0.06em] text-[var(--burgundy)] mt-1.5">
                {sector.sub}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)] mb-2">
              Our Commitments
            </p>
            <h2 className="font-display uppercase text-[clamp(2rem,3.8vw,3.6rem)] leading-[0.95]">
              CLIENT DELIVERY STANDARDS
            </h2>
          </div>
          <SectionBadge text="END-TO-END ACCOUNTABILITY" variant="light" />
        </div>

        <div className="divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)]">
          {deliveryHighlights.map((item) => (
            <article key={item.id} className="py-10 space-y-5">
              <SectionBadge text={item.pillar} variant="light" />
              <blockquote
                className="font-display font-normal leading-[1.24] text-[var(--ink-dark)] max-w-4xl"
                style={{ fontSize: 'clamp(1.3rem, 2.3vw, 2rem)' }}
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px] text-[var(--ink-muted)]">
                <span>{item.division}</span>
                <span className="text-[var(--burgundy)]">{item.region}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

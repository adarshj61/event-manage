import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { services } from '../data/services';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';

export default function Services() {
  useDocumentMeta(
    'Services — Amar Art and Work | 360° Event & Marketing Solutions in Bihar',
    'Explore all nine service categories: Corporate Events, Government Events, Advertising, Exhibition, Celebrity Management, Election Campaign, Healthcare Marketing, Inauguration Ceremony and Cultural Events across Bihar.'
  );

  return (
    <>
      <PageHero
        eyebrow="ONE PARTNER · NINE SERVICES"
        titleLines={['OUR', 'SERVICES.']}
        subtitle="Integrated corporate and government event execution, advertising, exhibitions, celebrity management, campaign logistics, healthcare marketing, inauguration ceremonies and cultural events across Bihar, India."
        image={siteMedia.splitCorporate}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        tone="black"
      />

      <section className="bg-[var(--deep-black)] text-white py-16 sm:py-24 section-pad">
        <div className="divide-y divide-[rgba(255,255,255,0.14)] border-t border-[rgba(255,255,255,0.14)]">
          {services.map((srv) => (
            <article
              key={srv.slug}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="lg:col-span-5">
                <Link
                  to={`/services/${srv.slug}`}
                  className="duotone-wrap block relative aspect-[4/3] border border-[rgba(255,255,255,0.16)]"
                >
                  <img
                    src={srv.image.src}
                    alt={srv.image.alt}
                    className="w-full h-full object-cover img-duotone hover:scale-105"
                    style={srv.image.objectPosition ? { objectPosition: srv.image.objectPosition } : undefined}
                    loading="lazy"
                  />
                </Link>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <span className="font-display text-[12px] uppercase tracking-[0.12em] text-[var(--soft-pink)]">
                  {srv.number} · {srv.heroTag}
                </span>
                <h2
                  className="font-display uppercase font-normal leading-[0.94] tracking-[-0.035em]"
                  style={{ fontSize: 'clamp(2.2rem, 4.4vw, 4.4rem)' }}
                >
                  <Link
                    to={`/services/${srv.slug}`}
                    className="hover:text-[var(--soft-pink)] transition-colors"
                  >
                    {srv.uppercaseTitle}
                  </Link>
                </h2>
                <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[rgba(255,255,255,0.8)] max-w-2xl">
                  {srv.overview}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2 text-[13.5px] text-[rgba(255,255,255,0.78)]">
                  {srv.deliverables.slice(0, 4).map((del) => (
                    <li
                      key={del}
                      className="pb-2 border-b border-[rgba(255,255,255,0.1)]"
                    >
                      {del}
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <Link
                    to={`/services/${srv.slug}`}
                    className="link-underline text-[var(--soft-pink)] hover:text-white"
                  >
                    <span>Explore {srv.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="pt-8 text-[12.5px] text-[rgba(255,255,255,0.65)]">
          All nine service categories can be commissioned individually or combined into a single coordinated event brief across Bihar.
        </p>
      </section>
    </>
  );
}

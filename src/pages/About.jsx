import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { company } from '../data/company';
import { siteMedia } from '../data/media';
import { teamProfiles, awardsList } from '../data/trust';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';
import Button from '../components/common/Button';

export default function About() {
  useDocumentMeta(
    'About Us — Amar Art and Work | Event & Marketing Solutions in Bihar',
    'Learn about Amar Art and Work, a Bihar-based 360° event and marketing solutions company serving locations across Bihar, India.'
  );

  return (
    <>
      <PageHero
        eyebrow="ABOUT AMAR ART AND WORK"
        titleLines={['PLANNING &', 'EXECUTION', 'ACROSS BIHAR.']}
        subtitle="Amar Art and Work is a Bihar-based 360° Event & Marketing Solutions company bringing together event planning, production, coordination, promotion and on-ground execution across Bihar."
        image={siteMedia.culturalStage}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        secondaryCta={{ label: 'Explore Services', to: '/services' }}
      />

      {/* Company Positioning — off-white editorial */}
      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-20 sm:py-28 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--burgundy)] mb-3">
              Company Positioning
            </p>
            <h2
              className="font-display uppercase font-normal leading-[0.94] tracking-[-0.035em]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 4.2rem)' }}
            >
              One coordinated partner from brief to handover.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[16px] sm:text-[17.5px] leading-[1.64] text-[var(--ink-muted)]">
            <p>
              Whether preparing an official government function, corporate conference, trade exhibition, cultural programme or multi-location campaign, Amar Art and Work structures work around clarity of scope, vendor alignment and on-ground readiness.
            </p>
            <p>
              Our team works across all districts of Bihar, supporting corporate organisations, public institutions, cultural programmes, and regional campaigns from initial planning through event-day handover.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[rgba(25,8,12,0.16)]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                  Base Location
                </p>
                <p className="font-display text-[22px] text-[var(--ink-dark)] mt-1">
                  {company.location}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                  Service Coverage
                </p>
                <p className="font-display text-[22px] text-[var(--ink-dark)] mt-1">
                  {company.serviceArea}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Approach & Values */}
      <section className="bg-[var(--deep-black)] text-white py-20 sm:py-28 section-pad">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <h2
            className="font-display uppercase font-normal leading-[0.92] tracking-[-0.035em] display-gradient"
            style={{ fontSize: 'clamp(2.3rem, 5vw, 5.4rem)' }}
          >
            WORKING APPROACH
          </h2>
          <p className="text-[15.5px] text-[rgba(255,255,255,0.78)] max-w-md">
            Four disciplined stages guiding every assignment across Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(255,255,255,0.16)]">
          {company.values.map((val, idx) => (
            <div
              key={val.number}
              className={`py-9 ${idx > 0 ? 'border-t md:border-t-0 lg:border-l lg:pl-7' : ''} md:pr-6 border-[rgba(255,255,255,0.14)]`}
            >
              <span className="font-display text-[44px] leading-none text-[var(--soft-pink)]">
                {val.number}
              </span>
              <h3 className="font-display text-[22px] text-white mt-5 mb-2.5">
                {val.title}
              </h3>
              <p className="text-[14.5px] leading-[1.58] text-[rgba(255,255,255,0.78)]">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team & Awards Overview */}
      <section className="bg-[var(--burgundy)] text-white py-20 sm:py-28 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div className="space-y-6 pb-10 lg:pb-0 border-b lg:border-b-0 lg:border-r border-[rgba(255,255,255,0.18)] lg:pr-12">
            <SectionBadge text="LEADERSHIP & TEAM" variant="crimson" />
            <h2 className="font-display uppercase text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.95]">
              OUR TEAM
            </h2>
            <div className="flex items-center gap-3">
              {teamProfiles.map((member, idx) => (
                <div
                  key={member.id}
                  className={`w-20 h-20 overflow-hidden bg-[var(--deep-black)] border border-[rgba(255,255,255,0.28)] ${
                    idx === 0 ? 'rounded-full' : ''
                  }`}
                >
                  <img
                    src={member.image.src}
                    alt={member.image.alt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: member.objectPosition || '50% 18%' }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <p className="text-[15px] leading-[1.6] text-[rgba(255,255,255,0.82)]">
              Experienced leadership overseeing creative direction, event operations, production coordination, and regional campaigns across Bihar.
            </p>
            <Link to="/team" className="link-underline text-[var(--soft-pink)]">
              <span>Meet Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-6">
            <SectionBadge text="HONOURS & FELICITATIONS" variant="crimson" />
            <h2 className="font-display uppercase text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.95]">
              AWARDS &amp; RECOGNITION
            </h2>
            <div className="grid grid-cols-3 gap-3 max-w-sm">
              {awardsList.map((item) => (
                <div
                  key={item.id}
                  className="aspect-[4/3] overflow-hidden bg-[var(--deep-black)] border border-[rgba(255,255,255,0.28)]"
                >
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: item.objectPosition || '50% 25%' }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <p className="text-[15px] leading-[1.6] text-[rgba(255,255,255,0.82)]">
              Moments of institutional appreciation and cultural recognition received across Bihar, including the Bihar Medical Expo Award of Appreciation.
            </p>
            <Link to="/awards" className="link-underline text-[var(--soft-pink)]">
              <span>View Recognition</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-[rgba(255,255,255,0.18)] flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[rgba(255,255,255,0.82)]">
            {company.serviceAreaNote}
          </p>
          <Button to="/contact" variant="primary" showArrow>
            Request a Proposal
          </Button>
        </div>
      </section>
    </>
  );
}

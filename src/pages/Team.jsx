import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { teamProfiles } from '../data/trust';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';
import Button from '../components/common/Button';

export default function Team() {
  useDocumentMeta(
    'Our Team — Amar Art and Work | Leadership & Operations',
    'Meet the leadership, operations, production coordination and campaign team behind Amar Art and Work across Bihar.'
  );

  return (
    <>
      <PageHero
        eyebrow="LEADERSHIP & TEAM"
        titleLines={['THE PEOPLE', 'BEHIND THE', 'WORK.']}
        subtitle="Leadership, operations, technical production coordination, and client campaign execution across Bihar."
        image={siteMedia.cultural09}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Team' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
      />

      <section className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-16 sm:py-24 lg:py-28 section-pad">
        <div className="mb-12 p-5 border border-[rgba(91,12,31,0.22)] bg-white flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14.5px] text-[var(--ink-muted)] max-w-2xl">
            Core leadership guiding strategic client relationships, venue coordination, live stage production, and multi-district campaigns across Bihar.
          </p>
          <SectionBadge text="BIHAR OPERATIONS TEAM" variant="light" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
          {teamProfiles.map((member, idx) => (
            <article
              key={member.id}
              className="flex flex-col gap-5 pb-8 border-b border-[rgba(25,8,12,0.16)]"
            >
              <div
                className={`relative overflow-hidden bg-[var(--deep-black)] aspect-square w-full max-w-[380px] border border-[rgba(25,8,12,0.14)] ${
                  idx === 0 ? 'rounded-full' : ''
                }`}
              >
                <img
                  src={member.image.src}
                  alt={member.image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  style={{ objectPosition: member.objectPosition || '50% 18%' }}
                  loading="lazy"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-[13px] text-[var(--burgundy)]">
                    {member.number} · {member.department}
                  </span>
                </div>
                <h2 className="font-display text-[24px] sm:text-[29px] leading-[1.14] text-[var(--ink-dark)]">
                  {member.roleTitle}
                </h2>
                <p className="text-[15px] leading-[1.6] text-[var(--ink-muted)] max-w-lg">
                  {member.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[var(--ink-muted)]">
            Looking to discuss an event requirement directly with the team?
          </p>
          <Button to="/contact" variant="dark" showArrow>
            Request a Proposal
          </Button>
        </div>
      </section>
    </>
  );
}

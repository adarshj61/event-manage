import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { company } from '../../data/company';
import { teamProfiles, awardsList } from '../../data/trust';
import { siteMedia } from '../../data/media';

gsap.registerPlugin(ScrollTrigger);

const storyTabs = [
  { id: 0, label: '01 About' },
  { id: 1, label: '02 Team' },
  { id: 2, label: '03 Awards' },
];

export default function CompanyStory() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const [mobileTab, setMobileTab] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        if (!track) return;
        const getScrollDistance = () => track.scrollWidth - window.innerWidth + 32;
        gsap.to(track, {
          x: () => -Math.max(0, getScrollDistance()),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: () => `+=${Math.max(1200, getScrollDistance())}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section
      ref={wrapperRef}
      aria-label="About Us, Team, and Awards"
      className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] overflow-hidden"
    >
      {/* Mobile tabbed switcher */}
      <div className="lg:hidden py-12 section-pad space-y-6">
        <div
          className="grid grid-cols-3 gap-1.5 p-1 rounded-full border border-[rgba(25,8,12,0.18)] bg-white"
          role="tablist"
          aria-label="Company story panels"
        >
          {storyTabs.map((t) => {
            const active = mobileTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(t.id)}
                className={`py-2 px-2 rounded-full text-[12px] font-medium transition-all ${
                  active
                    ? 'bg-[var(--burgundy)] text-white'
                    : 'text-[var(--ink-dark)]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {mobileTab === 0 && (
          <div className="space-y-5">
            <h2 className="font-display uppercase font-normal leading-[0.94] tracking-[-0.03em] text-[34px]">
              ABOUT AMAR
              <br />
              ART AND WORK
            </h2>
            <div className="relative aspect-[16/10] mask-chamfer overflow-hidden bg-[var(--deep-black)]">
              <img
                src={siteMedia.culturalStage.src}
                alt={siteMedia.culturalStage.alt}
                className="w-full h-full object-cover"
                style={{ objectPosition: siteMedia.culturalStage.objectPosition || '50% 42%' }}
                loading="lazy"
              />
            </div>
            <p className="text-[14.5px] leading-[1.56] text-[var(--ink-muted)]">
              Amar Art and Work is a Bihar-based 360° Event &amp; Marketing Solutions company bringing together planning, production, coordination and execution across Bihar.
            </p>
            <div className="divide-y divide-[rgba(25,8,12,0.14)] border-y border-[rgba(25,8,12,0.14)] text-[13px]">
              <div className="py-2.5 flex justify-between gap-2">
                <span className="text-[var(--ink-muted)]">Service Area</span>
                <span className="font-medium">{company.serviceArea}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-2">
                <span className="text-[var(--ink-muted)]">Execution Model</span>
                <span className="font-medium text-[var(--burgundy)]">End-to-End Delivery</span>
              </div>
            </div>
            <Link to="/about" className="link-underline text-[var(--burgundy)]">
              <span>More About Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {mobileTab === 1 && (
          <div className="space-y-5">
            <h2 className="font-display uppercase font-normal leading-[0.94] tracking-[-0.03em] text-[34px]">
              THE PEOPLE
              <br />
              BEHIND THE WORK
            </h2>
            <div className="grid grid-cols-2 gap-3.5">
              {teamProfiles.map((member, idx) => (
                <div key={member.id} className="space-y-2.5">
                  <div
                    className={`aspect-square overflow-hidden bg-[var(--deep-black)] border border-[rgba(25,8,12,0.12)] ${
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
                  <p className="text-[10px] uppercase tracking-[0.06em] text-[var(--burgundy)]">
                    {member.department}
                  </p>
                  <p className="text-[12.5px] leading-[1.3] font-medium text-[var(--ink-dark)]">
                    {member.roleTitle}
                  </p>
                </div>
              ))}
            </div>
            <Link to="/team" className="link-underline text-[var(--burgundy)]">
              <span>Meet Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {mobileTab === 2 && (
          <div className="space-y-5">
            <h2 className="font-display uppercase font-normal leading-[0.94] tracking-[-0.03em] text-[34px]">
              AWARDS &amp;
              <br />
              RECOGNITION
            </h2>
            <div className="divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)]">
              {awardsList.map((item) => (
                <div key={item.id} className="py-3.5 flex items-center gap-3.5">
                  <div className="w-24 aspect-[4/3] shrink-0 overflow-hidden bg-[var(--deep-black)] border border-[rgba(25,8,12,0.14)]">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: item.objectPosition || '50% 25%' }}
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-display text-[12px] text-[var(--burgundy)]">{item.number}</span>
                    <h3 className="font-display text-[16.5px] leading-[1.18] text-[var(--ink-dark)]">
                      {item.title}
                    </h3>
                    <p className="text-[11.5px] text-[var(--ink-muted)] mt-0.5 leading-[1.35]">
                      {item.issuer} · {item.region}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/awards" className="link-underline text-[var(--burgundy)]">
              <span>View Recognition</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Desktop horizontal GSAP scroll-pinned panels */}
      <div
        ref={trackRef}
        className="hidden lg:flex lg:flex-row lg:w-max lg:min-h-screen"
      >
        <article className="w-[94vw] xl:w-[92vw] shrink-0 py-20 section-pad flex flex-col justify-between border-r border-[rgba(25,8,12,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[rgba(25,8,12,0.28)] text-[11.5px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
              01 · About Us
            </span>
            <span className="text-[12px] text-[var(--ink-muted)] uppercase tracking-[0.06em]">
              Scroll horizontally to explore panels →
            </span>
          </div>

          <div className="grid grid-cols-12 gap-12 items-center my-auto">
            <div className="col-span-6 space-y-6">
              <h2
                className="font-display uppercase font-normal leading-[0.92] tracking-[-0.035em] text-[var(--ink-dark)]"
                style={{ fontSize: 'clamp(2.5rem, 5.2vw, 5.8rem)' }}
              >
                ABOUT AMAR
                <br />
                ART AND WORK
              </h2>
              <p className="text-[18.5px] leading-[1.6] text-[var(--ink-muted)] max-w-xl">
                Amar Art and Work is a Bihar-based 360° Event &amp; Marketing Solutions company bringing together event planning, production, coordination, promotion and on-ground execution across Bihar.
              </p>

              <div className="divide-y divide-[rgba(25,8,12,0.14)] border-y border-[rgba(25,8,12,0.14)]">
                <div className="py-3.5 flex flex-wrap justify-between gap-2 text-[14px]">
                  <span className="text-[var(--ink-muted)]">Capabilities</span>
                  <span className="font-medium text-[var(--ink-dark)]">
                    Events, Production, Marketing &amp; Execution
                  </span>
                </div>
                <div className="py-3.5 flex flex-wrap justify-between gap-2 text-[14px]">
                  <span className="text-[var(--ink-muted)]">Service Coverage</span>
                  <span className="font-medium text-[var(--ink-dark)]">
                    {company.serviceArea} ({company.location})
                  </span>
                </div>
                <div className="py-3.5 flex flex-wrap justify-between gap-2 text-[14px]">
                  <span className="text-[var(--ink-muted)]">Execution Standard</span>
                  <span className="font-medium text-[var(--burgundy)]">
                    Planning, Production &amp; Handover
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link to="/about" className="link-underline text-[var(--burgundy)] hover:text-[var(--crimson)]">
                  <span>More About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="col-span-6 flex items-center justify-center">
              <div className="relative w-full max-w-[490px] aspect-[4/3]">
                <div className="w-full h-full mask-chamfer overflow-hidden bg-[var(--deep-black)]">
                  <img
                    src={siteMedia.culturalStage.src}
                    alt={siteMedia.culturalStage.alt}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: siteMedia.culturalStage.objectPosition || '50% 42%' }}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="w-[94vw] xl:w-[92vw] shrink-0 py-20 section-pad flex flex-col justify-between border-r border-[rgba(25,8,12,0.12)]">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[rgba(25,8,12,0.28)] text-[11.5px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
              02 · Meet Our Team
            </span>
            <span className="text-[12px] text-[var(--ink-muted)] uppercase tracking-[0.06em]">
              Leadership &amp; Operations
            </span>
          </div>

          <div className="grid grid-cols-12 gap-10 items-center my-auto">
            <div className="col-span-5 space-y-5">
              <h2
                className="font-display uppercase font-normal leading-[0.92] tracking-[-0.035em] text-[var(--ink-dark)]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 5.2rem)' }}
              >
                THE PEOPLE
                <br />
                BEHIND THE
                <br />
                WORK
              </h2>
              <p className="text-[17px] leading-[1.58] text-[var(--ink-muted)] max-w-md">
                Dedicated leadership overseeing strategy, technical stage production, venue logistics, and client campaigns across Bihar.
              </p>
              <Link to="/team" className="link-underline text-[var(--burgundy)] hover:text-[var(--crimson)]">
                <span>Meet Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="col-span-7 grid grid-cols-2 gap-7 items-start">
              {teamProfiles.map((member, idx) => (
                <div key={member.id} className="flex flex-col gap-4 pb-5 border-b border-[rgba(25,8,12,0.16)]">
                  <div
                    className={`relative overflow-hidden bg-[var(--deep-black)] aspect-square w-full max-w-[290px] border border-[rgba(25,8,12,0.14)] ${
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
                  <div>
                    <p className="text-[11.5px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
                      {member.department}
                    </p>
                    <h3 className="font-display text-[20px] leading-[1.2] text-[var(--ink-dark)] mt-1">
                      {member.roleTitle}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="w-[92vw] xl:w-[88vw] shrink-0 py-20 section-pad flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-[rgba(25,8,12,0.28)] text-[11.5px] uppercase tracking-[0.08em] text-[var(--burgundy)]">
              03 · Awards &amp; Recognition
            </span>
            <span className="text-[12px] text-[var(--ink-muted)] uppercase tracking-[0.06em]">
              Institutional &amp; Cultural Honours
            </span>
          </div>

          <div className="grid grid-cols-12 gap-10 items-center my-auto">
            <div className="col-span-5 space-y-5">
              <h2
                className="font-display uppercase font-normal leading-[0.92] tracking-[-0.035em] text-[var(--ink-dark)]"
                style={{ fontSize: 'clamp(2.4rem, 4.8vw, 5.2rem)' }}
              >
                AWARDS &amp;
                <br />
                RECOGNITION
              </h2>
              <p className="text-[17px] leading-[1.58] text-[var(--ink-muted)] max-w-md">
                Moments of institutional felicitation and appreciation recognising Amar Art and Work’s event and exhibition support across Bihar.
              </p>
              <Link to="/awards" className="link-underline text-[var(--burgundy)] hover:text-[var(--crimson)]">
                <span>View Recognition</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="col-span-7 divide-y divide-[rgba(25,8,12,0.16)] border-y border-[rgba(25,8,12,0.16)]">
              {awardsList.map((item) => (
                <div key={item.id} className="py-5 flex items-center justify-between gap-5">
                  <div className="flex items-center gap-5 min-w-0">
                    <div className="w-36 aspect-[4/3] shrink-0 overflow-hidden bg-[var(--deep-black)] border border-[rgba(25,8,12,0.14)]">
                      <img
                        src={item.image.src}
                        alt={item.image.alt}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        style={{ objectPosition: item.objectPosition || '50% 25%' }}
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="font-display text-[13px] text-[var(--burgundy)]">
                        {item.number}
                      </span>
                      <h3 className="font-display text-[22px] leading-[1.15] text-[var(--ink-dark)] mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-[var(--ink-muted)] mt-1">
                        {item.issuer} · {item.region}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

import {
  MapPin,
  Globe2,
  FileText,
  Compass,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { company } from '../data/company';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import SectionBadge from '../components/common/SectionBadge';
import SocialLinks from '../components/common/SocialLinks';
import EnquiryForm from '../components/forms/EnquiryForm';
import FAQ from '../components/home/FAQ';

const nextSteps = [
  {
    step: '01',
    title: 'Requirement Review',
    detail: 'Your category, Bihar location, audience scale, and dates are reviewed against venue and technical scope.',
  },
  {
    step: '02',
    title: 'Production Alignment',
    detail: 'Staging, audio-visual setup, branding, hospitality, and regional logistics are mapped clearly.',
  },
  {
    step: '03',
    title: 'Tailored Quotation',
    detail: 'A structured proposal and quotation are prepared around your confirmed specifications.',
  },
];

export default function Contact() {
  useDocumentMeta(
    'Contact & Request a Proposal — Amar Art and Work | Bihar',
    'Start a conversation and submit your event brief to Amar Art and Work covering locations across Bihar, India.'
  );

  return (
    <>
      <PageHero
        eyebrow="DIRECT PROPOSAL & CONSULTATION DESK"
        titleLines={['START A', 'CONVERSATION.']}
        subtitle="Whether planning a corporate summit, government ceremony, exhibition pavilion, cultural programme, or regional campaign across Bihar, share your vision and let our team structure the execution plan."
        image={siteMedia.cultural04}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        primaryCta={{ label: 'Complete Event Brief', href: '#contact-brief-form' }}
      />

      {/* Modern Balanced Two-Column Contact Workspace */}
      <section
        id="contact-brief-form"
        aria-label="Contact details and proposal form"
        className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-14 sm:py-20 lg:py-28 section-pad"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: Contact Details, Service Coverage & Proposal Workflow */}
          <aside className="lg:col-span-5 min-w-0 lg:sticky lg:top-24 space-y-6">
            {/* Primary Contact & Operations Card */}
            <div className="rounded-2xl bg-[var(--burgundy)] text-white p-6 sm:p-8 space-y-6 shadow-[0_24px_60px_rgba(22,4,8,0.12)]">
              <div className="space-y-2 border-b border-[rgba(255,255,255,0.16)] pb-5">
                <SectionBadge text="OPERATIONS & COORDINATION" variant="crimson" />
                <h2 className="font-display uppercase text-[26px] sm:text-[32px] leading-[0.98] display-gradient-lr pt-1">
                  {company.name}
                </h2>
                <p className="text-[13.5px] leading-[1.55] text-[rgba(255,255,255,0.82)]">
                  {company.tagline} — structured event planning, production, and on-ground execution across Bihar.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <div className="flex items-start gap-3.5 rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.14)] p-4">
                  <div className="w-9 h-9 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
                      Base Location
                    </p>
                    <p className="text-[15px] font-medium text-white mt-0.5">
                      {company.contact.location}
                    </p>
                    <p className="text-[12.5px] text-[rgba(255,255,255,0.74)] mt-0.5">
                      Serving venues, institutions, and brands statewide
                    </p>
                    <a
                      href="https://share.google/DLhr9tIoqSQxBEUsh"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] text-[var(--soft-pink)] hover:text-white underline underline-offset-4 mt-2 transition-colors"
                    >
                      <span>Open Google Maps Listing</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.14)] p-4">
                  <div className="w-9 h-9 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center shrink-0">
                    <Globe2 className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
                      Service Coverage
                    </p>
                    <p className="text-[15px] font-medium text-white mt-0.5">
                      {company.contact.serviceArea}
                    </p>
                    <p className="text-[12.5px] text-[rgba(255,255,255,0.74)] mt-0.5">
                      Full regional deployment across all districts of Bihar
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.14)] p-4">
                  <div className="w-9 h-9 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
                      Enquiry Desk
                    </p>
                    <p className="text-[15px] font-medium text-white mt-0.5">
                      {company.contact.enquiryLabel}
                    </p>
                    <p className="text-[12.5px] text-[rgba(255,255,255,0.74)] mt-0.5">
                      {company.contact.enquiryNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.14)] p-4">
                  <div className="w-9 h-9 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
                      Consultations
                    </p>
                    <p className="text-[15px] font-medium text-white mt-0.5">
                      {company.contact.consultationLabel}
                    </p>
                    <p className="text-[12.5px] text-[rgba(255,255,255,0.74)] mt-0.5">
                      {company.contact.consultationNote}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[rgba(22,4,8,0.28)] border border-[rgba(255,255,255,0.14)] p-4 text-center sm:text-left">
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
                    Social Channels
                  </p>
                  <p className="text-[12.5px] text-[rgba(255,255,255,0.8)] mt-0.5">
                    Follow our latest event showcases
                  </p>
                </div>
                <SocialLinks showLabel className="justify-center sm:justify-end" />
              </div>

              {/* Bihar Coverage Card */}
              <div className="rounded-xl bg-[var(--deep-black)] border border-[rgba(255,255,255,0.14)] p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-[0.09em] text-[var(--soft-pink)] font-medium">
                    Bihar Service Network
                  </span>
                  <span className="text-[11px] text-[rgba(255,255,255,0.65)]">
                    Statewide Reach
                  </span>
                </div>

                <div className="relative aspect-[16/9] rounded-lg border border-[rgba(255,255,255,0.12)] bg-[rgba(56,8,20,0.26)] overflow-hidden flex items-center justify-center p-3">
                  <svg viewBox="0 0 320 200" className="w-full h-full opacity-90" role="img" aria-label="Service coverage across Bihar, India">
                    <path
                      d="M42 120 L66 80 L112 64 L152 46 L208 54 L254 70 L278 98 L262 134 L222 150 L178 164 L124 160 L74 148 Z"
                      fill="rgba(164, 30, 54, 0.38)"
                      stroke="#F3CBD3"
                      strokeWidth="1.5"
                    />
                    <circle cx="156" cy="104" r="24" fill="none" stroke="rgba(243,203,211,0.42)" strokeDasharray="3 4" />
                    <circle cx="156" cy="104" r="52" fill="none" stroke="rgba(243,203,211,0.24)" strokeDasharray="3 5" />
                    <circle cx="156" cy="104" r="80" fill="none" stroke="rgba(243,203,211,0.14)" />
                    <text x="156" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="13" letterSpacing="2" fontFamily="Inter Tight, sans-serif">
                      BIHAR
                    </text>
                  </svg>
                </div>

                <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px] text-[rgba(255,255,255,0.82)]">
                  {company.biharRegions.map((region) => (
                    <li key={region} className="pb-1 border-b border-[rgba(255,255,255,0.08)]">
                      {region}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* What Happens Next Card */}
            <div className="rounded-2xl bg-white border border-[rgba(25,8,12,0.12)] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[var(--burgundy)]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <h3 className="font-display uppercase text-[15px] tracking-[0.04em]">
                  How Your Enquiry Progresses
                </h3>
              </div>
              <div className="divide-y divide-[rgba(25,8,12,0.1)]">
                {nextSteps.map((item) => (
                  <div key={item.step} className="py-3 first:pt-1 last:pb-0 flex items-start gap-3">
                    <span className="font-display text-[13px] font-medium text-[var(--burgundy)] pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <p className="text-[13.5px] font-medium text-[var(--ink-dark)]">
                        {item.title}
                      </p>
                      <p className="text-[12.5px] leading-[1.48] text-[var(--ink-muted)] mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Elevated Proposal Form Card */}
          <div className="lg:col-span-7 min-w-0 rounded-2xl bg-white border border-[rgba(25,8,12,0.12)] p-5 sm:p-9 lg:p-11 shadow-[0_24px_60px_rgba(22,4,8,0.06)]">
            <div className="mb-8 pb-6 border-b border-[rgba(25,8,12,0.12)] space-y-2">
              <SectionBadge text="PROPOSAL REQUEST FORM" variant="light" />
              <h2 className="font-display uppercase text-[28px] sm:text-[36px] leading-[0.98] text-[var(--ink-dark)] pt-1">
                TELL US ABOUT YOUR EVENT
              </h2>
              <p className="text-[14.5px] leading-[1.58] text-[var(--ink-muted)]">
                Complete the brief below with your preferred Bihar location, scale, and required production or marketing verticals.
              </p>
            </div>

            <EnquiryForm variant="light" />
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}

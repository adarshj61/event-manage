import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Globe2,
  FileText,
  Compass,
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { company } from '../../data/company';
import SectionHeading from '../common/SectionHeading';
import SectionBadge from '../common/SectionBadge';
import SocialLinks from '../common/SocialLinks';
import EnquiryForm from '../forms/EnquiryForm';

const proposalStages = [
  {
    code: '01',
    title: 'Brief & District Review',
    detail: 'Scope, event category, dates, and target venue across Bihar are reviewed.',
  },
  {
    code: '02',
    title: 'Technical & Logistics Alignment',
    detail: 'Staging, audio-visual, branding, seating, and regional team deployment are mapped.',
  },
  {
    code: '03',
    title: 'Tailored Scope Quotation',
    detail: 'A bespoke quotation and execution outline are prepared around confirmed requirements.',
  },
];

export default function EnquirySection({ showMap = true, collapseOnMobile = true }) {
  const [mobileFormOpen, setMobileFormOpen] = useState(!collapseOnMobile);

  return (
    <section
      id="enquiry"
      aria-label="Contact and enquiry"
      className="relative bg-[var(--crimson)] text-white py-12 sm:py-24 lg:py-32 section-pad overflow-hidden"
    >
      {/* Atmospheric layered backdrop: radial soft glow, fine architectural grid & orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 14% 12%, rgba(243,203,211,0.14) 0%, rgba(179,34,58,0) 48%), radial-gradient(ellipse at 88% 82%, rgba(22,4,8,0.46) 0%, rgba(22,4,8,0) 58%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-20 w-[520px] sm:w-[980px] h-[520px] sm:h-[980px] opacity-28"
        viewBox="0 0 800 800"
        fill="none"
      >
        <circle cx="480" cy="390" r="145" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        <circle cx="480" cy="390" r="245" stroke="rgba(255,255,255,0.38)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="480" cy="390" r="345" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
        <circle cx="480" cy="390" r="445" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 space-y-8 sm:space-y-12 lg:space-y-14">
        {/* Balanced Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[rgba(255,255,255,0.2)] pb-8 sm:pb-10">
          <div className="space-y-3 sm:space-y-4">
            <SectionBadge text="DIRECT PROPOSAL & COORDINATION" />
            <SectionHeading lines={["LET'S PLAN", 'YOUR NEXT EVENT.']} />
          </div>

          <div className="max-w-md lg:border-l lg:border-[rgba(255,255,255,0.22)] lg:pl-7 space-y-3">
            <p className="text-[14.5px] sm:text-[17.5px] leading-[1.54] text-[rgba(255,255,255,0.92)]">
              Share your requirements for events, advertising, exhibitions, campaigns or marketing support anywhere in Bihar.
            </p>
            <p className="text-[11.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)]">
              All 9 Service Verticals · Tailored Quotations
            </p>
            <SocialLinks showLabel className="justify-center sm:justify-start pt-1" />
          </div>
        </div>

        {/* Contact Info Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          <div className="rounded-xl border border-[rgba(255,255,255,0.22)] hover:border-[rgba(243,203,211,0.45)] transition-colors bg-[rgba(22,4,8,0.26)] p-4 sm:p-5 space-y-2.5">
            <div className="w-8 h-8 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-0.5">
                Base Location
              </p>
              <p className="text-[14.5px] sm:text-[16px] font-medium text-white">{company.contact.location}</p>
              <p className="text-[11.5px] sm:text-[12.5px] text-[rgba(255,255,255,0.76)] mt-0.5">
                Serving organisations statewide
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[rgba(255,255,255,0.22)] hover:border-[rgba(243,203,211,0.45)] transition-colors bg-[rgba(22,4,8,0.26)] p-4 sm:p-5 space-y-2.5">
            <div className="w-8 h-8 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center">
              <Globe2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-0.5">
                Service Coverage
              </p>
              <p className="text-[14.5px] sm:text-[16px] font-medium text-white">{company.contact.serviceArea}</p>
              <p className="text-[11.5px] sm:text-[12.5px] text-[rgba(255,255,255,0.76)] mt-0.5">
                All districts of Bihar
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[rgba(255,255,255,0.22)] hover:border-[rgba(243,203,211,0.45)] transition-colors bg-[rgba(22,4,8,0.26)] p-4 sm:p-5 space-y-2.5">
            <div className="w-8 h-8 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-0.5">
                Enquiry Desk
              </p>
              <p className="text-[14.5px] sm:text-[16px] font-medium text-white">{company.contact.enquiryLabel}</p>
              <p className="text-[11.5px] sm:text-[12.5px] text-[rgba(255,255,255,0.76)] mt-0.5">
                {company.contact.enquiryNote}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[rgba(255,255,255,0.22)] hover:border-[rgba(243,203,211,0.45)] transition-colors bg-[rgba(22,4,8,0.26)] p-4 sm:p-5 space-y-2.5">
            <div className="w-8 h-8 rounded-full bg-[rgba(243,203,211,0.14)] text-[var(--soft-pink)] flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-0.5">
                Consultation
              </p>
              <p className="text-[14.5px] sm:text-[16px] font-medium text-white">{company.contact.consultationLabel}</p>
              <p className="text-[11.5px] sm:text-[12.5px] text-[rgba(255,255,255,0.76)] mt-0.5">
                {company.contact.consultationNote}
              </p>
            </div>
          </div>
        </div>

        {/* Mobile drawer toggle */}
        {collapseOnMobile && (
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileFormOpen((v) => !v)}
              aria-expanded={mobileFormOpen}
              className="w-full py-3.5 px-6 rounded-full bg-white text-[var(--burgundy)] font-medium text-[14px] flex items-center justify-center gap-2"
            >
              <span>{mobileFormOpen ? 'Hide Proposal Enquiry Form' : 'Open Proposal Enquiry Form'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileFormOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        )}

        {/* Form + Bihar Service Network Composition */}
        <div
          className={`${
            mobileFormOpen ? 'grid' : 'hidden md:grid'
          } grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start`}
        >
          <div
            className={`${
              showMap ? 'lg:col-span-8' : 'lg:col-span-12'
            } min-w-0 rounded-2xl border border-[rgba(255,255,255,0.24)] bg-[rgba(22,4,8,0.28)] p-5 sm:p-8 lg:p-9 shadow-[0_24px_60px_rgba(12,2,4,0.26)]`}
          >
            <EnquiryForm variant="crimson" />
          </div>

          {showMap && (
            <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-24 space-y-5">
              {/* Preserved Bihar Service Network Map Card */}
              <div className="rounded-2xl border border-[rgba(255,255,255,0.28)] bg-[rgba(22,4,8,0.4)] p-5 sm:p-6 space-y-5 shadow-[0_20px_50px_rgba(12,2,4,0.24)]">
                <SectionBadge text="BIHAR SERVICE NETWORK" />

                <div className="relative aspect-[4/3] rounded-xl border border-[rgba(255,255,255,0.18)] bg-[var(--deep-black)] overflow-hidden flex items-center justify-center p-4">
                  <svg viewBox="0 0 320 220" className="w-full h-full opacity-90" role="img" aria-label="Service coverage across Bihar, India">
                    <path
                      d="M42 128 L66 88 L112 72 L152 54 L208 62 L254 78 L278 106 L262 142 L222 158 L178 172 L124 168 L74 156 Z"
                      fill="rgba(164, 30, 54, 0.36)"
                      stroke="#F3CBD3"
                      strokeWidth="1.5"
                    />
                    <circle cx="156" cy="112" r="24" fill="none" stroke="rgba(243,203,211,0.4)" strokeDasharray="3 4" />
                    <circle cx="156" cy="112" r="54" fill="none" stroke="rgba(243,203,211,0.24)" strokeDasharray="3 5" />
                    <circle cx="156" cy="112" r="82" fill="none" stroke="rgba(243,203,211,0.14)" />
                    <text x="156" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="13" letterSpacing="2" fontFamily="Inter Tight, sans-serif">
                      BIHAR
                    </text>
                  </svg>
                  <span className="absolute bottom-2.5 left-3 right-3 text-center text-[10px] uppercase tracking-[0.07em] text-[var(--soft-pink)]">
                    Serving districts across Bihar, India
                  </span>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-[0.08em] text-[var(--soft-pink)] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Regions Covered Across Bihar</span>
                  </p>
                  <ul className="grid grid-cols-2 lg:grid-cols-1 gap-x-4 gap-y-1.5 text-[12px] sm:text-[13px] text-[rgba(255,255,255,0.86)]">
                    {company.biharRegions.map((region) => (
                      <li key={region} className="pb-1.5 border-b border-[rgba(255,255,255,0.1)] last:border-b-0">
                        {region}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Supporting Coordination Workflow Companion Card */}
              <div className="rounded-2xl border border-[rgba(255,255,255,0.22)] bg-[rgba(22,4,8,0.28)] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-[rgba(255,255,255,0.14)] pb-3">
                  <div className="flex items-center gap-2 text-[var(--soft-pink)]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <h3 className="font-display uppercase text-[14px] tracking-[0.05em] text-white">
                      Proposal Workflow
                    </h3>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.06em] text-[var(--soft-pink)] hover:text-white transition-colors"
                  >
                    <span>Contact Desk</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="divide-y divide-[rgba(255,255,255,0.1)]">
                  {proposalStages.map((stage) => (
                    <div key={stage.code} className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-3">
                      <span className="font-display text-[12px] text-[var(--soft-pink)] pt-0.5 shrink-0">
                        {stage.code}
                      </span>
                      <div>
                        <p className="text-[13px] font-medium text-white">
                          {stage.title}
                        </p>
                        <p className="text-[12px] leading-[1.48] text-[rgba(255,255,255,0.74)] mt-0.5">
                          {stage.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

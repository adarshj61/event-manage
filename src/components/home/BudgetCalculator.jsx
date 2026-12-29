import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { calculatorOptions } from '../../data/content';
import { useProposal } from '../../context/ProposalContext';
import SectionHeading from '../common/SectionHeading';
import SectionBadge from '../common/SectionBadge';

gsap.registerPlugin(ScrollTrigger);

export default function BudgetCalculator() {
  const sectionRef = useRef(null);
  const navigate = useNavigate();
  const { updateProposalDraft, resetProposalDraft } = useProposal();
  const [mobileStep, setMobileStep] = useState(0);

  const [details, setDetails] = useState({
    eventCategory: calculatorOptions.eventCategories[0],
    eventLocation: 'Patna',
    expectedAudience: '300',
    eventDuration: '1 Day',
    venueType: calculatorOptions.venueTypes[0],
  });
  const [selectedServices, setSelectedServices] = useState([
    'Stage and fabrication',
    'Sound',
    'Lighting',
  ]);
  const [customNote, setCustomNote] = useState('');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.calc-card-1',
          { rotation: -3.2, y: 26, x: 18 },
          {
            rotation: 0,
            y: 0,
            x: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.calc-cards-row',
              start: 'top 84%',
              end: 'top 38%',
              scrub: 0.7,
            },
          }
        );
        gsap.fromTo(
          '.calc-card-2',
          { rotation: 0.8, y: 42 },
          {
            rotation: 0,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.calc-cards-row',
              start: 'top 84%',
              end: 'top 38%',
              scrub: 0.7,
            },
          }
        );
        gsap.fromTo(
          '.calc-card-3',
          { rotation: 3.2, y: 26, x: -18 },
          {
            rotation: 0,
            y: 0,
            x: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.calc-cards-row',
              start: 'top 84%',
              end: 'top 38%',
              scrub: 0.7,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const toggleService = (srv) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((item) => item !== srv) : [...prev, srv]
    );
  };

  const handleTransferToProposal = () => {
    updateProposalDraft({
      ...details,
      requiredServices: selectedServices,
      customRequirements: customNote,
    });
    navigate('/contact');
  };

  const handleReset = () => {
    setDetails({
      eventCategory: calculatorOptions.eventCategories[0],
      eventLocation: 'Patna',
      expectedAudience: '',
      eventDuration: '1 Day',
      venueType: calculatorOptions.venueTypes[0],
    });
    setSelectedServices([]);
    setCustomNote('');
    setMobileStep(0);
    resetProposalDraft();
  };

  const fieldClass =
    'w-full bg-transparent border-b border-[rgba(255,255,255,0.28)] py-2 text-[14px] text-white placeholder:text-[rgba(255,255,255,0.52)] focus:border-[var(--soft-pink)] focus:outline-none';
  const labelClass =
    'block text-[10.5px] uppercase tracking-[0.09em] text-[var(--soft-pink)] mb-1';

  return (
    <section
      ref={sectionRef}
      aria-label="Event budget planner"
      className="on-light bg-[var(--off-white)] text-[var(--ink-dark)] py-12 sm:py-24 lg:py-32 section-pad overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-7 sm:mb-14 lg:mb-16">
        <div className="space-y-3 sm:space-y-4">
          <SectionBadge text="EVENT BRIEF PLANNER" variant="light" />
          <SectionHeading lines={['PLAN YOUR', 'EVENT BUDGET']} tone="dark" />
        </div>
        <p className="text-[14.5px] sm:text-[17px] leading-[1.52] sm:leading-[1.56] text-[var(--ink-muted)] max-w-md">
          Structure your requirements for a tailored event quotation in three simple steps.
        </p>
      </div>

      {/* Mobile 3-step segmented tab bar */}
      <div
        className="lg:hidden grid grid-cols-3 gap-1.5 p-1 mb-5 rounded-full border border-[rgba(25,8,12,0.18)] bg-white"
        role="tablist"
        aria-label="Budget planner steps"
      >
        {['01 Details', '02 Services', '03 Summary'].map((lbl, idx) => {
          const active = mobileStep === idx;
          return (
            <button
              key={lbl}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMobileStep(idx)}
              className={`py-2 px-2 rounded-full text-[12px] font-medium transition-all ${
                active ? 'bg-[var(--burgundy)] text-white' : 'text-[var(--ink-dark)]'
              }`}
            >
              {lbl}
            </button>
          );
        })}
      </div>

      <div className="calc-cards-row grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        {/* CARD 1: EVENT DETAILS */}
        <div
          className={`calc-card-1 rounded-[18px] bg-[var(--crimson)] text-white p-5 sm:p-8 flex flex-col justify-between will-change-transform ${
            mobileStep === 0 ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.4)] text-[10.5px] uppercase tracking-[0.06em] mb-4">
              Step 01
            </span>
            <h3 className="font-display uppercase font-normal text-[clamp(1.75rem,3vw,3rem)] leading-[0.95] display-gradient-lr mb-5 sm:mb-7">
              EVENT DETAILS
            </h3>

            <div className="space-y-4 sm:space-y-5">
              <div>
                <label htmlFor="calc-cat" className={labelClass}>Event Category</label>
                <select
                  id="calc-cat"
                  value={details.eventCategory}
                  onChange={(e) => setDetails((d) => ({ ...d, eventCategory: e.target.value }))}
                  className={fieldClass}
                >
                  {calculatorOptions.eventCategories.map((c) => (
                    <option key={c} value={c} className="bg-[#380814] text-white">{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="calc-loc" className={labelClass}>Location in Bihar</label>
                <select
                  id="calc-loc"
                  value={details.eventLocation}
                  onChange={(e) => setDetails((d) => ({ ...d, eventLocation: e.target.value }))}
                  className={fieldClass}
                >
                  {calculatorOptions.biharLocations.map((l) => (
                    <option key={l} value={l} className="bg-[#380814] text-white">{l}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="calc-aud" className={labelClass}>Expected Audience</label>
                  <input
                    id="calc-aud"
                    type="number"
                    min="1"
                    value={details.expectedAudience}
                    onChange={(e) => setDetails((d) => ({ ...d, expectedAudience: e.target.value }))}
                    placeholder="e.g. 300"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="calc-dur" className={labelClass}>Duration</label>
                  <select
                    id="calc-dur"
                    value={details.eventDuration}
                    onChange={(e) => setDetails((d) => ({ ...d, eventDuration: e.target.value }))}
                    className={fieldClass}
                  >
                    {calculatorOptions.durations.map((dur) => (
                      <option key={dur} value={dur} className="bg-[#380814] text-white">{dur}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="calc-venue" className={labelClass}>Venue Type</label>
                <select
                  id="calc-venue"
                  value={details.venueType}
                  onChange={(e) => setDetails((d) => ({ ...d, venueType: e.target.value }))}
                  className={fieldClass}
                >
                  {calculatorOptions.venueTypes.map((v) => (
                    <option key={v} value={v} className="bg-[#380814] text-white">{v}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="divider-dashed mt-6 pt-4 flex items-center justify-between gap-3">
            <span className="text-[12px] opacity-85">Input configured</span>
            <button
              type="button"
              onClick={() => setMobileStep(1)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[var(--burgundy)] text-[12px] font-medium"
            >
              <span>Next: Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="hidden lg:inline px-3.5 py-1.5 rounded-full bg-white text-[var(--burgundy)] text-[12px] font-medium">
              01 / 03
            </span>
          </div>
        </div>

        {/* CARD 2: REQUIRED SERVICES */}
        <div
          className={`calc-card-2 rounded-[18px] bg-[var(--burgundy)] text-white p-5 sm:p-8 flex flex-col justify-between will-change-transform ${
            mobileStep === 1 ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.4)] text-[10.5px] uppercase tracking-[0.06em] mb-4">
              Step 02
            </span>
            <h3 className="font-display uppercase font-normal text-[clamp(1.75rem,3vw,3rem)] leading-[0.95] display-gradient-lr mb-5 sm:mb-7">
              SERVICES
            </h3>

            <div className="grid grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
              {calculatorOptions.requiredServices.map((srv) => {
                const active = selectedServices.includes(srv);
                return (
                  <button
                    key={srv}
                    type="button"
                    onClick={() => toggleService(srv)}
                    aria-pressed={active}
                    className={`flex items-center justify-between gap-1.5 px-3 py-2.5 rounded-lg border text-left text-[12px] sm:text-[12.5px] leading-[1.22] transition-all duration-200 ${
                      active
                        ? 'bg-[rgba(255,255,255,0.16)] border-white text-white'
                        : 'border-[rgba(255,255,255,0.18)] text-[rgba(255,255,255,0.84)] hover:border-[var(--soft-pink)]'
                    }`}
                  >
                    <span>{srv}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[var(--soft-pink)] shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="mt-4">
              <label htmlFor="calc-note" className={labelClass}>Other / Custom Requirements</label>
              <input
                id="calc-note"
                type="text"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Optional note"
                className={fieldClass}
              />
            </div>
          </div>

          <div className="divider-dashed mt-6 pt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMobileStep(0)}
              className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.34)] text-[12px]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
            <span className="hidden lg:inline text-[12.5px] opacity-85">
              {selectedServices.length} service{selectedServices.length === 1 ? '' : 's'} selected
            </span>
            <button
              type="button"
              onClick={() => setMobileStep(2)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[var(--burgundy)] text-[12px] font-medium"
            >
              <span>Summary ({selectedServices.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="hidden lg:inline px-3.5 py-1.5 rounded-full bg-white text-[var(--burgundy)] text-[12px] font-medium">
              02 / 03
            </span>
          </div>
        </div>

        {/* CARD 3: EVENT SUMMARY */}
        <div
          className={`calc-card-3 rounded-[18px] bg-[var(--deep-black)] text-white p-5 sm:p-8 flex flex-col justify-between will-change-transform ${
            mobileStep === 2 ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full border border-[rgba(255,255,255,0.34)] text-[10.5px] uppercase tracking-[0.06em] text-[var(--soft-pink)] mb-4">
              Step 03 · Brief Overview
            </span>
            <h3 className="font-display uppercase font-normal text-[clamp(1.75rem,3vw,3rem)] leading-[0.95] display-gradient-lr mb-5 sm:mb-7">
              SUMMARY
            </h3>

            <dl className="divide-y divide-[rgba(255,255,255,0.12)] text-[13px] sm:text-[13.5px]">
              <div className="py-2 flex justify-between gap-3">
                <dt className="text-[rgba(255,255,255,0.62)]">Category</dt>
                <dd className="text-right text-white font-medium">{details.eventCategory}</dd>
              </div>
              <div className="py-2 flex justify-between gap-3">
                <dt className="text-[rgba(255,255,255,0.62)]">Location</dt>
                <dd className="text-right text-white">{details.eventLocation}, Bihar</dd>
              </div>
              <div className="py-2 flex justify-between gap-3">
                <dt className="text-[rgba(255,255,255,0.62)]">Audience / Duration</dt>
                <dd className="text-right text-white">
                  {details.expectedAudience || 'Flexible'} · {details.eventDuration}
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-3">
                <dt className="text-[rgba(255,255,255,0.62)]">Venue</dt>
                <dd className="text-right text-white">{details.venueType}</dd>
              </div>
              <div className="py-2.5">
                <dt className="text-[rgba(255,255,255,0.62)] mb-1.5">
                  Selected Services ({selectedServices.length})
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {selectedServices.length > 0 ? (
                    selectedServices.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded-full bg-[rgba(164,30,54,0.34)] border border-[rgba(243,203,211,0.24)] text-[11px] text-[var(--soft-pink)]"
                      >
                        {s}
                      </span>
                    ))
                  ) : (
                    <span className="text-[rgba(255,255,255,0.5)]">None selected yet</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="divider-dashed mt-6 pt-4 space-y-3.5">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.08em] text-[var(--soft-pink)]">
                CUSTOM QUOTATION
              </p>
              <p className="font-display text-[20px] sm:text-[25px] leading-[1.15] text-white mt-1">
                Tailored pricing prepared upon brief review
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleTransferToProposal}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[var(--burgundy)] text-[13px] font-medium hover:bg-[var(--soft-pink)] transition-colors"
              >
                <span>Request a Proposal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset planner"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(255,255,255,0.28)] text-white hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-5 sm:mt-8 text-[11.5px] sm:text-[12.5px] text-[var(--ink-muted)]">
        Your selected event details transfer directly into the proposal enquiry form.
      </p>
    </section>
  );
}

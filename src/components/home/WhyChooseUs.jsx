import { company } from '../../data/company';
import SectionHeading from '../common/SectionHeading';

export default function WhyChooseUs() {
  return (
    <section
      aria-label="Why work with Amar Art and Work"
      className="relative bg-[var(--crimson)] text-white overflow-hidden"
    >
      {/* Neutral architectural radial and ring background treatment */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(91,12,31,0.72) 0%, rgba(164,30,54,0.45) 48%, rgba(114,16,35,0.92) 100%)',
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[640px] sm:w-[920px] h-[640px] sm:h-[920px] opacity-18"
        viewBox="0 0 800 800"
        fill="none"
      >
        <circle cx="360" cy="360" r="160" stroke="rgba(255,255,255,0.55)" strokeWidth="1" />
        <circle cx="360" cy="360" r="270" stroke="rgba(255,255,255,0.38)" strokeWidth="1" />
        <circle cx="360" cy="360" r="380" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 py-12 sm:py-22 lg:py-28 section-pad">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-16 lg:mb-20">
          <SectionHeading lines={['WHY WORK', 'WITH US?']} />
          <p className="text-[14px] sm:text-[16.5px] leading-[1.52] sm:leading-[1.58] text-[rgba(255,255,255,0.9)] max-w-md">
            Our workflow focuses on practical coordination, local execution readiness across Bihar, and disciplined on-ground accountability from planning to handover.
          </p>
        </div>

        {/* Mobile: 2x2 grid. Desktop: 4 vertical hairline columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[rgba(255,255,255,0.28)]">
          {company.values.map((val, idx) => (
            <div
              key={val.number}
              className={`py-5 sm:py-9 flex flex-col justify-between min-h-[168px] sm:min-h-[250px] lg:min-h-[320px] ${
                idx % 2 === 1 ? 'border-l pl-4 sm:pl-6 lg:pl-7 border-[rgba(255,255,255,0.24)]' : 'pr-4 sm:pr-6 lg:pr-7'
              } ${
                idx >= 2 ? 'border-t lg:border-t-0 border-[rgba(255,255,255,0.24)]' : ''
              } ${idx > 0 ? 'lg:border-l lg:pl-7 lg:pr-6' : 'lg:pr-6'}`}
            >
              <div>
                <h3 className="font-display text-[17px] sm:text-[23px] lg:text-[25px] leading-[1.12] font-normal text-white mb-1.5 sm:mb-3">
                  {val.title}
                </h3>
                <p className="text-[12px] sm:text-[14.5px] leading-[1.42] sm:leading-[1.55] text-[rgba(255,255,255,0.86)] line-clamp-3 sm:line-clamp-none">
                  {val.description}
                </p>
              </div>

              <p
                className="font-display font-normal leading-[0.85] tracking-[-0.04em] display-gradient pt-5 sm:pt-10"
                style={{ fontSize: 'clamp(2.4rem, 6vw, 6.2rem)' }}
              >
                {val.number}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Plus, ChevronDown } from 'lucide-react';
import { generalFaqs } from '../../data/content';
import SectionHeading from '../common/SectionHeading';

export default function FAQ({ items = generalFaqs }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [mobileShowAll, setMobileShowAll] = useState(false);

  return (
    <section
      aria-label="Frequently asked questions"
      className="bg-[var(--burgundy-mid)] text-white py-12 sm:py-24 lg:py-32 section-pad"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3 sm:space-y-5">
          <SectionHeading lines={['BEFORE', 'WE BEGIN']} />
          <p className="text-[14.5px] sm:text-[17px] leading-[1.52] sm:leading-[1.58] text-[rgba(255,255,255,0.82)] max-w-sm">
            Answers to common questions about planning your event across Bihar with Amar Art and Work.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const hideOnMobile = !mobileShowAll && items.length > 4 && idx >= 4;
            return (
              <div
                key={item.q}
                className={`border border-[rgba(255,255,255,0.2)] bg-[rgba(22,4,8,0.24)] transition-colors duration-200 hover:border-[rgba(255,255,255,0.38)] ${
                  hideOnMobile ? 'hidden lg:block' : ''
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-4 sm:px-7 py-3.5 sm:py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-[15.5px] sm:text-[21px] leading-[1.28] font-normal text-white">
                    {item.q}
                  </span>
                  <span
                    className={`shrink-0 w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center text-[var(--soft-pink)] transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  className="accordion-body"
                  data-open={isOpen ? 'true' : 'false'}
                >
                  <div className="accordion-inner">
                    <p className="px-4 sm:px-7 pb-4 sm:pb-6 pt-0.5 text-[13.5px] sm:text-[15.5px] leading-[1.58] sm:leading-[1.64] text-[rgba(255,255,255,0.84)] max-w-2xl">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {items.length > 4 && (
            <button
              type="button"
              onClick={() => setMobileShowAll((v) => !v)}
              className="lg:hidden mt-3 w-full py-2.5 px-4 rounded-full border border-[rgba(255,255,255,0.34)] text-[12.5px] font-medium text-[var(--soft-pink)] flex items-center justify-center gap-2"
            >
              <span>{mobileShowAll ? 'Show fewer questions' : `View all ${items.length} questions`}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileShowAll ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

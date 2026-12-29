import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { footerLinks } from '../../data/navigation';
import { company } from '../../data/company';
import Button from './Button';
import SocialLinks from './SocialLinks';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--deep-black)] text-[var(--white)] pt-10 sm:pt-20 pb-7 sm:pb-8 section-pad overflow-hidden">
      {/* Top invitation bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-7 sm:pb-10 border-b border-[rgba(255,255,255,0.14)]">
        <div className="max-w-lg">
          <p className="text-[12px] uppercase tracking-[0.1em] text-[var(--soft-pink)] mb-2">
            {company.location} — {company.serviceArea}
          </p>
          <p className="text-[16px] sm:text-[18px] leading-[1.45] text-[rgba(255,255,255,0.86)]">
            {company.tagline}. Share your event or campaign brief to initiate a tailored proposal discussion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button to="/contact" variant="primary" size="md" showArrow>
            Request a Proposal
          </Button>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[rgba(255,255,255,0.28)] text-[13px] text-[rgba(255,255,255,0.9)] hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Featured brand logo */}
      <div className="py-10 sm:py-16 lg:py-20 select-none flex justify-center">
        <Link
          to="/"
          aria-label={`${company.name} — Back to home`}
          className="inline-flex items-center justify-center transition-opacity duration-300 hover:opacity-90"
        >
          <BrandLogo className="h-[64px] sm:h-[112px] lg:h-[146px] w-auto max-w-full" />
        </Link>
      </div>

      {/* Bottom divider & navigation strip */}
      <div className="pt-6 border-t border-[rgba(255,255,255,0.14)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2.5"
        >
          {footerLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[13px] text-[rgba(255,255,255,0.82)] hover:text-[var(--soft-pink)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col lg:items-end gap-2 text-[12px] text-[rgba(255,255,255,0.68)] max-w-xl lg:text-right">
          <SocialLinks className="w-full justify-center lg:w-auto lg:justify-end pb-1" />
          <p>
            © {company.name} · {company.location} · {company.tagline}
          </p>
          <p className="text-[11px] text-[var(--soft-pink)] opacity-85">
            Events · Advertising · Exhibitions · Campaigns · All over Bihar
          </p>
        </div>
      </div>
    </footer>
  );
}

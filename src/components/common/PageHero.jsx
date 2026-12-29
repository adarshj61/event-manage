import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SectionBadge from './SectionBadge';
import Button from './Button';

export default function PageHero({
  eyebrow,
  titleLines = [],
  subtitle,
  image,
  breadcrumbs = [],
  primaryCta,
  secondaryCta,
  tone = 'burgundy',
}) {
  const bg =
    tone === 'black'
      ? 'bg-[var(--deep-black)]'
      : tone === 'crimson'
        ? 'bg-[var(--crimson)]'
        : 'bg-[var(--burgundy)]';

  return (
    <section
      className={`relative ${bg} text-white overflow-hidden py-16 sm:py-24 lg:py-28 section-pad`}
    >
      {image ? (
        <div className="absolute inset-0">
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover opacity-42"
            style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
            loading="eager"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,4,8,0.68) 0%, rgba(56,8,20,0.72) 55%, rgba(22,4,8,0.92) 100%)',
            }}
          />
        </div>
      ) : (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[520px] sm:w-[880px] h-[520px] sm:h-[880px] opacity-20"
          viewBox="0 0 800 800"
          fill="none"
        >
          <circle cx="460" cy="360" r="140" stroke="rgba(243,203,211,0.5)" strokeWidth="1" />
          <circle cx="460" cy="360" r="240" stroke="rgba(243,203,211,0.36)" strokeWidth="1" />
          <circle cx="460" cy="360" r="340" stroke="rgba(243,203,211,0.22)" strokeWidth="1" />
        </svg>
      )}

      <div className="relative z-10 space-y-8">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] text-[rgba(255,255,255,0.72)]"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronRight className="w-3 h-3 opacity-60" />}
                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-[var(--soft-pink)] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[var(--soft-pink)]">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {eyebrow && (
          <div className="flex flex-wrap items-center gap-2.5">
            <SectionBadge text={eyebrow} variant="crimson" />
          </div>
        )}

        <h1
          className="font-display uppercase font-normal leading-[0.89] tracking-[-0.04em] display-gradient"
          style={{ fontSize: 'clamp(2.65rem, 7.6vw, 8.6rem)' }}
        >
          {titleLines.map((line, idx) => (
            <span key={idx} className="block">
              {line}
            </span>
          ))}
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-5 border-t border-[rgba(255,255,255,0.2)]">
          {subtitle && (
            <p className="text-[16px] sm:text-[18px] leading-[1.58] text-[rgba(255,255,255,0.88)] max-w-2xl">
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {primaryCta && (
                <Button
                  to={primaryCta.to}
                  href={primaryCta.href}
                  variant="primary"
                  size="md"
                  showArrow
                >
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button
                  to={secondaryCta.to}
                  href={secondaryCta.href}
                  variant="outline"
                  size="md"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

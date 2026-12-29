import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  type = 'button',
  showArrow = false,
  className = '',
  ...rest
}) {
  const sizeClass =
    size === 'sm'
      ? 'px-4 py-2 text-[12px] sm:text-[13px]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-[14px] sm:text-[15px]'
        : 'px-5 py-2.5 text-[13px] sm:text-[14px]';

  const variantClass =
    variant === 'primary'
      ? 'bg-[var(--white)] text-[var(--burgundy)] hover:bg-[var(--soft-pink)] border border-transparent'
      : variant === 'outline'
        ? 'bg-transparent text-[var(--white)] border border-[rgba(255,255,255,0.5)] hover:border-[var(--white)] hover:bg-[rgba(255,255,255,0.1)]'
        : variant === 'dark'
          ? 'bg-[var(--burgundy)] text-[var(--white)] hover:bg-[var(--crimson)] border border-transparent'
          : variant === 'outline-dark'
            ? 'bg-transparent text-[var(--ink-dark)] border border-[rgba(25,8,12,0.4)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]'
            : 'bg-[var(--off-white)] text-[var(--deep-black)] hover:bg-[var(--soft-pink)] border border-transparent';

  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.005em] transition-all duration-300 ease-out whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none ${sizeClass} ${variantClass} ${className}`;

  const inner = (
    <>
      <span className="inline-flex items-center justify-center gap-2">{children}</span>
      {showArrow && (
        <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`group ${classes}`} {...rest}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={`group ${classes}`} {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={`group ${classes}`} {...rest}>
      {inner}
    </button>
  );
}

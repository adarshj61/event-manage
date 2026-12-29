export default function SectionBadge({
  text = '',
  variant = 'dark',
  className = '',
}) {
  if (!text) return null;

  const styles =
    variant === 'light'
      ? 'bg-[rgba(25,8,12,0.06)] text-[var(--burgundy)] border-[rgba(91,12,31,0.22)]'
      : variant === 'crimson'
        ? 'bg-[rgba(22,4,8,0.84)] text-[#F3CBD3] border-[rgba(243,203,211,0.34)]'
        : 'bg-[rgba(22,4,8,0.84)] text-[#FAF8F8] border-[rgba(255,255,255,0.28)]';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] sm:text-[11px] leading-none font-medium tracking-[0.06em] uppercase backdrop-blur-[2px] select-none ${styles} ${className}`}
    >
      {text}
    </span>
  );
}

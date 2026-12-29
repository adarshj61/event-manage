export default function SectionHeading({
  lines = [],
  tone = 'light',
  className = '',
  as: Tag = 'h2',
  gradient = true,
  size,
}) {
  const colorClass =
    tone === 'dark'
      ? 'text-[var(--ink-dark)]'
      : gradient
        ? 'display-gradient'
        : 'text-[var(--white)]';

  return (
    <Tag
      className={`font-display uppercase font-normal leading-[0.93] ${colorClass} ${className}`}
      style={{ fontSize: size || 'var(--text-section)' }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </Tag>
  );
}

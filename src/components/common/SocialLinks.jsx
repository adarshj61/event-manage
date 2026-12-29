import { Instagram, Facebook } from 'lucide-react';
import { company } from '../../data/company';

const socialItems = [
  {
    key: 'instagram',
    label: 'Instagram',
    href: company.social.instagram,
    Icon: Instagram,
  },
  {
    key: 'facebook',
    label: 'Facebook',
    href: company.social.facebook,
    Icon: Facebook,
  },
];

export default function SocialLinks({ showLabel = false, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socialItems.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Amar Art and Work on ${label}`}
          title={label}
          className={
            showLabel
              ? 'inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[rgba(255,255,255,0.24)] bg-[rgba(22,4,8,0.28)] text-[12.5px] font-medium text-white hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] hover:bg-[rgba(243,203,211,0.1)] transition-all duration-200'
              : 'inline-flex items-center justify-center w-9 h-9 rounded-full border border-[rgba(255,255,255,0.26)] bg-[rgba(22,4,8,0.28)] text-[rgba(255,255,255,0.9)] hover:border-[var(--soft-pink)] hover:text-[var(--soft-pink)] hover:bg-[rgba(243,203,211,0.1)] transition-all duration-200'
          }
        >
          <Icon className="w-4 h-4 shrink-0" />
          {showLabel && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}

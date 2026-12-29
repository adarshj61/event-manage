import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Button from '../components/common/Button';

export default function NotFound() {
  useDocumentMeta(
    'Page Not Found (404) — Amar Art and Work',
    'The page you requested could not be found.'
  );

  return (
    <section className="min-h-[72vh] bg-[var(--deep-black)] text-white flex flex-col justify-center items-start py-24 section-pad">
      <p className="text-[12px] uppercase tracking-[0.12em] text-[var(--soft-pink)] mb-4">
        Error 404 — Page Not Found
      </p>
      <h1
        className="font-display uppercase font-normal leading-[0.88] tracking-[-0.04em] display-gradient mb-6"
        style={{ fontSize: 'clamp(4.5rem, 14vw, 14rem)' }}
      >
        404
      </h1>
      <p className="text-[17px] text-[rgba(255,255,255,0.82)] max-w-md mb-9">
        The page you are looking for does not exist or may have moved. Explore our main pages below.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button to="/" variant="primary" size="lg" showArrow>
          Return Home
        </Button>
        <Button to="/services" variant="outline" size="lg">
          Explore Services
        </Button>
      </div>
    </section>
  );
}

import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { siteMedia } from '../data/media';
import PageHero from '../components/common/PageHero';
import PortfolioGallery from '../components/home/PortfolioGallery';

export default function OurWork() {
  useDocumentMeta(
    'Our Work — Amar Art and Work | Event & Marketing Portfolio',
    'Browse event productions across Government Events, Corporate Events, Conferences, Inaugurations, Exhibitions, Cultural Programmes, Roadshows, Sports Events and Concerts across Bihar.'
  );

  return (
    <>
      <PageHero
        eyebrow="PORTFOLIO & CAPABILITIES"
        titleLines={['OUR', 'WORK.']}
        subtitle="Explore our showcase across government ceremonies, corporate conferences, trade exhibitions, inaugurations, cultural festivals, sports events, roadshows, and live concerts in Bihar."
        image={siteMedia.cultural07}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Work' }]}
        primaryCta={{ label: 'Request a Proposal', to: '/contact' }}
        tone="black"
      />

      <PortfolioGallery limit={99} showAllLink={false} />
    </>
  );
}

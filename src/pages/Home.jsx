import { useDocumentMeta } from '../hooks/useDocumentMeta';
import Hero from '../components/home/Hero';
import CircularServices from '../components/home/CircularServices';
import ServiceDirectory from '../components/home/ServiceDirectory';
import SplitShowcase from '../components/home/SplitShowcase';
import ProcessExplorer from '../components/home/ProcessExplorer';
import CompanyStory from '../components/home/CompanyStory';
import GovernmentShowcase from '../components/home/GovernmentShowcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import PortfolioGallery from '../components/home/PortfolioGallery';
import ClientsReviews from '../components/home/ClientsReviews';
import BudgetCalculator from '../components/home/BudgetCalculator';
import FAQ from '../components/home/FAQ';

export default function Home() {
  useDocumentMeta(
    'Amar Art and Work — 360° Event & Marketing Solutions | Bihar',
    'Amar Art and Work offers 360° event management, government event coordination, exhibitions, advertising, celebrity coordination, election campaign support, digital and healthcare marketing across Bihar, India.'
  );

  return (
    <>
      <Hero />
      <CircularServices />
      <ServiceDirectory />
      <SplitShowcase />
      <ProcessExplorer />
      <CompanyStory />
      <GovernmentShowcase />
      <WhyChooseUs />
      <PortfolioGallery limit={8} showAllLink />
      <ClientsReviews />
      <BudgetCalculator />
      <FAQ />
    </>
  );
}

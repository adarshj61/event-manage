import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProposalProvider } from './context/ProposalContext';
import Layout from './components/common/Layout';
import Preloader from './components/common/Preloader';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Team = lazy(() => import('./pages/Team'));
const Awards = lazy(() => import('./pages/Awards'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const OurWork = lazy(() => import('./pages/OurWork'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const GovernmentEvents = lazy(() => import('./pages/GovernmentEvents'));
const ClientsReviewsPage = lazy(() => import('./pages/ClientsReviewsPage'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] bg-[var(--burgundy)] flex items-center justify-center text-[var(--soft-pink)] font-display text-[14px] uppercase tracking-[0.12em]">
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <ProposalProvider>
      <Preloader />
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/team" element={<Team />} />
              <Route path="/awards" element={<Awards />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/:slug" element={<ServiceDetails />} />
              <Route path="/our-work" element={<OurWork />} />
              <Route path="/our-work/:slug" element={<ProjectDetails />} />
              <Route path="/government-events" element={<GovernmentEvents />} />
              <Route path="/clients-reviews" element={<ClientsReviewsPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ProposalProvider>
  );
}

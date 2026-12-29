import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './Navbar';
import Footer from './Footer';

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="page-shell flex flex-col min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-white focus:text-[var(--burgundy)] focus:px-4 focus:py-2 focus:rounded-full focus:font-medium"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1" style={{ paddingTop: 'var(--nav-h)' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

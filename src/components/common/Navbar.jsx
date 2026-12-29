import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { services } from '../../data/services';
import { company } from '../../data/company';
import Button from './Button';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [scrolledDown, setScrolledDown] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const location = useLocation();
  const lastYRef = useRef(0);
  const dropdownRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const menuBtnRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setScrolledDown(false);
  }, [location.pathname]);

  // Hide header on scroll down, show on scroll up, hide floating pill at footer
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setPastHero(y > 360);
      const distBottom =
        document.documentElement.scrollHeight - (y + window.innerHeight);
      setNearFooter(distBottom < 420);
      if (y > 140 && y > lastYRef.current + 6 && !mobileOpen && !dropdownOpen) {
        setScrolledDown(true);
      } else if (y < lastYRef.current - 6 || y < 80) {
        setScrolledDown(false);
      }
      lastYRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, dropdownOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Keyboard Escape + body lock + focus management for mobile menu
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (dropdownOpen) setDropdownOpen(false);
        if (mobileOpen) {
          setMobileOpen(false);
          menuBtnRef.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => mobileCloseRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileOpen, dropdownOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          scrolledDown ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{ backgroundColor: 'var(--burgundy)' }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.08)]"
          style={{
            height: 'var(--nav-h)',
            paddingInline: 'clamp(1rem, 2.8vw, 3rem)',
          }}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--soft-pink)]"
            aria-label="Amar Art and Work Home"
          >
            <BrandLogo className="h-[31px] sm:h-[36px] w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-6"
          >
            {navLinks.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `text-[12.5px] tracking-[0.01em] py-1 border-b transition-colors duration-200 whitespace-nowrap ${
                          isActive || location.pathname.startsWith('/services')
                            ? 'text-[var(--soft-pink)] border-[var(--soft-pink)]'
                            : 'text-[rgba(255,255,255,0.88)] border-transparent hover:text-[var(--white)] hover:border-[rgba(255,255,255,0.45)]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-label="Toggle services dropdown"
                      aria-expanded={dropdownOpen}
                      onClick={() => setDropdownOpen((v) => !v)}
                      className="text-[rgba(255,255,255,0.82)] hover:text-white p-0.5"
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Services submenu"
                      className="absolute left-0 top-full pt-3 w-[310px] z-50"
                    >
                      <div className="bg-[var(--deep-black)] border border-[rgba(255,255,255,0.16)] p-2 shadow-2xl">
                        {services.map((srv) => (
                          <Link
                            key={srv.slug}
                            to={`/services/${srv.slug}`}
                            role="menuitem"
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-[13px] text-[rgba(255,255,255,0.88)] hover:bg-[rgba(164,30,54,0.28)] hover:text-[var(--soft-pink)] border-b border-[rgba(255,255,255,0.07)] last:border-b-0 transition-colors"
                          >
                            <span className="flex items-center gap-3">
                              <span className="text-[10.5px] font-display text-[var(--soft-pink)] opacity-75">
                                {srv.number}
                              </span>
                              <span>{srv.title}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                          </Link>
                        ))}
                        <Link
                          to="/services"
                          role="menuitem"
                          className="flex items-center justify-between px-3.5 py-2.5 mt-1 text-[11.5px] uppercase tracking-[0.06em] text-[var(--soft-pink)] hover:text-white transition-colors"
                        >
                          <span>View All Nine Services</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `text-[12.5px] tracking-[0.01em] py-1 border-b transition-colors duration-200 whitespace-nowrap ${
                      isActive
                        ? 'text-[var(--soft-pink)] border-[var(--soft-pink)]'
                        : 'text-[rgba(255,255,255,0.88)] border-transparent hover:text-[var(--white)] hover:border-[rgba(255,255,255,0.45)]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:block">
              <Button to="/contact" variant="primary" size="sm">
                Request a Proposal
              </Button>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(255,255,255,0.28)] text-white hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Compact persistent proposal action when header hides on scroll */}
      {pastHero && scrolledDown && !nearFooter && !mobileOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
          <Button
            to="/contact"
            variant="primary"
            size="sm"
            showArrow
            className="shadow-[0_10px_26px_rgba(22,4,8,0.42)] border border-[rgba(91,12,31,0.12)] !px-3.5 !py-2 sm:!px-4 sm:!py-2 !text-[11.5px] sm:!text-[13px]"
          >
            <span className="sm:hidden">Proposal</span>
            <span className="hidden sm:inline">Request a Proposal</span>
          </Button>
        </div>
      )}

      {/* Full-Screen Editorial Mobile Navigation */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[100] bg-[var(--burgundy)] text-white flex flex-col overflow-y-auto"
        >
          <div
            className="flex items-center justify-between border-b border-[rgba(255,255,255,0.14)] shrink-0"
            style={{
              height: 'var(--nav-h)',
              paddingInline: 'clamp(1rem, 4vw, 2rem)',
            }}
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center shrink-0"
              aria-label="Amar Art and Work Home"
            >
              <BrandLogo className="h-[32px] w-auto" />
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(255,255,255,0.3)] text-white hover:bg-[rgba(255,255,255,0.12)]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 flex flex-col justify-between py-8 gap-10"
            style={{ paddingInline: 'clamp(1.25rem, 5vw, 2.5rem)' }}
          >
            <nav aria-label="Mobile links" className="flex flex-col">
              {navLinks.map((item, idx) =>
                item.hasDropdown ? (
                  <div
                    key={item.to}
                    className="border-b border-[rgba(255,255,255,0.12)] py-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className="font-display uppercase text-[clamp(1.7rem,7vw,3rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white hover:text-[var(--soft-pink)] transition-colors flex items-baseline gap-3"
                      >
                        <span className="text-[12px] text-[var(--soft-pink)] opacity-75 font-body">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-label="Expand service links"
                        aria-expanded={mobileServicesOpen}
                        className="p-2 text-[var(--soft-pink)]"
                      >
                        <ChevronDown
                          className={`w-6 h-6 transition-transform duration-300 ${
                            mobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="pl-8 pt-3 pb-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {services.map((srv) => (
                          <Link
                            key={srv.slug}
                            to={`/services/${srv.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-[15px] text-[rgba(255,255,255,0.85)] hover:text-[var(--soft-pink)] flex items-center gap-2"
                          >
                            <span className="text-[11px] text-[var(--soft-pink)] opacity-70">
                              {srv.number}
                            </span>
                            <span>{srv.title}</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-[rgba(255,255,255,0.12)] py-2.5 font-display uppercase text-[clamp(1.7rem,7vw,3rem)] font-normal leading-[1.08] tracking-[-0.03em] text-white hover:text-[var(--soft-pink)] transition-colors flex items-baseline gap-3"
                  >
                    <span className="text-[12px] text-[var(--soft-pink)] opacity-75 font-body">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                )
              )}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-4">
              <div>
                <p className="text-[12px] uppercase tracking-[0.08em] text-[var(--soft-pink)] mb-1">
                  {company.serviceArea}
                </p>
                <p className="text-[14px] text-[rgba(255,255,255,0.78)] max-w-xs">
                  {company.tagline} · {company.location}
                </p>
              </div>
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                showArrow
                onClick={() => setMobileOpen(false)}
              >
                Request a Proposal
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

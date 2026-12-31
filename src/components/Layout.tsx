import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { HOTEL, NAV_LINKS } from '../data/hotelData';
import { mountElasticScroll } from '../lib/motion';
import { BrandMark } from './BrandMark';
import { FloatingMotes } from './FloatingMotes';
import { GoogleMapsIcon } from './GoogleMapsIcon';
import { useInquiryDrawer } from './QuickInquiryDrawer';

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { openDrawer } = useInquiryDrawer();

  useEffect(() => {
    setMenuOpen(false);
    setHeaderHidden(false);
    lastScrollYRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    return mountElasticScroll(mainRef.current, footerRef.current);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      if (menuOpen) {
        setHeaderHidden(false);
        return;
      }
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      if (currentY <= 72) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
      } else if (delta < -4) {
        setHeaderHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    setHeaderHidden(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div id="app-shell" className="min-h-screen flex flex-col bg-ivory text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <FloatingMotes />

      {/* Stable top ribbon — never flips color when opening the menu */}
      <header
        onFocusCapture={() => setHeaderHidden(false)}
        className={`${
          isHome ? 'fixed' : 'sticky'
        } left-0 right-0 top-0 z-[80] border-b border-stone-border bg-paper text-espresso transition-transform duration-300 ease-editorial ${
          headerHidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="container-editorial relative">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="brand-link inline-flex min-h-[44px] items-center shrink-0 focus-visible:outline-offset-4"
              aria-label="Maharaja Hotel, Sri Ganganagar — Home"
            >
              <span className="brand-motion inline-flex">
                <BrandMark compact />
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden xl:flex items-center gap-7">
              {NAV_LINKS.slice(0, 7).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `nav-link-motion relative inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors whitespace-nowrap ${
                      isActive ? 'text-burgundy' : 'text-umber hover:text-espresso'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4 shrink-0">
              <a
                href={HOTEL.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium tabular-nums text-espresso whitespace-nowrap transition-colors hover:text-burgundy"
              >
                <Phone className="h-4 w-4 text-umber" strokeWidth={1.5} aria-hidden="true" />
                <span>{HOTEL.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openDrawer({ mode: 'stay' });
                }}
                className="btn-primary min-h-[40px] px-5 py-2 whitespace-nowrap"
              >
                Reserve stay
              </button>
            </div>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="compact-nav-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`xl:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-espresso/20 bg-ivory text-espresso transition-colors hover:border-brass hover:text-brass-text ${
                menuOpen ? 'menu-toggle-open border-brass bg-alabaster' : ''
              }`}
            >
              <span className="menu-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          {/* Compact floating dropdown menu (does NOT cover the whole screen) */}
          {menuOpen && (
            <nav
              id="compact-nav-menu"
              aria-label="Mobile navigation"
              className="dropdown-menu-enter xl:hidden absolute right-4 sm:right-8 top-[calc(100%+10px)] z-[85] w-[min(calc(100vw-2rem),340px)] rounded-3xl border border-stone-border bg-paper p-5 text-espresso shadow-[0_24px_60px_-20px_rgba(35,30,26,0.28)]"
            >
              <ul className="grid grid-cols-2 gap-1.5">
                {NAV_LINKS.map((link, idx) => (
                  <li
                    key={link.to}
                    className="mobile-drawer-item"
                    style={{ animationDelay: `${idx * 24}ms` }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[44px] items-center justify-between rounded-2xl px-3.5 py-2.5 text-[15px] transition-colors ${
                          isActive
                            ? 'bg-alabaster font-medium text-brass-text'
                            : 'text-espresso hover:bg-ivory hover:text-brass-text'
                        }`
                      }
                    >
                      <span className="font-serif text-[21px] leading-none">{link.label}</span>
                      <span className="text-[11px] font-medium text-brass-text tabular-nums">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center gap-2.5 border-t border-stone-border pt-4">
                <a
                  href={HOTEL.phoneHref}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border border-stone-border bg-ivory px-3 text-[13px] font-medium text-espresso tabular-nums transition-colors hover:border-brass"
                >
                  <Phone className="h-3.5 w-3.5 text-brass-text" strokeWidth={1.6} aria-hidden="true" />
                  <span>Call</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openDrawer({ mode: 'stay' });
                  }}
                  className="inline-flex min-h-[42px] flex-[1.5] items-center justify-center rounded-full bg-espresso px-4 text-[13px] font-medium text-paper transition-colors hover:bg-espresso/90 active:scale-[0.97]"
                >
                  Reserve stay
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Soft click-outside backdrop behind the compact dropdown menu */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="drawer-backdrop xl:hidden fixed inset-0 z-[70] bg-[#191613]/25"
        />
      )}

      <main ref={mainRef} id="main-content" className="flex-1">
        <div key={pathname} className="route-enter">
          {children}
        </div>
      </main>

      <footer ref={footerRef} className="on-dark bg-charcoal text-[#FBF4E8]">
        <div className="jali-band jali-band-dark" aria-hidden="true" />
        <div className="container-editorial py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-5">
              <Link to="/" className="brand-link inline-flex">
                <span className="brand-motion inline-flex">
                  <BrandMark inverted />
                </span>
              </Link>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openDrawer({ mode: 'stay' })}
                  className="btn-ivory px-6"
                >
                  Send inquiry
                </button>
                <a
                  href={HOTEL.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light px-6"
                >
                  <GoogleMapsIcon className="h-4 w-4 text-[#EADCC8]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="eyebrow-dark mb-4">Explore</p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-1 text-[14px] text-[#EADCC8]">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[40px] items-center hover:text-[#FBF4E8] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <p className="eyebrow-dark">Direct contact</p>
              <ul className="space-y-3 text-[14px] text-[#EADCC8]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#CBB6A0] shrink-0 mt-1" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.fullAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#CBB6A0] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <a
                    href={HOTEL.phoneHref}
                    className="tabular-nums hover:text-[#FBF4E8] transition-colors"
                  >
                    {HOTEL.phoneDisplay} ({HOTEL.phoneIntl})
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#CBB6A0] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <a
                    href={`mailto:${HOTEL.email}`}
                    className="break-all hover:text-[#FBF4E8] transition-colors"
                  >
                    {HOTEL.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[#FBF4E8]/15 pt-6 text-[12px] text-[#CBB6A0] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Maharaja Hotel, Sri Ganganagar.</span>
            <span className="tabular-nums">{HOTEL.plusCode}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

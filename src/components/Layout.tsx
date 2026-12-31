import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { HOTEL, NAV_LINKS } from '../data/hotelData';
import { lockBackgroundScroll, mountElasticScroll } from '../lib/motion';
import { BrandMark } from './BrandMark';
import { FloatingMotes } from './FloatingMotes';
import { GoogleMapsIcon } from './GoogleMapsIcon';
import { useInquiryDrawer } from './QuickInquiryDrawer';

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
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
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      setScrolled(currentY > 36);

      if (currentY <= 72) {
        setHeaderHidden(false);
      } else if (delta > 6 && !menuOpen) {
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
    const unlock = lockBackgroundScroll();
    closeBtnRef.current?.focus({ preventScroll: true });
    return unlock;
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const calmTop = isHome && !scrolled && !menuOpen;

  return (
    <div id="app-shell" className="min-h-screen flex flex-col bg-ivory text-espresso">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-burgundy focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <FloatingMotes />

      <header
        onFocusCapture={() => setHeaderHidden(false)}
        className={`${
          isHome ? 'fixed' : 'sticky'
        } left-0 right-0 top-0 z-40 transition-[transform,background-color,border-color,box-shadow] duration-300 ease-editorial ${
          headerHidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          calmTop
            ? 'border-b border-transparent bg-ivory/75 text-espresso backdrop-blur-[6px]'
            : 'border-b border-stone-border bg-alabaster/95 text-espresso backdrop-blur-[8px]'
        }`}
      >
        <div className="container-editorial">
          <div className="flex h-16 items-center justify-between gap-4">
            <Link
              to="/"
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
                onClick={() => openDrawer({ mode: 'stay' })}
                className="btn-primary min-h-[40px] px-5 py-2 whitespace-nowrap"
              >
                Reserve stay
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 bg-paper/80 text-espresso transition-colors hover:border-brass hover:text-brass-text active:scale-[0.94] ${
                menuOpen ? 'menu-toggle-open' : ''
              }`}
            >
              <span className="menu-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile / Tablet Navigation Drawer */}
      {menuOpen &&
        createPortal(
          <div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-drawer-enter fixed inset-0 z-[90] flex flex-col bg-ivory text-espresso xl:hidden"
          >
            <div className="container-editorial flex h-16 shrink-0 items-center justify-between border-b border-stone-border bg-paper/80">
              <Link to="/" onClick={() => setMenuOpen(false)} className="inline-flex min-h-[44px] items-center">
                <BrandMark compact />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="drawer-close inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/20 bg-paper text-espresso hover:border-brass hover:text-brass-text"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="container-editorial flex-1 overflow-y-auto py-8">
              <ul className="divide-y divide-stone-border border-b border-stone-border">
                {NAV_LINKS.map((link, idx) => (
                  <li
                    key={link.to}
                    className="mobile-drawer-item"
                    style={{ animationDelay: `${idx * 38}ms` }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[54px] items-center justify-between py-3 transition-colors ${
                          isActive ? 'text-brass-text font-medium' : 'text-espresso hover:text-brass-text'
                        }`
                      }
                    >
                      <span className="font-serif text-3xl font-normal">{link.label}</span>
                      <span className="text-[12px] font-medium text-brass-text tabular-nums">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-4">
                <a
                  href={HOTEL.phoneHref}
                  className="flex min-h-[48px] items-center gap-3 text-[15px] font-medium text-espresso tabular-nums"
                >
                  <Phone className="h-4 w-4 text-brass-text" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.phoneIntl}</span>
                </a>
                <p className="flex items-start gap-3 text-[13px] leading-relaxed text-umber">
                  <MapPin className="h-4 w-4 shrink-0 text-brass-text mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.fullAddress}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openDrawer({ mode: 'stay' });
                  }}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-espresso px-6 py-2.5 text-[14px] font-medium text-paper transition-colors hover:bg-espresso/90 active:scale-[0.97] mt-4"
                >
                  Reservation inquiry
                </button>
              </div>
            </nav>
          </div>,
          document.body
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

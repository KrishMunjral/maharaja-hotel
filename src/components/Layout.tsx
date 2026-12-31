import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { HOTEL, NAV_LINKS } from '../data/hotelData';
import { BrandMark } from './BrandMark';
import { GoogleMapsIcon } from './GoogleMapsIcon';
import { ScrollProgress } from './ScrollProgress';

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      closeBtnRef.current?.focus({ preventScroll: true });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const overHero = isHome && !scrolled && !menuOpen;

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-espresso">
      <ScrollProgress />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[2px] focus:bg-burgundy focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <header
        className={`${
          isHome ? 'fixed' : 'sticky'
        } left-0 right-0 top-0 z-40 transition-colors duration-300 ${
          overHero
            ? 'on-dark border-b border-[#F5F0E8]/15 bg-charcoal/55 text-[#F5F0E8] backdrop-blur-[6px]'
            : 'border-b border-stone-border bg-ivory/95 text-espresso backdrop-blur-[6px]'
        }`}
      >
        <div className="container-editorial">
          <div className="flex h-20 items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center shrink-0 focus-visible:outline-offset-4"
              aria-label="Maharaja Hotel, Sri Ganganagar — Home"
            >
              <BrandMark inverted={overHero} compact />
            </Link>

            <nav aria-label="Primary" className="hidden xl:flex items-center gap-6">
              {NAV_LINKS.slice(0, 7).map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative inline-flex min-h-[44px] items-center text-[14px] font-medium transition-colors whitespace-nowrap ${
                      overHero
                        ? isActive
                          ? 'text-[#F5F0E8]'
                          : 'text-[#D8CFC3] hover:text-[#F5F0E8]'
                        : isActive
                          ? 'text-burgundy'
                          : 'text-umber hover:text-espresso'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-2 left-0 right-0 h-[1.5px] ${
                            overHero ? 'bg-brass-light' : 'bg-burgundy'
                          }`}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-5 shrink-0">
              <a
                href={HOTEL.phoneHref}
                className={`inline-flex min-h-[44px] items-center gap-2 text-[14px] font-medium tabular-nums whitespace-nowrap transition-colors ${
                  overHero
                    ? 'text-[#F5F0E8] hover:text-brass-light'
                    : 'text-espresso hover:text-burgundy'
                }`}
              >
                <Phone
                  className={`h-4 w-4 ${overHero ? 'text-[#D8CFC3]' : 'text-umber'}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{HOTEL.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className={`inline-flex min-h-[44px] items-center justify-center rounded-[2px] px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                  overHero
                    ? 'bg-ivory text-espresso hover:bg-brass-pale'
                    : 'bg-burgundy text-paper hover:bg-burgundy-dark'
                }`}
              >
                Reserve stay
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors ${
                overHero
                  ? 'border-[#F5F0E8]/30 text-[#F5F0E8] hover:border-brass-light hover:text-brass-light'
                  : 'border-stone-border text-espresso hover:border-burgundy hover:text-burgundy'
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile / Tablet Navigation Drawer (portaled to body) */}
      {menuOpen &&
        createPortal(
          <div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[70] flex flex-col bg-charcoal text-[#F5F0E8] on-dark xl:hidden"
          >
            <div className="container-editorial flex h-20 shrink-0 items-center justify-between border-b border-[#F5F0E8]/15">
              <Link to="/" onClick={() => setMenuOpen(false)} className="inline-flex min-h-[44px] items-center">
                <BrandMark inverted compact />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F0E8]/30 text-[#F5F0E8] hover:border-brass-light hover:text-brass-light transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="container-editorial flex-1 overflow-y-auto py-8">
              <ul className="divide-y divide-[#F5F0E8]/15 border-b border-[#F5F0E8]/15">
                {NAV_LINKS.map((link, idx) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-[54px] items-center justify-between py-3 transition-colors ${
                          isActive ? 'text-brass-light' : 'text-[#F5F0E8] hover:text-brass-light'
                        }`
                      }
                    >
                      <span className="font-serif text-3xl font-normal">{link.label}</span>
                      <span className="text-[11px] font-medium tracking-editorial text-[#C7BCB0] tabular-nums">
                        0{idx + 1}
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-4">
                <a
                  href={HOTEL.phoneHref}
                  className="flex min-h-[48px] items-center gap-3 text-[15px] text-[#F5F0E8] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
                  <span>{HOTEL.phoneIntl}</span>
                </a>
                <p className="flex items-start gap-3 text-[13px] leading-relaxed text-[#C7BCB0]">
                  <MapPin className="h-4 w-4 shrink-0 text-brass-light mt-0.5" aria-hidden="true" />
                  <span>{HOTEL.fullAddress}</span>
                </p>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full mt-4"
                >
                  Reservation Inquiry
                </Link>
              </div>
            </nav>
          </div>,
          document.body
        )}

      <main id="main-content" className="flex-1 pb-[68px] sm:pb-0">
        <div key={pathname} className="route-enter">
          {children}
        </div>
      </main>

      <footer className="on-dark border-t border-brass/30 bg-charcoal text-[#F5F0E8] pb-[68px] sm:pb-0">
        <div className="jali-rule opacity-60" aria-hidden="true" />
        <div className="container-editorial py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-5">
              <BrandMark inverted />
              <p className="max-w-sm text-[14px] leading-relaxed text-[#D8CFC3]">
                Suratgarh Road (NH 62), Hardeep Colony near Shiv Circle, Sri Ganganagar. Distinct
                property from sister branches in Suratgarh.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link to="/contact" className="btn-ivory px-5">
                  Send inquiry
                </Link>
                <a
                  href={HOTEL.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light px-5"
                >
                  <GoogleMapsIcon className="h-4 w-4 text-[#D8CFC3]" />
                  <span>Directions</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="eyebrow-dark mb-4">Explore</p>
              <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-1 text-[14px] text-[#D8CFC3]">
                {NAV_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="inline-flex min-h-[40px] items-center hover:text-[#F5F0E8] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <p className="eyebrow-dark">Direct contact</p>
              <ul className="space-y-3 text-[14px] text-[#D8CFC3]">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#B8ABA0] shrink-0 mt-1" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.fullAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#B8ABA0] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <a
                    href={HOTEL.phoneHref}
                    className="tabular-nums hover:text-[#F5F0E8] transition-colors"
                  >
                    {HOTEL.phoneDisplay} ({HOTEL.phoneIntl})
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#B8ABA0] shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <a
                    href={`mailto:${HOTEL.email}`}
                    className="break-all hover:text-[#F5F0E8] transition-colors"
                  >
                    {HOTEL.email}
                  </a>
                </li>
              </ul>
              <p className="pt-2 text-[12px] leading-relaxed text-[#B8ABA0]">
                Plus Code: <span className="tabular-nums">{HOTEL.plusCode}</span>
                <br />
                Check-in and check-out timings confirmed directly by reception.
              </p>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[#F5F0E8]/15 pt-6 text-[12px] text-[#B8ABA0] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Maharaja Hotel, Sri Ganganagar.</span>
            <span>Concept wordmark and preview build; disputed details marked for owner review.</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Action Bar (Call / Map / Reserve) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#F5F0E8]/15 bg-charcoal text-[#F5F0E8] sm:hidden on-dark"
        aria-label="Quick hotel actions"
      >
        <div className="grid grid-cols-3 divide-x divide-[#F5F0E8]/15">
          <a
            href={HOTEL.phoneHref}
            className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-[12px] font-medium hover:bg-charcoal-soft"
          >
            <Phone className="h-4 w-4 text-[#D8CFC3]" strokeWidth={1.5} aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={HOTEL.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[60px] flex-col items-center justify-center gap-1 text-[12px] font-medium hover:bg-charcoal-soft"
          >
            <GoogleMapsIcon className="h-4 w-4 text-[#D8CFC3]" />
            <span>Map</span>
          </a>
          <Link
            to="/contact"
            className="flex min-h-[60px] flex-col items-center justify-center gap-1 bg-burgundy text-[12px] font-medium text-paper hover:bg-burgundy-light"
          >
            <span>Reserve</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

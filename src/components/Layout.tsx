import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { HOTEL, NAV_LINKS } from '../data/hotelData';
import { BrandMark } from './BrandMark';
import { GoogleMapsIcon } from './GoogleMapsIcon';

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollYRef = useRef(0);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setHeaderHidden(false);
    lastScrollYRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;

      setScrolled(currentY > 40);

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
    if (menuOpen) {
      setHeaderHidden(false);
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-burgundy focus:px-5 focus:py-3 focus:text-[14px] focus:font-medium focus:text-paper"
      >
        Skip to main content
      </a>

      <header
        onFocusCapture={() => setHeaderHidden(false)}
        className={`${
          isHome ? 'fixed' : 'sticky'
        } left-0 right-0 top-0 z-40 transition-[transform,background-color,border-color,color] duration-300 ease-editorial ${
          headerHidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          overHero
            ? 'on-dark border-b border-[#F5F0E8]/15 bg-charcoal/55 text-[#F5F0E8] backdrop-blur-[6px]'
            : 'border-b border-stone-border bg-ivory/95 text-espresso backdrop-blur-[6px]'
        }`}
      >
        <div className="container-editorial">
          <div className="flex h-16 items-center justify-between gap-4">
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
                          className={`absolute bottom-2 left-0 right-0 h-[1.5px] rounded-full ${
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
                className={`inline-flex min-h-[40px] items-center justify-center rounded-xl px-5 py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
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
              className={`xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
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

      {/* Full-screen Mobile / Tablet Navigation Drawer */}
      {menuOpen &&
        createPortal(
          <div
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[70] flex flex-col bg-charcoal text-[#F5F0E8] on-dark xl:hidden"
          >
            <div className="container-editorial flex h-16 shrink-0 items-center justify-between border-b border-[#F5F0E8]/15">
              <Link to="/" onClick={() => setMenuOpen(false)} className="inline-flex min-h-[44px] items-center">
                <BrandMark inverted compact />
              </Link>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F5F0E8]/30 text-[#F5F0E8] hover:border-brass-light hover:text-brass-light transition-colors"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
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
                      <span className="text-[12px] font-medium text-[#B8ABA0] tabular-nums">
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
                  <Phone className="h-4 w-4 text-[#D8CFC3]" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.phoneIntl}</span>
                </a>
                <p className="flex items-start gap-3 text-[13px] leading-relaxed text-[#B8ABA0]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#D8CFC3] mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{HOTEL.fullAddress}</span>
                </p>
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full mt-4"
                >
                  Reservation inquiry
                </Link>
              </div>
            </nav>
          </div>,
          document.body
        )}

      <main id="main-content" className="flex-1">
        <div key={pathname} className="route-enter">
          {children}
        </div>
      </main>

      <footer className="on-dark border-t border-brass/30 bg-charcoal text-[#F5F0E8]">
        <div className="jali-rule opacity-60" aria-hidden="true" />
        <div className="container-editorial py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5 space-y-5">
              <BrandMark inverted />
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
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-[#F5F0E8]/15 pt-6 text-[12px] text-[#B8ABA0] sm:flex-row sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} Maharaja Hotel, Sri Ganganagar.</span>
            <span className="tabular-nums">{HOTEL.plusCode}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

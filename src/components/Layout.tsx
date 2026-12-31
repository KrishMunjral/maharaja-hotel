import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  BedDouble,
  CalendarCheck,
  HelpCircle,
  Home as HomeIcon,
  Images,
  Info,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { HOTEL, LEGAL_LINKS, NAV_LINKS } from '../data/hotelData';
import { mountElasticScroll, mountHeroParallax, mountMagneticButtons } from '../lib/motion';
import { BrandMark } from './BrandMark';
import { FloatingMotes } from './FloatingMotes';
import { useInquiryDrawer } from './QuickInquiryDrawer';

const MENU_ICONS: Record<string, LucideIcon> = {
  '/': HomeIcon,
  '/about': Info,
  '/rooms': BedDouble,
  '/dining': UtensilsCrossed,
  '/gallery': Images,
  '/facilities': LayoutGrid,
  '/location': MapPin,
  '/contact': Phone,
  '/faq': HelpCircle,
  '/privacy': ShieldCheck,
};

const COMPACT_GRID_LINKS = NAV_LINKS; // Exact 3×3 symmetric grid in user's chosen order

export function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [headerHidden, setHeaderHidden] = useState(false);
  const anchorYRef = useRef(0);
  const lastDirRef = useRef<'up' | 'down'>('up');
  const lastRawYRef = useRef(0);
  const mainRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const { openDrawer } = useInquiryDrawer();

  useEffect(() => {
    setMenuOpen(false);
    setHeaderHidden(false);
    anchorYRef.current = 0;
    lastRawYRef.current = 0;
    lastDirRef.current = 'up';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    return mountElasticScroll(mainRef.current, footerRef.current);
  }, []);

  useEffect(() => {
    return mountMagneticButtons();
  }, []);

  useEffect(() => {
    return mountHeroParallax();
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      if (menuOpen) {
        setHeaderHidden(false);
        return;
      }
      const currentY = Math.max(0, window.scrollY);
      const step = currentY - lastRawYRef.current;

      if (currentY <= 72) {
        setHeaderHidden(false);
        anchorYRef.current = currentY;
        lastDirRef.current = 'up';
      } else if (step !== 0) {
        const dir: 'up' | 'down' = step > 0 ? 'down' : 'up';
        if (dir !== lastDirRef.current) {
          anchorYRef.current = lastRawYRef.current;
          lastDirRef.current = dir;
        }
        const traveled = currentY - anchorYRef.current;
        if (traveled > 18) {
          setHeaderHidden(true);
          anchorYRef.current = currentY;
        } else if (traveled < -14) {
          setHeaderHidden(false);
          anchorYRef.current = currentY;
        }
      }

      lastRawYRef.current = currentY;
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

    const savedY = window.scrollY;
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehaviorY = 'none';
    document.body.style.overflow = 'hidden';
    document.body.style.overscrollBehaviorY = 'none';
    document.body.style.touchAction = 'none';
    document.body.dataset.scrollLocked = '1';

    const mainEl = mainRef.current;
    const footerEl = footerRef.current;
    mainEl?.setAttribute('inert', '');
    mainEl?.setAttribute('aria-hidden', 'true');
    footerEl?.setAttribute('inert', '');
    footerEl?.setAttribute('aria-hidden', 'true');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        menuBtnRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = '';
      document.documentElement.style.overscrollBehaviorY = '';
      document.body.style.overflow = '';
      document.body.style.overscrollBehaviorY = '';
      document.body.style.touchAction = '';
      delete document.body.dataset.scrollLocked;
      mainEl?.removeAttribute('inert');
      mainEl?.removeAttribute('aria-hidden');
      footerEl?.removeAttribute('inert');
      footerEl?.removeAttribute('aria-hidden');
      if (window.scrollY !== savedY) {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      }
      window.removeEventListener('keydown', onKeyDown);
    };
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
                  <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>Reserve stay</span>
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

          {/* Compact 3×3 icon-tile floating dropdown menu (instant visual scanning) */}
          {menuOpen && (
            <nav
              id="compact-nav-menu"
              aria-label="Mobile navigation"
              className="dropdown-menu-enter xl:hidden absolute right-4 sm:right-8 top-[calc(100%+10px)] z-[85] w-[min(calc(100vw-2rem),344px)] rounded-3xl border border-stone-border bg-paper p-3.5 text-espresso shadow-[0_24px_60px_-20px_rgba(35,30,26,0.28)]"
            >
              <ul className="grid grid-cols-3 gap-1.5">
                {COMPACT_GRID_LINKS.map((link, idx) => {
                  const Icon = MENU_ICONS[link.to] ?? HomeIcon;
                  return (
                    <li
                      key={link.to}
                      className="mobile-drawer-item"
                      style={{ animationDelay: `${idx * 18}ms` }}
                    >
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex min-h-[68px] flex-col items-center justify-center gap-1.5 rounded-2xl px-1.5 py-2.5 text-center transition-colors ${
                            isActive
                              ? 'bg-alabaster font-semibold text-burgundy'
                              : 'text-espresso hover:bg-ivory hover:text-burgundy'
                          }`
                        }
                      >
                        <Icon className="h-[20px] w-[20px] shrink-0 text-burgundy" strokeWidth={1.65} aria-hidden="true" />
                        <span className="text-[12px] font-medium leading-tight">{link.label}</span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 flex items-center gap-2 border-t border-stone-border pt-3">
                <a
                  href={HOTEL.phoneHref}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border border-stone-border bg-ivory px-3 text-[13px] font-medium text-espresso transition-colors hover:border-brass"
                >
                  <Phone className="h-3.5 w-3.5 text-burgundy" strokeWidth={1.7} aria-hidden="true" />
                  <span>Call</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openDrawer({ mode: 'stay' });
                  }}
                  className="inline-flex min-h-[42px] flex-[1.6] items-center justify-center gap-1.5 rounded-full bg-burgundy px-4 text-[13px] font-medium text-paper transition-colors hover:bg-burgundy-dark active:scale-[0.97]"
                >
                  <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  <span>Reserve stay</span>
                </button>
              </div>

              <div className="mt-2 flex justify-center">
                <NavLink
                  to={LEGAL_LINKS[0].to}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium text-umber transition-colors hover:text-burgundy"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-brass-text" strokeWidth={1.6} aria-hidden="true" />
                  <span>{LEGAL_LINKS[0].label}</span>
                </NavLink>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Soft click-outside backdrop locking background scroll & interaction */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          onTouchMove={(e) => e.preventDefault()}
          onWheel={(e) => e.preventDefault()}
          className="drawer-backdrop xl:hidden fixed inset-0 z-[70] touch-none select-none overscroll-none bg-[#191613]/25"
        />
      )}

      <main ref={mainRef} id="main-content" className="flex-1">
        <div key={pathname} className="route-enter">
          {children}
        </div>
      </main>

      <footer ref={footerRef} className="on-dark bg-charcoal text-[#FBF4E8]">
        <div className="jali-band jali-band-dark" aria-hidden="true" />
        <div className="container-editorial py-10 lg:py-12">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[14px] text-[#EADCC8]">
              {[...NAV_LINKS, ...LEGAL_LINKS].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[38px] items-center hover:text-[#FBF4E8] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-7 flex flex-col items-center gap-2 border-t border-[#FBF4E8]/15 pt-6 text-center text-[12px] text-[#CBB6A0] sm:flex-row sm:justify-between sm:text-left">
            <span>© {new Date().getFullYear()} Maharaja Hotel, Sri Ganganagar.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <a
                href={HOTEL.phoneHref}
                className="inline-flex items-center gap-1.5 tabular-nums hover:text-[#FBF4E8] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{HOTEL.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${HOTEL.email}`}
                className="inline-flex items-center gap-1.5 break-all hover:text-[#FBF4E8] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{HOTEL.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{HOTEL.plusCode}</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

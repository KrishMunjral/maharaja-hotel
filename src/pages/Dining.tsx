import { ArrowRight, Clock, Info, Phone, UtensilsCrossed, Wine } from 'lucide-react';
import { assetUrl, HOTEL } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';
import { Reveal } from '../components/Reveal';

export function Dining() {
  const { openDrawer } = useInquiryDrawer();
  usePageMeta({
    title: 'Restaurant & Madira Bar | Maharaja Hotel, Sri Ganganagar',
    description:
      'Dine at the in-house restaurant and unwind at Madira Bar inside Maharaja Hotel, Suratgarh Road, Sri Ganganagar. Private family booths, room service, and direct dining inquiries.',
    path: '/dining',
    breadcrumbName: 'Restaurant & Dining',
  });

  return (
    <div>
      {/* Editorial Dining Hero */}
      <section className="on-dark relative flex min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] items-end overflow-hidden bg-charcoal text-[#F5F0E8]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={assetUrl('images/restaurant-hall.webp')}
            alt=""
            width={1024}
            height={683}
            fetchPriority="high"
            className="hero-image-settle h-full w-full object-cover object-center"
          />
          <div className="dining-hero-scrim absolute inset-0" />
        </div>

        <div className="container-editorial relative z-10 py-16 sm:py-24">
          <p className="hero-rise eyebrow-dark">Dining &amp; Lounge</p>
          <h1 className="hero-rise-delay-1 mt-3 max-w-3xl font-serif text-[clamp(2.5rem,5.2vw,4.4rem)] leading-[1.06] text-[#F5F0E8]">
            The Restaurant &amp; Madira Bar
          </h1>
          <div className="hero-rule-draw mt-6 h-[1px] w-20 bg-brass-light" aria-hidden="true" />
          <p className="hero-rise-delay-2 mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[#E6DDD1]">
            Both an in-house restaurant and the dedicated Madira Bar operate on site at Maharaja
            Hotel Sri Ganganagar — confirmed on Google Maps and the official Sri Ganganagar page.
          </p>
        </div>
      </section>

      {/* Main Restaurant Section */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow flex items-center gap-2">
                <UtensilsCrossed className="h-3.5 w-3.5 text-burgundy" aria-hidden="true" />
                <span>In-House Dining</span>
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Main Dining Hall &amp; Private Family Booth
              </h2>
              <div className="mt-5 h-[1px] w-14 bg-brass" aria-hidden="true" />
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-umber">
                Anchored by deep burgundy booth seating, carved white jali lattice panels, and a
                curved ceiling cove, the restaurant welcomes overnight guests, families, and local
                diners. A separate enclosed leatherette booth provides comfortable group seating for
                private family meals.
              </p>
              <p className="mt-4 text-[15px] leading-[1.72] text-umber">
                24/7 in-room dining delivery is listed on both Google Maps and the hotel&rsquo;s
                official Sri Ganganagar webpage.
              </p>

              <div className="mt-7 rounded-2xl border border-stone-border bg-alabaster p-5 text-[13px] leading-relaxed text-espresso">
                <p className="flex items-center gap-2 font-medium text-burgundy">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Dining Hours &amp; Menu</span>
                </p>
                <p className="mt-2 text-umber">
                  Official opening hours and menu items are not published on Google Maps or the
                  hotel&rsquo;s Sri Ganganagar webpage. Call{' '}
                  <a href={HOTEL.phoneHref} className="font-medium text-espresso underline tabular-nums">
                    {HOTEL.phoneDisplay}
                  </a>{' '}
                  to confirm current service timings and menu availability.
                </p>
              </div>
            </Reveal>

            <Reveal variant="curtain" className="lg:col-span-7" delayMs={100}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal sm:col-span-2">
                  <img
                    src={assetUrl('images/restaurant-classic.webp')}
                    alt="Warmly illuminated dining tables and booth seating inside Maharaja Hotel restaurant"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal sm:col-span-2">
                  <img
                    src={assetUrl('images/restaurant-booth.webp')}
                    alt="Private group and family dining booth with dark leatherette banquettes and gold table runner"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Madira Bar Showcase (Charcoal Band) */}
      <section className="on-dark bg-charcoal py-20 sm:py-28 text-[#F5F0E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal variant="curtain" className="lg:col-span-7 lg:order-2">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-[#F5F0E8]/15 sm:col-span-12">
                  <img
                    src={assetUrl('images/madira-bar-counter.webp')}
                    alt="Madira Bar illuminated counter and lounge area at Maharaja Hotel Sri Ganganagar"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#F5F0E8]/15 sm:col-span-12">
                  <img
                    src={assetUrl('images/madira-bar-lounge.webp')}
                    alt="Curved wood armchairs and round tables inside Madira Bar lounge"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5 lg:order-1" delayMs={80}>
              <p className="eyebrow-dark flex items-center gap-2">
                <Wine className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lounge &amp; Bar</span>
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-[#F5F0E8]">
                Madira Bar
              </h2>
              <div className="mt-5 h-[1px] w-14 bg-brass-light" aria-hidden="true" />
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-[#D8CFC3]">
                Accessible directly from the main Suratgarh Road frontage beneath dedicated{' '}
                <em>BAR</em> signage, Madira Bar pairs warm wood round tables, cushioned lounge
                seating, and an illuminated bar counter for evening gatherings.
              </p>
              <p className="mt-4 text-[13px] leading-relaxed text-[#C7BCB0]">
                Service hours, beverage menu, and statutory age-verification requirements are
                managed directly on site.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => openDrawer({ mode: 'dining' })}
                  className="btn-ivory group whitespace-nowrap"
                >
                  <span>Table Inquiry</span>
                  <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
                </button>
                <a href={HOTEL.phoneHref} className="btn-outline-light whitespace-nowrap">
                  <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
                  <span className="tabular-nums">{HOTEL.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Editorial Honesty Note on Menu & Photography */}
      <section className="border-t border-stone-border bg-alabaster py-14">
        <div className="container-editorial">
          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-border bg-paper p-6 sm:p-8 max-w-4xl">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
            <div className="text-[14px] leading-relaxed text-umber">
              <p className="font-medium text-espresso">No Fabricated Menus or Dish Photos</p>
              <p className="mt-1.5">
                All photographs on this page depict the real Maharaja Hotel Sri Ganganagar dining
                hall, private booth, and Madira Bar. No stock food photography or unverified menu
                dishes are shown — official menu pricing and operating hours will be published once
                provided directly by hotel management.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

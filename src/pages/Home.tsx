import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Calendar,
  CalendarCheck,
  Car,
  Clock,
  Coffee,
  MapPin,
  Phone,
  Star,
  Users,
  UtensilsCrossed,
  Wifi,
  Wind,
  Wine,
} from 'lucide-react';
import {
  assetUrl,
  formatINR,
  HOTEL,
  NEARBY_LANDMARKS,
  ROOM_CATEGORIES,
} from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { ArchCrest } from '../components/ArchCrest';
import { GoogleMapsIcon } from '../components/GoogleMapsIcon';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';

const HOME_FACILITIES = [
  { icon: Wifi, label: 'Free Wi-Fi' },
  { icon: Wind, label: 'Air-conditioned' },
  { icon: Car, label: 'Free parking' },
  { icon: UtensilsCrossed, label: 'Restaurant' },
  { icon: Wine, label: 'Madira Bar' },
  { icon: Coffee, label: 'Free breakfast' },
  { icon: Clock, label: '24/7 room service' },
  { icon: Accessibility, label: 'Accessible entry' },
] as const;

export function Home() {
  const { openDrawer } = useInquiryDrawer();
  const [quickIn, setQuickIn] = useState('');
  const [quickOut, setQuickOut] = useState('');
  const [quickGuests, setQuickGuests] = useState(2);

  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const handleQuickStay = (e: React.FormEvent) => {
    e.preventDefault();
    openDrawer({
      mode: 'stay',
      checkIn: quickIn || undefined,
      checkOut: quickOut && (!quickIn || quickOut > quickIn) ? quickOut : undefined,
      guests: quickGuests,
    });
  };

  usePageMeta({
    title: 'Maharaja Hotel, Sri Ganganagar | Hotel on Suratgarh Road, Rajasthan',
    description:
      'Maharaja Hotel on Suratgarh Road (NH 62), Hardeep Colony near Shiv Circle, Sri Ganganagar, Rajasthan 335001. Rooms, in-house restaurant, Madira Bar, free Wi-Fi and parking. Call 0154 401 5955.',
    path: '/',
  });

  return (
    <div>
      {/* 1. Original Illustrated Heritage Courtyard Hero */}
      <section
        id="hero-top"
        className="relative flex min-h-[540px] sm:min-h-[640px] lg:min-h-[700px] items-center justify-center overflow-hidden bg-ivory pt-16"
      >
        <div
          data-parallax="0.16"
          className="hero-parallax-wrap pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <img
            src={assetUrl('images/hero-courtyard.webp')}
            alt=""
            width={1344}
            height={756}
            fetchPriority="high"
            decoding="sync"
            className="hero-drift h-full w-full object-cover object-bottom"
          />
          <div
            className="absolute inset-0 sm:opacity-40"
            style={{
              background:
                'radial-gradient(ellipse 68% 58% at 50% 42%, rgba(251,244,232,0.92) 0%, rgba(251,244,232,0.45) 58%, rgba(251,244,232,0) 100%)',
            }}
          />
          <div className="hero-illustration-fade absolute inset-0" />
        </div>

        <div className="container-editorial relative z-10 flex flex-col items-center py-12 text-center sm:py-16 lg:-mt-16">
          <ArchCrest />

          <SplitHeadline
            text="Maharaja Hotel"
            baseDelayMs={110}
            staggerMs={80}
            className="mt-4 font-serif text-[clamp(3.2rem,8vw,6.2rem)] font-medium leading-[0.98] tracking-[-0.02em] text-espresso"
          />

          <p className="hero-rise-delay-2 mt-4 font-serif text-[clamp(1.25rem,2.4vw,1.65rem)] font-normal text-burgundy">
            Rooms, Restaurant &amp; Madira Bar
          </p>

          <a
            href={HOTEL.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hero-rise-delay-2 mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full bg-paper/80 px-4 py-1.5 text-[14px] font-medium text-umber transition-colors hover:text-burgundy"
          >
            <GoogleMapsIcon className="h-3.5 w-3.5 shrink-0 text-burgundy" />
            <span>Suratgarh Road, Sri Ganganagar</span>
          </a>

          <div className="hero-rise-delay-3 mt-7 flex flex-col items-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openDrawer({ mode: 'stay' })}
              className="btn-primary w-full sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" strokeWidth={1.65} aria-hidden="true" />
              <span>Reserve a stay</span>
              <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <a href={HOTEL.phoneHref} className="btn-outline-dark w-full bg-paper/80 sm:w-auto">
              <Phone className="h-4 w-4 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <span className="tabular-nums">{HOTEL.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Architectural Jali Lattice Frieze (exact inline SVG diamond weave) */}
      <div className="jali-band" aria-hidden="true" />

      {/* Instant Inline Stay Quick-Bar (understood in 2 seconds) */}
      <section aria-label="Check stay dates and rates" className="bg-ivory pt-8 sm:pt-10">
        <div className="container-editorial">
          <form
            onSubmit={handleQuickStay}
            className="grid grid-cols-2 items-center gap-4 rounded-3xl border border-stone-border bg-paper p-4 shadow-[0_14px_34px_-24px_rgba(35,30,26,0.28)] sm:p-5 md:grid-cols-[1fr_1fr_0.85fr_auto] md:gap-0"
          >
            <label className="flex min-w-0 cursor-pointer items-center gap-3 md:pr-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alabaster text-burgundy">
                <Calendar className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-umber">
                  Check-in
                </span>
                <input
                  type="date"
                  min={today}
                  value={quickIn}
                  onChange={(e) => {
                    const v = e.target.value;
                    setQuickIn(v);
                    if (quickOut && v && quickOut <= v) setQuickOut('');
                  }}
                  className="mt-0.5 w-full min-w-0 bg-transparent text-[14px] font-semibold text-espresso focus:outline-none tabular-nums"
                />
              </span>
            </label>

            <label className="flex min-w-0 cursor-pointer items-center gap-3 md:border-l md:border-stone-border md:px-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alabaster text-burgundy">
                <Calendar className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-umber">
                  Check-out
                </span>
                <input
                  type="date"
                  min={quickIn || today}
                  value={quickOut}
                  onChange={(e) => setQuickOut(e.target.value)}
                  className="mt-0.5 w-full min-w-0 bg-transparent text-[14px] font-semibold text-espresso focus:outline-none tabular-nums"
                />
              </span>
            </label>

            <label className="flex min-w-0 cursor-pointer items-center gap-3 md:border-l md:border-stone-border md:px-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alabaster text-burgundy">
                <Users className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-umber">
                  Guests
                </span>
                <select
                  value={quickGuests}
                  onChange={(e) => setQuickGuests(Number(e.target.value) || 2)}
                  className="mt-0.5 w-full min-w-0 bg-transparent text-[14px] font-semibold text-espresso focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <button
              type="submit"
              className="btn-primary w-full whitespace-nowrap px-6 md:ml-4 md:w-auto"
            >
              <span>Check rates</span>
              <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </form>
        </div>
      </section>

      {/* 2. Rooms & Suites — all 3 rooms inline */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial">
          <Reveal variant="up" className="flex w-full flex-col items-center text-center">
            <ArchCrest />
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.08] text-espresso">
              Rooms &amp; Suites
            </h2>
            <p className="mt-2 text-[14px] font-medium text-umber">
              Maharaja Suite · Super Deluxe · Deluxe
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ROOM_CATEGORIES.map((room, i) => (
              <Reveal key={room.id} delayMs={i * 85} variant="card" className="flex">
                <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-stone-border bg-paper p-3 transition-[border-color,box-shadow,transform] duration-300 ease-editorial hover:-translate-y-1.5 hover:border-espresso/30 hover:shadow-[0_18px_38px_-20px_rgba(35,30,26,0.22)]">
                  <div className="overflow-hidden rounded-2xl bg-charcoal">
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className={`aspect-[4/3] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.05] group-hover:-rotate-[0.6deg] ${
                        room.objectPosition ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-2 pt-5">
                    <div>
                      <p className="text-[12px] font-medium text-brass-text tabular-nums">
                        {room.code}
                      </p>
                      <h3 className="font-serif text-[26px] leading-tight text-espresso">
                        {room.name}
                      </h3>
                      <p className="mt-1 text-[13px] font-medium text-umber tabular-nums">
                        From {formatINR(room.priceSingle)} / night
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDrawer({ mode: 'stay', room: room.name })}
                      className="btn-outline-dark"
                    >
                      Book
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Deep Royal Garnet Band — Restaurant & Madira Bar */}
      <section className="on-dark warm-gradient-band bg-charcoal py-20 sm:py-24 text-[#FBF4E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal variant="left" className="flex flex-col items-start lg:col-span-5">
              <ArchCrest inverted />
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] text-[#FBF4E8]">
                Restaurant &amp; Madira Bar
              </h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/dining" className="btn-ivory group">
                  <span>Explore dining</span>
                  <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openDrawer({ mode: 'dining' })}
                  className="btn-outline-light"
                >
                  Table inquiry
                </button>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 lg:col-span-7">
              <Reveal variant="curtain" className="sm:col-span-12">
                <div className="arch-frame group overflow-hidden bg-charcoal-soft">
                  <img
                    src={assetUrl('images/restaurant-hall.webp')}
                    alt="Maharaja Hotel restaurant with burgundy booths and carved white jali screens"
                    width={1024}
                    height={683}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
              <Reveal variant="card" delayMs={80} className="sm:col-span-6">
                <div className="group overflow-hidden rounded-3xl border border-[#FBF4E8]/15">
                  <img
                    src={assetUrl('images/restaurant-booth.webp')}
                    alt="Private family dining booth with leatherette seating"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
              <Reveal variant="card" delayMs={160} className="sm:col-span-6">
                <div className="group overflow-hidden rounded-3xl border border-[#FBF4E8]/15">
                  <img
                    src={assetUrl('images/madira-bar-counter.webp')}
                    alt="Madira Bar illuminated counter and lounge"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Amenities Strip */}
      <section className="border-b border-stone-border bg-alabaster py-20">
        <div className="container-editorial">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-espresso">
              Verified amenities
            </h2>
            <Link to="/facilities" className="link-underline group shrink-0">
              <span>All facilities</span>
              <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 items-stretch gap-3 sm:gap-4 md:grid-cols-4">
            {HOME_FACILITIES.map(({ icon: Icon, label }, idx) => (
              <Reveal key={label} variant="row" delayMs={idx * 45} className="flex h-full min-w-0">
                <div className="flex h-full min-h-[104px] w-full min-w-0 flex-col items-center justify-center gap-2.5 rounded-2xl border border-stone-border bg-paper px-3 py-4 text-center transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-espresso/30 sm:min-h-[78px] sm:flex-row sm:justify-start sm:gap-3.5 sm:px-5 sm:text-left">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-alabaster text-burgundy"
                    aria-hidden="true"
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 font-serif text-[17px] leading-snug text-espresso sm:text-[19px] lg:text-[21px]">
                    {label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Property Gallery Mosaic */}
      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] text-espresso">
              Inside Maharaja Hotel
            </h2>
            <Link to="/gallery" className="link-underline group shrink-0">
              <span>Open gallery</span>
              <ArrowRight className="arrow-nudge h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            <Reveal variant="focus" className="flex lg:col-span-4">
              <Link
                to="/gallery"
                className="group w-full overflow-hidden rounded-3xl border border-stone-border bg-charcoal"
              >
                <img
                  src={assetUrl('images/exterior-elevation.webp')}
                  alt="Maharaja Hotel Sri Ganganagar building facade on Suratgarh Road"
                  width={960}
                  height={1137}
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                />
              </Link>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              <Reveal variant="focus" delayMs={80} className="sm:col-span-2">
                <Link
                  to="/gallery"
                  className="group block overflow-hidden rounded-3xl border border-stone-border bg-charcoal"
                >
                  <img
                    src={assetUrl('images/restaurant-classic.webp')}
                    alt="Warm illuminated restaurant dining floor"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </Link>
              </Reveal>
              <Reveal variant="focus" delayMs={150}>
                <Link
                  to="/gallery"
                  className="group block h-full overflow-hidden rounded-3xl border border-stone-border bg-charcoal"
                >
                  <img
                    src={assetUrl('images/madira-bar-lounge.webp')}
                    alt="Madira Bar lounge seating area"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </Link>
              </Reveal>
              <Reveal variant="focus" delayMs={220}>
                <Link
                  to="/gallery"
                  className="group block h-full overflow-hidden rounded-3xl border border-stone-border bg-charcoal"
                >
                  <img
                    src={assetUrl('images/exterior-facade.webp')}
                    alt="Daylight angle of Maharaja Hotel facade"
                    width={1100}
                    height={792}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Deep Royal Garnet Band — Visit Us & Map */}
      <section className="on-dark warm-gradient-band bg-charcoal py-20 sm:py-24 text-[#FBF4E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Reveal variant="left">
                <ArchCrest inverted />
                <h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] text-[#FBF4E8]">
                  Visit Us
                </h2>
              </Reveal>

              <ul className="mt-7 space-y-3 text-[15px] text-[#EADCC8]">
                <Reveal variant="row" delayMs={40}>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-brass-light" strokeWidth={1.5} aria-hidden="true" />
                    <span>{HOTEL.fullAddress}</span>
                  </li>
                </Reveal>
                <Reveal variant="row" delayMs={95}>
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-brass-light" strokeWidth={1.5} aria-hidden="true" />
                    <a href={HOTEL.phoneHref} className="tabular-nums hover:text-[#FBF4E8] transition-colors">
                      {HOTEL.phoneDisplay} ({HOTEL.phoneIntl})
                    </a>
                  </li>
                </Reveal>
                <Reveal variant="row" delayMs={150}>
                  <li className="flex items-center gap-3">
                    <Star className="h-4 w-4 shrink-0 text-brass-light" strokeWidth={1.5} aria-hidden="true" />
                    <a
                      href={HOTEL.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tabular-nums hover:text-[#FBF4E8] transition-colors"
                    >
                      {HOTEL.googleRating.score} out of 5 ({HOTEL.googleRating.reviewCount} Google reviews)
                    </a>
                  </li>
                </Reveal>
              </ul>

              <Reveal variant="up" delayMs={190}>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {NEARBY_LANDMARKS.slice(1).map((lm) => (
                    <span
                      key={lm.name}
                      className="inline-flex items-center gap-2 rounded-full border border-[#FBF4E8]/20 bg-[#FBF4E8]/5 px-4 py-1.5 text-[13px] text-[#EADCC8] tabular-nums"
                    >
                      <span>{lm.name.replace(' Railway Station', '')}</span>
                      <span className="text-brass-light">{lm.distance}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={HOTEL.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ivory"
                  >
                    <GoogleMapsIcon className="h-4 w-4 text-burgundy" />
                    <span>Get directions</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openDrawer({ mode: 'stay' })}
                    className="btn-outline-light"
                  >
                    Reservation inquiry
                  </button>
                </div>
              </Reveal>
            </div>

            <Reveal variant="curtain" className="lg:col-span-7" delayMs={100}>
              <div className="overflow-hidden rounded-3xl border border-[#FBF4E8]/15 bg-alabaster">
                <iframe
                  title="Google Maps location for Maharaja Hotel, Suratgarh Road, Hardeep Colony, Sri Ganganagar"
                  src={HOTEL.mapsEmbedUrl}
                  className="aspect-[16/10] w-full min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

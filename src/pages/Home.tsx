import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Car,
  Clock,
  Coffee,
  MapPin,
  Phone,
  Star,
  UtensilsCrossed,
  Wifi,
  Wind,
  Wine,
} from 'lucide-react';
import {
  assetUrl,
  GALLERY_ITEMS,
  HOTEL,
  NEARBY_LANDMARKS,
  ROOM_CATEGORIES,
} from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { GoogleMapsIcon } from '../components/GoogleMapsIcon';

const HOME_FACILITIES = [
  { icon: Wifi, label: 'Free Wi-Fi', note: 'In rooms and public areas' },
  { icon: Wind, label: 'Air-conditioned', note: 'Climate-controlled rooms' },
  { icon: Car, label: 'Free parking', note: 'On-site guest parking' },
  { icon: UtensilsCrossed, label: 'Restaurant', note: 'Family and group seating' },
  { icon: Wine, label: 'Madira Bar', note: 'Dedicated lounge bar' },
  { icon: Coffee, label: 'Free breakfast', note: 'Confirm plan inclusion' },
  { icon: Clock, label: '24/7 room service', note: 'Round-the-clock service' },
  { icon: Accessibility, label: 'Accessible entry', note: 'Ramp at front entrance' },
] as const;

export function Home() {
  usePageMeta({
    title: 'Maharaja Hotel, Sri Ganganagar | Hotel on Suratgarh Road, Rajasthan',
    description:
      'Maharaja Hotel on Suratgarh Road (NH 62), Hardeep Colony near Shiv Circle, Sri Ganganagar, Rajasthan 335001. Rooms, in-house restaurant, Madira Bar, free Wi-Fi and parking. Call 0154 401 5955.',
    path: '/',
  });

  const navigate = useNavigate();
  const [quickCheckIn, setQuickCheckIn] = useState('');
  const [quickCheckOut, setQuickCheckOut] = useState('');
  const [quickAdults, setQuickAdults] = useState('2');
  const [quickRoom, setQuickRoom] = useState('');

  const handleQuickInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (quickCheckIn) qs.set('checkIn', quickCheckIn);
    if (quickCheckOut) qs.set('checkOut', quickCheckOut);
    if (quickAdults) qs.set('adults', quickAdults);
    if (quickRoom) qs.set('room', quickRoom);
    navigate(`/contact${qs.toString() ? `?${qs.toString()}` : ''}`);
  };

  const featuredRooms = ROOM_CATEGORIES.slice(0, 2);
  const featuredGallery = GALLERY_ITEMS.filter((g) => g.featured);

  return (
    <div>
      {/* 1. Hero */}
      <section className="on-dark relative flex min-h-[640px] sm:min-h-[704px] lg:h-[min(100svh,840px)] flex-col justify-between overflow-hidden bg-charcoal text-[#F5F0E8] pt-20">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={assetUrl('images/room-suite-modern.webp')}
            alt=""
            width={1200}
            height={675}
            fetchPriority="high"
            decoding="sync"
            className="hero-image-settle h-full w-full object-cover object-[58%_48%]"
          />
          <div className="hero-scrim-main absolute inset-0" />
          <div className="hero-scrim-vertical absolute inset-0" />
        </div>

        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center py-12 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="hero-rise eyebrow-dark">
              Suratgarh Road (NH 62) · Sri Ganganagar
            </p>
            <h1 className="hero-rise-delay-1 mt-4 font-serif text-[clamp(3rem,7.2vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#F5F0E8]">
              Maharaja Hotel
            </h1>
            <p className="hero-rise-delay-2 mt-6 max-w-xl text-[16px] sm:text-[18px] leading-[1.65] text-[#D8CFC3]">
              Air-conditioned rooms, an in-house restaurant, and Madira Bar in Hardeep Colony near
              Shiv Circle — 3 km from Sri Ganganagar Junction Railway Station.
            </p>

            <div className="hero-rise-delay-3 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-ivory">
                <span>Reservation inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a href={HOTEL.phoneHref} className="btn-outline-light">
                <Phone className="h-4 w-4 text-[#D8CFC3]" strokeWidth={1.5} aria-hidden="true" />
                <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Stay Inquiry Strip */}
        <div className="relative z-10 border-t border-[#F5F0E8]/15 bg-charcoal/90 backdrop-blur-sm">
          <form
            onSubmit={handleQuickInquiry}
            aria-label="Quick reservation inquiry"
            className="container-editorial py-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-checkin"
                  className="mb-1.5 block text-[12px] font-medium text-[#D8CFC3]"
                >
                  Check-in
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  value={quickCheckIn}
                  onChange={(e) => setQuickCheckIn(e.target.value)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#F5F0E8]/20 bg-[#251F1C] px-3 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
                />
              </div>
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-checkout"
                  className="mb-1.5 block text-[12px] font-medium text-[#D8CFC3]"
                >
                  Check-out
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  value={quickCheckOut}
                  onChange={(e) => setQuickCheckOut(e.target.value)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#F5F0E8]/20 bg-[#251F1C] px-3 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
                />
              </div>
              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-adults"
                  className="mb-1.5 block text-[12px] font-medium text-[#D8CFC3]"
                >
                  Adults
                </label>
                <select
                  id="hero-adults"
                  value={quickAdults}
                  onChange={(e) => setQuickAdults(e.target.value)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#F5F0E8]/20 bg-[#251F1C] px-3 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={String(n)}>
                      {n} {n === 1 ? 'adult' : 'adults'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-room"
                  className="mb-1.5 block text-[12px] font-medium text-[#D8CFC3]"
                >
                  Room type
                </label>
                <select
                  id="hero-room"
                  value={quickRoom}
                  onChange={(e) => setQuickRoom(e.target.value)}
                  className="min-h-[44px] w-full rounded-[2px] border border-[#F5F0E8]/20 bg-[#251F1C] px-3 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
                >
                  <option value="">Any category</option>
                  {ROOM_CATEGORIES.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-2">
                <button type="submit" className="btn-primary w-full min-h-[44px] px-4">
                  Check inquiry
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Verified property details strip */}
      <section className="border-b border-stone-border bg-alabaster" aria-label="Verified hotel details">
        <div className="container-editorial py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-stone-border">
            <div className="flex items-start gap-3 md:pr-6">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Address</p>
                <p className="mt-1 text-[14px] leading-relaxed text-espresso">
                  {HOTEL.streetAddress}, {HOTEL.city}, {HOTEL.state} {HOTEL.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 md:px-6">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Front desk</p>
                <a
                  href={HOTEL.phoneHref}
                  className="mt-1 inline-block text-[15px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                >
                  {HOTEL.phoneDisplay}
                </a>
                <p className="text-[12px] text-umber">Direct hotel telephone line</p>
              </div>
            </div>

            <div className="flex items-start gap-3 md:pl-6">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Google Maps listing</p>
                <p className="mt-1 text-[14px] text-espresso tabular-nums">
                  <span className="font-medium">{HOTEL.googleRating.score} / 5</span> ·{' '}
                  {HOTEL.googleRating.reviewCount} reviews
                </p>
                <a
                  href={HOTEL.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1.5 text-[12px] text-burgundy underline underline-offset-4 hover:text-espresso transition-colors"
                >
                  <GoogleMapsIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>View listing ({HOTEL.googleRating.snapshotDate})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Property overview */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden border border-stone-border bg-alabaster">
                <img
                  src={assetUrl('images/exterior-elevation.webp')}
                  alt="Front elevation of Maharaja Hotel on Suratgarh Road, Hardeep Colony, Sri Ganganagar"
                  width={960}
                  height={1137}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_18%]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <p className="eyebrow">Hardeep Colony, Suratgarh Road</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.015em] text-espresso">
                Positioned along NH 62 for business stays and family journeys
              </h2>
              <div className="mt-6 max-w-[60ch] space-y-4 text-[16px] leading-[1.7] text-umber">
                <p>
                  Set near Shiv Circle on Suratgarh Road, Maharaja Hotel serves travelers visiting
                  Sri Ganganagar with straightforward highway access, air-conditioned rooms, and
                  on-site dining.
                </p>
                <p>
                  This site represents the <span className="font-medium text-espresso">Sri Ganganagar branch only</span> —
                  kept distinct from sister Maharaja properties in Suratgarh. Amenities and location
                  references come directly from the verified listing and official Sri Ganganagar
                  page.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-stone-border pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">3 km</p>
                  <p className="mt-1 text-[13px] text-umber">To Railway Junction</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">9 min</p>
                  <p className="mt-1 text-[13px] text-umber">Walk to Gauri Shankar Mandir</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">NH 62</p>
                  <p className="mt-1 text-[13px] text-umber">Suratgarh Road corridor</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link to="/about" className="link-underline">
                  <span>About Maharaja Hotel</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link to="/location" className="link-underline text-umber hover:text-burgundy">
                  <span>Location and landmarks</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="jali-rule opacity-50" aria-hidden="true" />

      {/* 4. Rooms & Suites featured 2-column split (balanced full bedroom photography) */}
      <section className="border-b border-stone-border bg-alabaster py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Accommodation</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Rooms and suites
              </h2>
              <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-umber">
                Showing our two photographed bedroom categories. View all three categories —
                including the Deluxe Room — on the rooms page.
              </p>
            </Reveal>
            <Link to="/rooms" className="link-underline shrink-0 self-start md:self-auto">
              <span>View all 3 room categories</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredRooms.map((room, i) => (
              <Reveal key={room.id} delayMs={i * 60} className="flex">
                <article className="flex w-full flex-col border border-stone-border bg-paper transition-colors duration-200 hover:border-espresso/30">
                  <div className="overflow-hidden bg-charcoal">
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className={`aspect-[16/10] w-full object-cover ${
                        room.objectPosition ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-[13px] font-medium text-brass-text tabular-nums">
                      {room.code} · {room.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-[30px] leading-snug text-espresso">
                      {room.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-umber">
                      {room.description}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-border pt-5">
                      <span className="text-[13px] text-umber">{room.tariffNote}</span>
                      <Link
                        to={`/contact?room=${encodeURIComponent(room.name)}`}
                        className="btn-outline-dark"
                      >
                        Inquire for {room.name}
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Restaurant & Madira Bar */}
      <section className="on-dark bg-charcoal py-20 sm:py-24 text-[#F5F0E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow-dark">In-house dining and lounge</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.1] text-[#F5F0E8]">
                The Restaurant and Madira Bar
              </h2>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#D8CFC3]">
                Gather beneath crescent cove lighting beside carved jali screens in the main
                restaurant, book a quiet booth for family dinners, or visit the dedicated{' '}
                <span className="font-medium text-[#F5F0E8]">Madira Bar</span> downstairs.
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-[#B8ABA0]">
                Operating hours and current menu items are confirmed directly with reception prior
                to your visit.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/dining" className="btn-ivory">
                  <span>Explore dining and bar</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link to="/contact?inquiry=dining" className="btn-outline-light">
                  Table inquiry
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-12">
                  <img
                    src={assetUrl('images/restaurant-hall.webp')}
                    alt="Maharaja Hotel restaurant featuring burgundy velvet booths, carved white jali screens, and warm crescent ceiling lighting"
                    width={1024}
                    height={683}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-6">
                  <img
                    src={assetUrl('images/restaurant-booth.webp')}
                    alt="Private family dining alcove with espresso leatherette seating and gold table runner"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-6">
                  <img
                    src={assetUrl('images/madira-bar-counter.webp')}
                    alt="Illuminated crimson bar counter and seating lounge inside Madira Bar"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Verified guest amenities */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Facilities and services</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Verified guest amenities
              </h2>
              <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-umber">
                Only services confirmed on the Sri Ganganagar Google Maps listing or official
                property page are listed here.
              </p>
            </Reveal>
            <Link to="/facilities" className="link-underline shrink-0 self-start md:self-auto">
              <span>View full facilities</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 border-l border-t border-stone-border md:grid-cols-4">
            {HOME_FACILITIES.map(({ icon: Icon, label, note }, idx) => (
              <Reveal key={label} delayMs={idx * 30}>
                <div className="flex h-full flex-col border-b border-r border-stone-border bg-paper p-6 transition-colors duration-200 hover:bg-alabaster/70">
                  <Icon className="h-[18px] w-[18px] text-umber" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-[22px] leading-snug text-espresso">
                    {label}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-umber">{note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Property gallery preview */}
      <section className="border-y border-stone-border bg-alabaster py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Gallery</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Inside Maharaja Hotel
              </h2>
            </Reveal>
            <Link to="/gallery" className="link-underline shrink-0 self-start md:self-auto">
              <span>Open fullscreen gallery</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {featuredGallery[0] && (
              <Link
                to="/gallery"
                className="overflow-hidden border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-7"
              >
                <img
                  src={featuredGallery[0].src}
                  alt={featuredGallery[0].alt}
                  width={featuredGallery[0].width}
                  height={featuredGallery[0].height}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover"
                />
              </Link>
            )}
            {featuredGallery[1] && (
              <Link
                to="/gallery"
                className="overflow-hidden border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-5"
              >
                <img
                  src={featuredGallery[1].src}
                  alt={featuredGallery[1].alt}
                  width={featuredGallery[1].width}
                  height={featuredGallery[1].height}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              </Link>
            )}
            {featuredGallery.slice(2, 5).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="overflow-hidden border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-4"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Location overview */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Location</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Direct access off Suratgarh Road
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-umber">
                {HOTEL.fullAddress}
                <br />
                <span className="text-[13px]">{HOTEL.landmarkNote}</span>
              </p>

              <ul className="mt-8 divide-y divide-stone-border border-y border-stone-border">
                {NEARBY_LANDMARKS.map((lm) => (
                  <li key={lm.name} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="text-[14px] font-medium text-espresso">{lm.name}</span>
                    <span className="shrink-0 text-[13px] font-medium text-brass-text tabular-nums">
                      {lm.distance}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={HOTEL.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <GoogleMapsIcon className="h-4 w-4 text-paper" />
                  <span>Get directions</span>
                </a>
                <Link to="/location" className="btn-outline-dark">
                  Full location guide
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="overflow-hidden border border-stone-border bg-alabaster">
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

      {/* 9. Direct reservation callout */}
      <section className="on-dark bg-burgundy py-20 text-[#F5F0E8]">
        <div className="container-editorial text-center">
          <p className="eyebrow-dark">Direct front desk inquiries</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.1] text-[#F5F0E8]">
            Planning a stay in Sri Ganganagar?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-[1.7] text-[#F5F0E8]/90">
            Speak directly with our team at{' '}
            <a
              href={HOTEL.phoneHref}
              className="font-medium tabular-nums underline decoration-brass-light underline-offset-4 hover:text-brass-light"
            >
              {HOTEL.phoneDisplay}
            </a>{' '}
            or send a reservation inquiry online. All room rates and bookings are confirmed directly
            by Maharaja Hotel.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-ivory">
              <span>Send reservation inquiry</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a href={HOTEL.phoneHref} className="btn-outline-light">
              <Phone className="h-4 w-4 text-[#F5F0E8]" strokeWidth={1.5} aria-hidden="true" />
              <span className="tabular-nums">{HOTEL.phoneIntl}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

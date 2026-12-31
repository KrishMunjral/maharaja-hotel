import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  ArrowRight,
  Car,
  Clock,
  Coffee,
  ExternalLink,
  MapPin,
  Phone,
  Sparkles,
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

const HOME_FACILITIES = [
  { icon: Wifi, label: 'Free Wi-Fi', note: 'In rooms & public areas' },
  { icon: Wind, label: 'Air-Conditioned', note: 'Climate-controlled rooms' },
  { icon: Car, label: 'Free Parking', note: 'On-site guest parking' },
  { icon: UtensilsCrossed, label: 'Restaurant', note: 'Family & group seating' },
  { icon: Wine, label: 'Madira Bar', note: 'Dedicated lounge bar' },
  { icon: Coffee, label: 'Free Breakfast', note: 'Confirm plan inclusion' },
  { icon: Clock, label: '24/7 Room Service', note: 'Round-the-clock service' },
  { icon: Accessibility, label: 'Accessible Entry', note: 'Ramp at front entrance' },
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

  const featuredGallery = GALLERY_ITEMS.filter((g) => g.featured);

  return (
    <div>
      {/* 1. IMMERSIVE FULL-VIEWPORT HERO */}
      <section className="on-dark relative flex min-h-[640px] sm:min-h-[700px] lg:h-[min(100svh,840px)] flex-col justify-between overflow-hidden bg-charcoal text-[#F5F0E8] pt-20">
        {/* Authentic Background Photography with Strong Architectural Scrim */}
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

        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center py-10 pb-12 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="hero-rise eyebrow-dark flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-brass-light" aria-hidden="true" />
              <span>Suratgarh Road (NH 62) · Sri Ganganagar</span>
            </p>
            <h1 className="hero-rise-delay-1 mt-5 font-serif text-[clamp(3rem,7.2vw,5.6rem)] font-medium leading-[1.01] tracking-[-0.015em] text-[#F5F0E8]">
              Maharaja Hotel
            </h1>
            <div className="hero-rule-draw mt-6 h-[1px] w-24 bg-brass-light" aria-hidden="true" />
            <p className="hero-rise-delay-2 mt-6 max-w-xl text-[16px] sm:text-[18px] leading-[1.65] text-[#EDE6DB]">
              Warm, unhurried hospitality in Hardeep Colony near Shiv Circle. Air-conditioned rooms
              and suites, an in-house multi-cuisine restaurant, and Madira Bar — approximately 3 km
              from Sri Ganganagar Junction Railway Station.
            </p>

            <div className="hero-rise-delay-3 mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-primary">
                <span>Reservation Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={HOTEL.phoneHref} className="btn-outline-light">
                <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
                <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Stay Inquiry Strip anchored cleanly at bottom of Hero */}
        <div className="relative z-10 border-t border-[#F5F0E8]/20 bg-charcoal/90 backdrop-blur-sm">
          <form
            onSubmit={handleQuickInquiry}
            aria-label="Quick reservation inquiry"
            className="container-editorial py-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4">
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-checkin"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-editorial text-brass-light"
                >
                  Check-in
                </label>
                <input
                  id="hero-checkin"
                  type="date"
                  value={quickCheckIn}
                  onChange={(e) => setQuickCheckIn(e.target.value)}
                  className="min-h-[44px] w-full border border-[#F5F0E8]/25 bg-[#251F1C]/80 px-3 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
                />
              </div>
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-checkout"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-editorial text-brass-light"
                >
                  Check-out
                </label>
                <input
                  id="hero-checkout"
                  type="date"
                  value={quickCheckOut}
                  onChange={(e) => setQuickCheckOut(e.target.value)}
                  className="min-h-[44px] w-full border border-[#F5F0E8]/25 bg-[#251F1C]/80 px-3 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
                />
              </div>
              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-adults"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-editorial text-brass-light"
                >
                  Adults
                </label>
                <select
                  id="hero-adults"
                  value={quickAdults}
                  onChange={(e) => setQuickAdults(e.target.value)}
                  className="min-h-[44px] w-full border border-[#F5F0E8]/25 bg-[#251F1C]/80 px-3 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={String(n)}>
                      {n} {n === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="lg:col-span-2">
                <label
                  htmlFor="hero-room"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-editorial text-brass-light"
                >
                  Room Type
                </label>
                <select
                  id="hero-room"
                  value={quickRoom}
                  onChange={(e) => setQuickRoom(e.target.value)}
                  className="min-h-[44px] w-full border border-[#F5F0E8]/25 bg-[#251F1C]/80 px-3 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
                >
                  <option value="">Any Category</option>
                  {ROOM_CATEGORIES.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-2">
                <button type="submit" className="btn-ivory w-full min-h-[44px] px-4 text-[11px]">
                  Check Inquiry
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* 2. VERIFIED PROPERTY DETAILS STRIP */}
      <section className="border-b border-stone-border bg-alabaster" aria-label="Verified hotel details">
        <div className="container-editorial py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-stone-border">
            <div className="flex items-start gap-3.5 md:pr-6">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
              <div>
                <p className="eyebrow">Address</p>
                <p className="mt-1 text-[14px] leading-relaxed text-espresso">
                  {HOTEL.streetAddress}, {HOTEL.city}, {HOTEL.state} {HOTEL.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:px-6">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
              <div>
                <p className="eyebrow">Front Desk</p>
                <a
                  href={HOTEL.phoneHref}
                  className="mt-1 inline-block text-[15px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                >
                  {HOTEL.phoneDisplay}
                </a>
                <p className="text-[12px] text-umber">Direct hotel telephone line</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:pl-6">
              <Star className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
              <div>
                <p className="eyebrow">Google Maps Listing</p>
                <p className="mt-1 text-[14px] text-espresso tabular-nums">
                  <strong>{HOTEL.googleRating.score} / 5</strong> · {HOTEL.googleRating.reviewCount}{' '}
                  reviews
                </p>
                <a
                  href={HOTEL.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] text-burgundy underline underline-offset-4 hover:text-espresso"
                >
                  <span>View listing ({HOTEL.googleRating.snapshotDate})</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL INTRODUCTION */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden border border-stone-border bg-alabaster">
                <img
                  src={assetUrl('images/exterior-elevation.webp')}
                  alt="Front elevation of Maharaja Hotel on Suratgarh Road, Hardeep Colony, Sri Ganganagar"
                  width={960}
                  height={1137}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_18%] transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={100}>
              <p className="eyebrow">Welcome to Sri Ganganagar</p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.1] tracking-[-0.01em] text-espresso">
                Positioned along Suratgarh Road for business stays and family journeys.
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
              <div className="mt-6 max-w-[60ch] space-y-4 text-[16px] leading-[1.72] text-umber">
                <p>
                  Set in Hardeep Colony near Shiv Circle on NH 62, Maharaja Hotel welcomes travelers
                  visiting Sri Ganganagar with straightforward access, restful air-conditioned
                  interiors, and attentive service centered around real guest comfort.
                </p>
                <p>
                  This website represents the <strong className="text-espresso">Sri Ganganagar branch only</strong>{' '}
                  — kept distinct from sister Maharaja properties in Suratgarh. Every amenity and
                  location reference is grounded directly in the property&rsquo;s verified listing
                  and official Sri Ganganagar page.
                </p>
              </div>

              <div className="mt-9 grid grid-cols-2 gap-6 border-t border-stone-border pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">~3 km</p>
                  <p className="mt-1 text-[12px] text-umber">To Railway Junction</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">9 min</p>
                  <p className="mt-1 text-[12px] text-umber">Walk to Gauri Shankar Mandir</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">NH 62</p>
                  <p className="mt-1 text-[12px] text-umber">Suratgarh Road corridor</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link to="/about" className="link-underline">
                  <span>About Maharaja Hotel</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link to="/location" className="link-underline text-umber hover:text-burgundy">
                  <span>Location &amp; Landmarks</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. ROOMS & SUITES PREVIEW */}
      <section className="border-y border-stone-border bg-alabaster py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Accommodation</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.12] text-espresso">
                Rooms &amp; Suites
              </h2>
              <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-umber">
                Three accommodation categories documented on the hotel&rsquo;s official Sri
                Ganganagar webpage. Tariffs are confirmed directly by reception upon inquiry.
              </p>
            </Reveal>
            <Link to="/rooms" className="link-underline shrink-0 self-start md:self-auto">
              <span>Explore All Rooms</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ROOM_CATEGORIES.map((room, i) => (
              <Reveal key={room.id} delayMs={i * 75} className="flex">
                <article className="group flex w-full flex-col border border-stone-border bg-paper transition-transform duration-300 hover:-translate-y-0.5">
                  <div className="overflow-hidden bg-charcoal">
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className={`aspect-[4/3] w-full object-cover ${
                        room.objectPosition ?? 'object-center'
                      } transition-transform duration-700 ease-editorial group-hover:scale-[1.04]`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="eyebrow tabular-nums">
                      {room.code} · {room.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-[28px] leading-snug text-espresso">
                      {room.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[14px] leading-[1.68] text-umber">
                      {room.description}
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-4 border-t border-stone-border pt-4">
                      <span className="text-[12px] text-umber">{room.tariffNote}</span>
                    </div>
                    <Link
                      to={`/contact?room=${encodeURIComponent(room.name)}`}
                      className="btn-outline-dark mt-4 w-full"
                    >
                      Inquire for {room.name}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE DARK BAND — RESTAURANT & MADIRA BAR */}
      <section className="on-dark bg-charcoal py-20 sm:py-28 text-[#F5F0E8]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow-dark flex items-center gap-2.5">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>In-House Dining &amp; Lounge</span>
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.1] text-[#F5F0E8]">
                The Restaurant &amp; Madira Bar
              </h2>
              <div className="mt-6 h-[1px] w-16 bg-brass-light" aria-hidden="true" />
              <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.72] text-[#D8CFC3]">
                Gather beneath crescent cove lighting beside carved jali screens in the main
                restaurant, book a quiet leatherette booth for family dinners, or unwind at the
                dedicated <strong className="text-[#F5F0E8]">Madira Bar</strong> downstairs.
              </p>
              <p className="mt-4 text-[13px] leading-relaxed text-[#C7BCB0]">
                Operating hours and current menu items are confirmed directly with the hotel front
                desk prior to your visit.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Link to="/dining" className="btn-ivory">
                  <span>Explore Dining &amp; Bar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/contact?inquiry=dining" className="btn-outline-light">
                  Table Inquiry
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={100}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-12">
                  <img
                    src={assetUrl('images/restaurant-hall.webp')}
                    alt="Maharaja Hotel restaurant featuring burgundy velvet booths, carved white jali screens, and warm crescent ceiling lighting"
                    width={1024}
                    height={683}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                  />
                </div>
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-6">
                  <img
                    src={assetUrl('images/restaurant-booth.webp')}
                    alt="Private family dining alcove with espresso leatherette seating and gold table runner"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                  />
                </div>
                <div className="overflow-hidden border border-[#F5F0E8]/15 sm:col-span-6">
                  <img
                    src={assetUrl('images/madira-bar-counter.webp')}
                    alt="Illuminated crimson bar counter and seating lounge inside Madira Bar"
                    width={960}
                    height={500}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED FACILITIES & AMENITIES */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Facilities &amp; Services</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.12] text-espresso">
                Verified Guest Amenities
              </h2>
              <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-umber">
                Only services confirmed on the hotel&rsquo;s Sri Ganganagar Google Maps listing or
                official property page are featured here.
              </p>
            </Reveal>
            <Link to="/facilities" className="link-underline shrink-0 self-start md:self-auto">
              <span>View Full Facilities</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 border-l border-t border-stone-border md:grid-cols-4">
            {HOME_FACILITIES.map(({ icon: Icon, label, note }, idx) => (
              <Reveal key={label} delayMs={idx * 40}>
                <div className="flex h-full flex-col border-b border-r border-stone-border bg-paper/60 p-6 sm:p-8 transition-colors duration-200 hover:bg-alabaster/70">
                  <Icon className="h-5 w-5 text-burgundy" strokeWidth={1.6} aria-hidden="true" />
                  <h3 className="mt-5 font-serif text-[22px] leading-snug text-espresso">
                    {label}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-umber">{note}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY MOSAIC PREVIEW */}
      <section className="border-y border-stone-border bg-alabaster py-20 sm:py-28">
        <div className="container-editorial">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Visual Archive</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.12] text-espresso">
                Inside Maharaja Hotel
              </h2>
            </Reveal>
            <Link to="/gallery" className="link-underline shrink-0 self-start md:self-auto">
              <span>Open Fullscreen Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {featuredGallery[0] && (
              <Link
                to="/gallery"
                className="group overflow-hidden border border-stone-border bg-charcoal lg:col-span-7"
              >
                <img
                  src={featuredGallery[0].src}
                  alt={featuredGallery[0].alt}
                  width={featuredGallery[0].width}
                  height={featuredGallery[0].height}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </Link>
            )}
            {featuredGallery[1] && (
              <Link
                to="/gallery"
                className="group overflow-hidden border border-stone-border bg-charcoal lg:col-span-5"
              >
                <img
                  src={featuredGallery[1].src}
                  alt={featuredGallery[1].alt}
                  width={featuredGallery[1].width}
                  height={featuredGallery[1].height}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </Link>
            )}
            {featuredGallery.slice(2, 5).map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group overflow-hidden border border-stone-border bg-charcoal lg:col-span-4"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LOCATION OVERVIEW */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Find Us</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Direct access off Suratgarh Road
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-umber">
                {HOTEL.fullAddress}
                <br />
                <span className="text-[13px]">{HOTEL.landmarkNote}</span>
              </p>

              <ul className="mt-7 divide-y divide-stone-border border-y border-stone-border">
                {NEARBY_LANDMARKS.map((lm) => (
                  <li key={lm.name} className="flex items-baseline justify-between gap-4 py-3.5">
                    <span className="text-[14px] font-medium text-espresso">{lm.name}</span>
                    <span className="shrink-0 text-[12px] font-medium text-brass-text tabular-nums">
                      {lm.distance}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={HOTEL.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link to="/location" className="btn-outline-dark">
                  Full Location Guide
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={100}>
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

      {/* 9. DIRECT RESERVATION CTA BAND */}
      <section className="on-dark bg-burgundy py-20 text-[#F5F0E8]">
        <div className="container-editorial text-center">
          <p className="eyebrow-dark">Direct Front Desk Inquiries</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.1] text-[#F5F0E8]">
            Planning a stay in Sri Ganganagar?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] sm:text-[16px] leading-[1.7] text-[#F5F0E8]/85">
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
          <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link to="/contact" className="btn-ivory">
              <span>Send Reservation Inquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={HOTEL.phoneHref} className="btn-outline-light">
              <Phone className="h-4 w-4 text-brass-light" aria-hidden="true" />
              <span className="tabular-nums">{HOTEL.phoneIntl}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

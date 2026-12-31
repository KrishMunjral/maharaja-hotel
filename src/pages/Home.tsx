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
      {/* 1. Hero — clean, zero description */}
      <section className="on-dark relative flex min-h-[600px] sm:min-h-[660px] lg:h-[min(100svh,800px)] flex-col justify-between overflow-hidden bg-charcoal text-[#F5F0E8] pt-16">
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

        <div className="container-editorial relative z-10 flex flex-1 flex-col justify-center py-12 sm:py-20">
          <div className="max-w-2xl">
            <p className="hero-rise eyebrow-dark">
              Suratgarh Road (NH 62) · Sri Ganganagar
            </p>
            <h1 className="hero-rise-delay-1 mt-4 font-serif text-[clamp(3.1rem,7.6vw,5.8rem)] font-medium leading-[1.01] tracking-[-0.02em] text-[#F5F0E8]">
              Maharaja Hotel
            </h1>

            <div className="hero-rise-delay-2 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-ivory">
                <span>Reservation inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a href={HOTEL.phoneHref} className="btn-outline-light">
                <Phone className="h-4 w-4 text-[#D8CFC3]" strokeWidth={1.5} aria-hidden="true" />
                <span className="tabular-nums">{HOTEL.phoneDisplay}</span>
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
                  className="min-h-[44px] w-full rounded-xl border border-[#F5F0E8]/20 bg-[#251F1C] px-3.5 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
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
                  className="min-h-[44px] w-full rounded-xl border border-[#F5F0E8]/20 bg-[#251F1C] px-3.5 text-[14px] text-[#F5F0E8] [color-scheme:dark] focus:border-brass-light focus:outline-none"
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
                  className="min-h-[44px] w-full rounded-xl border border-[#F5F0E8]/20 bg-[#251F1C] px-3.5 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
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
                  className="min-h-[44px] w-full rounded-xl border border-[#F5F0E8]/20 bg-[#251F1C] px-3.5 text-[14px] text-[#F5F0E8] focus:border-brass-light focus:outline-none"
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
      <section className="border-b border-stone-border bg-alabaster" aria-label="Hotel contact details">
        <div className="container-editorial py-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-stone-border">
            <div className="flex items-start gap-3 md:pr-6">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Address</p>
                <p className="mt-1 text-[14px] text-espresso">
                  {HOTEL.streetAddress}, {HOTEL.city} {HOTEL.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 md:px-6">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Phone</p>
                <a
                  href={HOTEL.phoneHref}
                  className="mt-1 inline-block text-[15px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                >
                  {HOTEL.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 md:pl-6">
              <Star className="mt-0.5 h-4 w-4 shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="text-[12px] font-medium text-umber">Google Maps</p>
                <a
                  href={HOTEL.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                >
                  <GoogleMapsIcon className="h-3.5 w-3.5 shrink-0 text-umber" />
                  <span>
                    {HOTEL.googleRating.score} / 5 · {HOTEL.googleRating.reviewCount} reviews
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Property overview — clean, no paragraph descriptions */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-stone-border bg-alabaster">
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
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.08] tracking-[-0.015em] text-espresso">
                Sri Ganganagar, Rajasthan
              </h2>

              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-stone-border py-7 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">3 km</p>
                  <p className="mt-1 text-[13px] text-umber">Railway Junction</p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">9 min</p>
                  <p className="mt-1 text-[13px] text-umber">Gauri Shankar Mandir</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-3xl text-burgundy lining-nums tabular-nums">NH 62</p>
                  <p className="mt-1 text-[13px] text-umber">Suratgarh Road</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link to="/about" className="link-underline">
                  <span>About us</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link to="/location" className="link-underline text-umber hover:text-burgundy">
                  <span>Location</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="jali-rule opacity-50" aria-hidden="true" />

      {/* 4. Rooms & Suites */}
      <section className="border-b border-stone-border bg-alabaster py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Accommodation</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Rooms and suites
              </h2>
            </Reveal>
            <Link to="/rooms" className="link-underline shrink-0 self-start md:self-auto">
              <span>View all rooms</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredRooms.map((room, i) => (
              <Reveal key={room.id} delayMs={i * 60} className="flex">
                <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-stone-border bg-paper p-3 transition-colors duration-200 hover:border-espresso/30">
                  <div className="overflow-hidden rounded-xl bg-charcoal">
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
                  <div className="flex flex-wrap items-center justify-between gap-4 px-3 pb-2 pt-5">
                    <div>
                      <p className="text-[12px] font-medium text-brass-text tabular-nums">
                        {room.code}
                      </p>
                      <h3 className="font-serif text-[28px] leading-tight text-espresso">
                        {room.name}
                      </h3>
                    </div>
                    <Link
                      to={`/contact?room=${encodeURIComponent(room.name)}`}
                      className="btn-outline-dark"
                    >
                      Inquire
                    </Link>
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
              <p className="eyebrow-dark">Dining and lounge</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.1] text-[#F5F0E8]">
                Restaurant &amp; Madira Bar
              </h2>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/dining" className="btn-ivory">
                  <span>Explore dining</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                <Link to="/contact?inquiry=dining" className="btn-outline-light">
                  Table inquiry
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="overflow-hidden rounded-2xl border border-[#F5F0E8]/15 sm:col-span-12">
                  <img
                    src={assetUrl('images/restaurant-hall.webp')}
                    alt="Maharaja Hotel restaurant featuring burgundy velvet booths, carved white jali screens, and warm crescent ceiling lighting"
                    width={1024}
                    height={683}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#F5F0E8]/15 sm:col-span-6">
                  <img
                    src={assetUrl('images/restaurant-booth.webp')}
                    alt="Private family dining alcove with espresso leatherette seating and gold table runner"
                    width={1100}
                    height={733}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#F5F0E8]/15 sm:col-span-6">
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

      {/* 6. Amenities */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <p className="eyebrow">Facilities</p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Amenities
              </h2>
            </Reveal>
            <Link to="/facilities" className="link-underline shrink-0 self-start md:self-auto">
              <span>View all</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {HOME_FACILITIES.map(({ icon: Icon, label }, idx) => (
              <Reveal key={label} delayMs={idx * 25}>
                <div className="flex items-center gap-3.5 rounded-2xl border border-stone-border bg-paper p-5 transition-colors duration-200 hover:bg-alabaster/70">
                  <Icon className="h-[18px] w-[18px] shrink-0 text-umber" strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-serif text-[21px] leading-snug text-espresso">{label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Gallery preview */}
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
              <span>Open gallery</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {featuredGallery[0] && (
              <Link
                to="/gallery"
                className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-7"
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
                className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-5"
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
                className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal transition-opacity duration-200 hover:opacity-95 lg:col-span-4"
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

      {/* 8. Location */}
      <section className="py-20 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="eyebrow">Location</p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] text-espresso">
                Suratgarh Road, Hardeep Colony
              </h2>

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
                  Location guide
                </Link>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="overflow-hidden rounded-2xl border border-stone-border bg-alabaster">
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

      {/* 9. Reservation CTA */}
      <section className="on-dark bg-burgundy py-20 text-[#F5F0E8]">
        <div className="container-editorial text-center">
          <p className="eyebrow-dark">Direct inquiries</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-serif text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.1] text-[#F5F0E8]">
            Plan your stay
          </h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/contact" className="btn-ivory">
              <span>Reservation inquiry</span>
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

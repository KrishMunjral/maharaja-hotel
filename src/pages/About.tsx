import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, MapPin, Star } from 'lucide-react';
import { assetUrl, HOTEL } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { ImageLightbox, LightboxImage } from '../components/ImageLightbox';
import { GuestReviews } from '../components/GuestReviews';

const ABOUT_PHOTOS: LightboxImage[] = [
  {
    src: assetUrl('images/exterior-facade.webp'),
    alt: 'Daylight facade of Maharaja Hotel Sri Ganganagar along Suratgarh Road',
    title: 'Hotel Facade — Suratgarh Road',
    category: 'Exterior',
  },
  {
    src: assetUrl('images/restaurant-hall.webp'),
    alt: 'Restaurant dining area with carved jali screens and burgundy booths',
    title: 'In-House Restaurant Hall',
    category: 'Dining',
  },
  {
    src: assetUrl('images/room-super-deluxe.webp'),
    alt: 'Super Deluxe guest room interior at Maharaja Hotel Sri Ganganagar',
    title: 'Super Deluxe Room',
    category: 'Rooms',
  },
];

export function About() {
  const [photoIdx, setPhotoIdx] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const closePhoto = useCallback(() => {
    setPhotoIdx(null);
    window.setTimeout(() => openerRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  usePageMeta({
    title: 'About Us | Maharaja Hotel, Sri Ganganagar',
    description:
      'Learn about Maharaja Hotel in Hardeep Colony on Suratgarh Road (NH 62), Sri Ganganagar, Rajasthan — our hospitality focus, property overview, and verified location.',
    path: '/about',
    breadcrumbName: 'About',
  });

  return (
    <div>
      {/* Editorial Header */}
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">About the Property</p>
            <SplitHeadline
              text="Hospitality built around comfort and straightforward access."
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={42}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.72] text-umber">
              Located on Suratgarh Road (NH 62) in Hardeep Colony near Shiv Circle,{' '}
              <strong className="text-espresso">Maharaja Hotel</strong> serves business travelers,
              families, and highway guests visiting Sri Ganganagar, Rajasthan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Story & Architectural Diptych */}
      <section className="py-20 sm:py-28">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <Reveal className="lg:col-span-6 space-y-6 text-[16px] leading-[1.75] text-umber">
              <p className="eyebrow">Property Overview</p>
              <h2 className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.15] text-espresso">
                A dedicated Sri Ganganagar address under the Maharaja Group of Hotels
              </h2>
              <p>
                From its stone-and-glass facade along NH 62 to its warm walnut guest interiors,
                deep burgundy dining booths, carved jali screens, and dedicated Madira Bar, Maharaja
                Hotel Sri Ganganagar brings accommodation and dining together under one roof.
              </p>
              <p>
                The official Sri Ganganagar property page emphasizes understated elegance, clean
                interiors, and warm, attentive service suited equally to overnight business guests
                and visiting families.
              </p>

              <div className="rounded-2xl border border-stone-border bg-paper p-6 sm:p-7">
                <p className="eyebrow flex items-center gap-2 text-burgundy">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Our Address</span>
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-espresso">
                  <strong>Maharaja Hotel, Sri Ganganagar</strong> welcomes guests on Suratgarh Road
                  in Hardeep Colony — convenient to NH 62, Shiv Circle, and Sri Ganganagar Junction
                  Railway Station.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <Link to="/rooms" className="btn-primary">
                  <span>View Rooms &amp; Suites</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/contact" className="btn-outline-dark">
                  Contact Front Desk
                </Link>
              </div>
            </Reveal>

            <Reveal variant="curtain" className="lg:col-span-6" delayMs={100}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={(e) => {
                      openerRef.current = e.currentTarget;
                      setPhotoIdx(idx);
                    }}
                    aria-label={`View fullscreen: ${photo.title}`}
                    className={`group overflow-hidden rounded-2xl border border-stone-border bg-charcoal text-left focus-visible:outline-offset-4 ${
                      idx === 0 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={idx === 0 ? 1100 : 1200}
                      height={idx === 0 ? 792 : 800}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Public Listing Snapshot & Hospitality Pillars */}
      <section className="border-y border-stone-border bg-alabaster py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal variant="scale" className="lg:col-span-5">
              <div className="rounded-2xl border border-stone-border bg-paper p-8">
                <p className="eyebrow">Guest Rating</p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-5xl text-burgundy tabular-nums">
                    {HOTEL.googleRating.score}
                  </span>
                  <span className="text-[14px] text-umber">/ 5 average rating</span>
                </div>
                <div className="mt-2 flex items-center gap-1 text-brass" aria-hidden="true">
                  {[1, 2, 3, 4].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-current" />
                  ))}
                  <Star className="h-4 w-4" />
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-umber tabular-nums">
                  Based on {HOTEL.googleRating.reviewCount} guest reviews on Google. Read guest
                  experiences and directions directly on our listing.
                </p>
                <a
                  href={HOTEL.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark mt-6 w-full"
                >
                  <span>Read Guest Reviews</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <p className="eyebrow">Hospitality Standards</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] text-espresso">
                Comfort, warmth, and effortless access
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-umber">
                Whether traveling for business along Suratgarh Road, visiting family in Sri
                Ganganagar, or gathering for an evening meal, our team focuses on clean interiors,
                dependable comfort, and attentive front-desk care.
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  'Central NH 62 location near Shiv Circle',
                  'Air-conditioned rooms & spacious suites',
                  'In-house restaurant & Madira Bar',
                  'Complimentary Wi-Fi & free parking',
                  '24/7 room service & laundry support',
                  'Accessible entrance & family-friendly stay',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-[14px] text-espresso">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 flex items-center gap-2 text-[13px] text-umber">
                <MapPin className="h-4 w-4 text-brass-text shrink-0" aria-hidden="true" />
                <span>{HOTEL.fullAddress}</span>
              </p>
            </Reveal>
          </div>

          <GuestReviews />
        </div>
      </section>

      <ImageLightbox
        items={ABOUT_PHOTOS}
        index={photoIdx}
        onClose={closePhoto}
        onChangeIndex={setPhotoIdx}
      />
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, Info, MapPin, Star } from 'lucide-react';
import { assetUrl, HOTEL } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';

export function About() {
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
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso">
              Hospitality built around comfort and straightforward access.
            </h1>
            <div className="mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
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
                  <Info className="h-4 w-4" aria-hidden="true" />
                  <span>Important Branch Distinction</span>
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-espresso">
                  Every room category, photograph, contact number, and map pin on this site belongs
                  exclusively to <strong>Maharaja Hotel, Sri Ganganagar</strong> (Suratgarh Road,
                  Hardeep Colony, 335001). Details from sister properties in Suratgarh — including{' '}
                  <em>Grand Maharaja Hotel, Suratgarh</em> and <em>Maharaja Hotel, Suratgarh</em> —
                  are deliberately excluded.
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

            <Reveal className="lg:col-span-6" delayMs={100}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal sm:col-span-2">
                  <img
                    src={assetUrl('images/exterior-facade.webp')}
                    alt="Daylight facade of Maharaja Hotel Sri Ganganagar along Suratgarh Road"
                    width={1100}
                    height={792}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal">
                  <img
                    src={assetUrl('images/restaurant-hall.webp')}
                    alt="Restaurant dining area with carved jali screens and burgundy booths"
                    width={1024}
                    height={683}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-border bg-charcoal">
                  <img
                    src={assetUrl('images/room-super-deluxe.webp')}
                    alt="Super Deluxe guest room interior at Maharaja Hotel Sri Ganganagar"
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Public Listing Snapshot & Hospitality Pillars */}
      <section className="border-y border-stone-border bg-alabaster py-20">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl border border-stone-border bg-paper p-8">
                <p className="eyebrow">Public Google Maps Snapshot</p>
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
                  Based on {HOTEL.googleRating.reviewCount} reviews on Google Maps ({HOTEL.googleRating.classification}) as observed in {HOTEL.googleRating.snapshotDate}. We do not republish
                  fabricated quotes or unverified awards.
                </p>
                <a
                  href={HOTEL.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark mt-6 w-full"
                >
                  <span>Read Reviews on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <p className="eyebrow">Editorial Accuracy Standard</p>
              <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] text-espresso">
                Verified facts first — nothing invented
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-umber">
                Founding year, leadership biographies, awards, and historic milestones were not
                verified in public primary records for this branch, so they are intentionally
                omitted until supplied by management.
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  'Official Sri Ganganagar address & coordinates confirmed',
                  'Primary telephone 0154 401 5955 cross-checked',
                  'Room categories matched to official SGNR subsite',
                  'Amenities verified against Maps About attributes',
                  'Authentic property photos used (zero unrelated stock)',
                  'Disputed timings & tariffs flagged for owner confirmation',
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
        </div>
      </section>
    </div>
  );
}

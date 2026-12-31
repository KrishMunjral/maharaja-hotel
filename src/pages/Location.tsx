import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Accessibility,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Landmark,
  MapPin,
  Navigation,
  Phone,
  Route,
  TrainFront,
} from 'lucide-react';
import { HOTEL, NEARBY_LANDMARKS } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';

const LANDMARK_ICONS = [Route, Compass, Landmark, TrainFront];

export function Location() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };
  usePageMeta({
    title: 'Location & Directions | Maharaja Hotel, Sri Ganganagar',
    description:
      'Find Maharaja Hotel at Suratgarh Road, Hardeep Colony, near Shiv Circle, Sri Ganganagar, Rajasthan 335001. Interactive map, directions, and distance from Railway Junction.',
    path: '/location',
    breadcrumbName: 'Location',
  });

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Location &amp; Arrival</p>
            <SplitHeadline
              text="Suratgarh Road, Hardeep Colony"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={60}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Positioned directly along NH 62 near Shiv Circle in Sri Ganganagar, Rajasthan — a
              straightforward arrival from the highway, railway station, and nearby city temples.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-stone-border bg-paper p-7 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">Address</p>
                    <p className="mt-1.5 text-[16px] font-medium leading-relaxed text-espresso">
                      {HOTEL.fullAddress}
                    </p>
                    <p className="mt-1 text-[13px] text-umber">{HOTEL.landmarkNote}</p>
                    <p className="mt-2 text-[12px] text-umber tabular-nums">
                      Plus Code: <span className="font-medium text-espresso">{HOTEL.plusCode}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-stone-border pt-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">Telephone</p>
                    <a
                      href={HOTEL.phoneHref}
                      className="mt-1 inline-block text-[17px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                    >
                      {HOTEL.phoneDisplay} ({HOTEL.phoneIntl})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-stone-border pt-5">
                  <Accessibility
                    className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="eyebrow">Access &amp; Parking</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-umber">
                      Free on-site parking and a convenient wheelchair-accessible entrance ramp at
                      the front steps.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={HOTEL.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href={HOTEL.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-dark w-full"
                  >
                    <span>Open Google Maps Listing</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full text-[13px] font-medium text-umber transition-colors hover:bg-alabaster hover:text-burgundy"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-burgundy" aria-hidden="true" />
                        <span>Address copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy full address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal variant="curtain" className="lg:col-span-7" delayMs={80}>
              <div className="h-full min-h-[380px] overflow-hidden rounded-2xl border border-stone-border bg-alabaster">
                <iframe
                  title="Interactive Google Map of Maharaja Hotel, Suratgarh Road, Hardeep Colony, Sri Ganganagar"
                  src={HOTEL.mapsEmbedUrl}
                  className="h-full min-h-[380px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Nearby Landmarks */}
      <section className="border-t border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <p className="eyebrow">Connectivity</p>
          <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,3rem)] text-espresso">
            Nearby Landmarks
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-stone-border bg-stone-border sm:grid-cols-2 lg:grid-cols-4">
            {NEARBY_LANDMARKS.map((lm, idx) => {
              const Icon = LANDMARK_ICONS[idx] ?? MapPin;
              return (
                <div key={lm.name} className="bg-paper p-7">
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-alabaster text-burgundy"
                    aria-hidden="true"
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
                  </span>
                  <p className="eyebrow mt-4 tabular-nums">{lm.distance}</p>
                  <h3 className="mt-1.5 font-serif text-[24px] leading-snug text-espresso">
                    {lm.name}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-umber">{lm.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-border bg-paper p-6 sm:p-8">
            <div>
              <p className="font-serif text-2xl text-espresso">Arriving soon? Let our desk assist.</p>
              <p className="mt-1 text-[14px] text-umber">
                Share your arrival date and room preference or call reception for route guidance.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Reservation Inquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

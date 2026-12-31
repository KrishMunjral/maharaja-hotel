import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, CheckCircle2, MinusCircle, Phone } from 'lucide-react';
import {
  HOTEL,
  PENDING_VERIFICATION_ITEMS,
  UNAVAILABLE_AMENITIES,
  VERIFIED_FACILITY_CATEGORIES,
} from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';

export function Facilities() {
  usePageMeta({
    title: 'Facilities & Services | Maharaja Hotel, Sri Ganganagar',
    description:
      'Verified amenities at Maharaja Hotel Sri Ganganagar including free Wi-Fi, free parking, air conditioning, 24/7 room service, laundry, restaurant, Madira Bar, and accessible entrance.',
    path: '/facilities',
    breadcrumbName: 'Facilities & Services',
  });

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Facilities &amp; Services</p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso">
              Verified Amenities &amp; Guest Services
            </h1>
            <div className="mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Every facility listed below is verified specifically for the{' '}
              <strong className="text-espresso">Sri Ganganagar</strong> branch using the Google
              Maps About attributes and official Sri Ganganagar webpage. Unavailable and conflicting
              items are called out plainly.
            </p>
          </div>
        </div>
      </section>

      {/* Categorized Verified Facilities */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial space-y-16">
          {VERIFIED_FACILITY_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={Math.min(idx * 60, 180)}>
              <div className="grid grid-cols-1 gap-8 border-b border-stone-border pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="eyebrow tabular-nums">0{idx + 1}</p>
                  <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] text-espresso">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-umber">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-stone-border bg-stone-border sm:grid-cols-2 lg:col-span-8">
                  {category.items.map((item, itemIdx) => {
                    const isOddLast =
                      category.items.length % 2 === 1 && itemIdx === category.items.length - 1;
                    return (
                      <div
                        key={item.name}
                        className={`bg-paper p-6 ${isOddLast ? 'sm:col-span-2' : ''}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-burgundy"
                            aria-hidden="true"
                          />
                          <div>
                            <h3 className="font-serif text-[22px] leading-snug text-espresso">
                              {item.name}
                            </h3>
                            <p className="mt-1.5 text-[13px] leading-relaxed text-umber">
                              {item.detail}
                            </p>
                            <p className="mt-3 text-[10px] font-medium uppercase tracking-wideLabel text-brass-text">
                              Source: {item.source}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Unavailable & Pending Verification Transparency */}
      <section className="border-t border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-2xl border border-stone-border bg-paper p-7 sm:p-8 h-full">
                <p className="eyebrow flex items-center gap-2 text-umber">
                  <MinusCircle className="h-4 w-4 text-umber" aria-hidden="true" />
                  <span>Marked Unavailable on Maps</span>
                </p>
                <h2 className="mt-3 font-serif text-3xl text-espresso">Not Offered On Site</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-umber">
                  The following features are explicitly marked unavailable on the Sri Ganganagar
                  Google Maps listing:
                </p>
                <ul className="mt-5 divide-y divide-stone-border border-y border-stone-border">
                  {UNAVAILABLE_AMENITIES.map((name) => (
                    <li
                      key={name}
                      className="flex items-center justify-between py-3 text-[14px] text-espresso"
                    >
                      <span>{name}</span>
                      <span className="text-[11px] uppercase tracking-wideLabel text-umber">
                        No
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delayMs={80}>
              <div className="rounded-2xl border border-brass/35 bg-paper p-7 sm:p-8 h-full">
                <p className="eyebrow flex items-center gap-2 text-burgundy">
                  <AlertCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Owner Verification Queue</span>
                </p>
                <h2 className="mt-3 font-serif text-3xl text-espresso">
                  Discrepancies Pending Confirmation
                </h2>
                <ul className="mt-5 divide-y divide-stone-border border-y border-stone-border">
                  {PENDING_VERIFICATION_ITEMS.map((entry) => (
                    <li key={entry.item} className="py-3.5">
                      <p className="text-[14px] font-medium text-espresso">{entry.item}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-umber">{entry.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Link to="/contact" className="btn-primary">
              <span>Ask About a Specific Amenity</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={HOTEL.phoneHref} className="btn-outline-dark">
              <Phone className="h-4 w-4 text-brass-text" aria-hidden="true" />
              <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

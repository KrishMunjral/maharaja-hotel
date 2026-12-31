import {
  Accessibility,
  ArrowRight,
  Bath,
  BedDouble,
  Car,
  Coffee,
  ConciergeBell,
  Laptop,
  Newspaper,
  Phone,
  Shirt,
  Smile,
  Tv,
  UtensilsCrossed,
  VolumeX,
  Wifi,
  Wind,
  Wine,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { HOTEL, VERIFIED_FACILITY_CATEGORIES } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';

const FACILITY_ICONS: Record<string, LucideIcon> = {
  'Air Conditioning': Wind,
  'Free Wi-Fi': Wifi,
  'Flat-Screen TV': Tv,
  'Minibar & Tea / Coffee Maker': Coffee,
  'Executive Work Desk': Laptop,
  'En-Suite Bathroom': Bath,
  'Sound-Proof Windows': VolumeX,
  'In-House Restaurant': UtensilsCrossed,
  'Madira Bar': Wine,
  'Free Breakfast': Coffee,
  '24/7 Room Service': ConciergeBell,
  'Laundry Service': Shirt,
  '100% Power Backup': Zap,
  'Daily Newspaper': Newspaper,
  'Free Parking': Car,
  'Wheelchair-Accessible Entrance': Accessibility,
  'Child-Friendly Stay': Smile,
};

export function Facilities() {
  const { openDrawer } = useInquiryDrawer();

  usePageMeta({
    title: 'Facilities & Services | Maharaja Hotel, Sri Ganganagar',
    description:
      'Amenities at Maharaja Hotel Sri Ganganagar including free Wi-Fi, free parking, air conditioning, 24/7 room service, laundry, restaurant, Madira Bar, and accessible entrance.',
    path: '/facilities',
    breadcrumbName: 'Facilities & Services',
  });

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Facilities &amp; Services</p>
            <SplitHeadline
              text="Amenities & Guest Services"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={60}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Everything designed to make your stay in Sri Ganganagar comfortable — from cool, quiet
              rooms and complimentary parking to round-the-clock room service and on-site dining.
            </p>
          </div>
        </div>
      </section>

      {/* Categorized Facilities */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial space-y-16">
          {VERIFIED_FACILITY_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} variant="card" delayMs={Math.min(idx * 55, 165)}>
              <div className="grid grid-cols-1 gap-8 border-b border-stone-border pb-16 last:border-b-0 last:pb-0 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="eyebrow tabular-nums">0{idx + 1}</p>
                  <h2 className="mt-2 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.12] text-espresso">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-umber">{category.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-stone-border bg-stone-border sm:grid-cols-2 lg:col-span-8">
                  {category.items.map((item, itemIdx) => {
                    const isOddLast =
                      category.items.length % 2 === 1 && itemIdx === category.items.length - 1;
                    const Icon = FACILITY_ICONS[item.name] ?? BedDouble;
                    return (
                      <div
                        key={item.name}
                        className={`bg-paper p-6 transition-colors hover:bg-ivory/60 ${
                          isOddLast ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <span
                            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-alabaster text-burgundy"
                            aria-hidden="true"
                          >
                            <Icon className="h-5 w-5" strokeWidth={1.65} />
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-serif text-[22px] leading-snug text-espresso">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-[13px] leading-relaxed text-umber">
                              {item.detail}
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

      {/* Guest Assistance CTA */}
      <section className="border-t border-stone-border bg-alabaster py-16">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 rounded-3xl border border-stone-border bg-paper p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="eyebrow">Guest Support</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso">
                Planning a Special Stay or Group Visit?
              </h2>
              <p className="text-[14px] leading-relaxed text-umber">
                Reach out to our front desk for extra beds, early arrivals, corporate requirements,
                or event inquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openDrawer({ mode: 'stay' })}
                className="btn-primary"
              >
                <span>Send an inquiry</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </button>
              <a href={HOTEL.phoneHref} className="btn-outline-dark">
                <Phone className="h-4 w-4 text-brass-text" aria-hidden="true" />
                <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

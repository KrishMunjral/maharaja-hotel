import { AlertCircle, ArrowRight, Check, Phone } from 'lucide-react';
import { HOTEL, ROOM_CATEGORIES } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';
import { Reveal } from '../components/Reveal';

export function Rooms() {
  const { openDrawer } = useInquiryDrawer();
  usePageMeta({
    title: 'Rooms & Suites | Maharaja Hotel, Sri Ganganagar',
    description:
      'Explore Maharaja Suite, Super Deluxe, and Deluxe accommodation categories at Maharaja Hotel Sri Ganganagar. Air-conditioned rooms with Wi-Fi, flat-screen TV, minibar, and 24/7 room service.',
    path: '/rooms',
    breadcrumbName: 'Rooms & Suites',
  });

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Accommodation</p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso">
              Rooms &amp; Suites
            </h1>
            <div className="mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Accommodation categories listed on the official Maharaja Hotel Sri Ganganagar page:
              Maharaja Suite, Super Deluxe Room, and Deluxe Room. Contact reception directly for
              current availability and nightly tariffs.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Architectural Editorial Spreads */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial space-y-20 sm:space-y-28">
          {ROOM_CATEGORIES.map((room, index) => {
            const reversed = index % 2 === 1;
            return (
              <Reveal key={room.id} variant="card">
                <article
                  id={room.id}
                  className="grid grid-cols-1 items-center gap-10 border-b border-stone-border pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={`overflow-hidden rounded-2xl border border-stone-border bg-charcoal lg:col-span-6 ${
                      reversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.imageAlt}
                      width={1200}
                      height={800}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className={`aspect-[4/3] w-full object-cover ${
                        room.objectPosition ?? 'object-center'
                      } transition-transform duration-700 ease-editorial hover:scale-[1.03]`}
                    />
                  </div>

                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="eyebrow tabular-nums">
                      Category {room.code} · {room.subtitle}
                    </p>
                    <h2 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] text-espresso">
                      {room.name}
                    </h2>
                    <div className="mt-4 h-[1px] w-14 bg-brass" aria-hidden="true" />
                    <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.72] text-umber">
                      {room.description}
                    </p>

                    <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {room.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[14px] text-espresso"
                        >
                          <Check className="h-4 w-4 shrink-0 text-burgundy" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 space-y-1.5 border-t border-stone-border pt-5 text-[13px] text-umber">
                      <p>
                        <strong className="text-espresso">Occupancy:</strong> {room.occupancyNote}
                      </p>
                      <p>
                        <strong className="text-espresso">Tariff:</strong> {room.tariffNote}
                      </p>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => openDrawer({ mode: 'stay', room: room.name })}
                        className="btn-primary group"
                      >
                        <span>Inquire for {room.name}</span>
                        <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
                      </button>
                      <a href={HOTEL.phoneHref} className="btn-outline-dark">
                        <Phone className="h-4 w-4 text-brass-text" aria-hidden="true" />
                        <span className="tabular-nums">{HOTEL.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Pricing & Policy Verification Transparency Note */}
      <section className="border-t border-stone-border bg-alabaster py-16">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-6 rounded-2xl border border-brass/35 bg-paper p-7 sm:p-9 md:grid-cols-12 md:items-start">
            <div className="md:col-span-1">
              <AlertCircle className="h-6 w-6 text-burgundy" aria-hidden="true" />
            </div>
            <div className="space-y-3 md:col-span-11">
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso">
                Rate &amp; Check-In Timing Notice
              </h2>
              <p className="text-[14px] leading-relaxed text-umber max-w-[78ch]">
                Because published figures differ between the hotel&rsquo;s legacy Sri Ganganagar
                webpage (which lists older rack tariffs and 1:00 PM check-in / 11:00 AM check-out),
                Google Maps (showing 12:00 AM / 12:00 AM and dynamic partner prices), and online
                travel portals, we omit unconfirmed rates here. Please contact reception directly at{' '}
                <a href={HOTEL.phoneHref} className="font-medium text-burgundy underline underline-offset-4 tabular-nums">
                  {HOTEL.phoneDisplay}
                </a>{' '}
                for verified live tariffs, breakfast inclusions, and exact check-in/check-out
                timings.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

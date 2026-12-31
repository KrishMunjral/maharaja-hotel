import { useState } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { formatINR, HOTEL, ROOM_CATEGORIES } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';

export function Rooms() {
  const { openDrawer } = useInquiryDrawer();
  const [activePhotos, setActivePhotos] = useState<Record<string, number>>({});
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
            <SplitHeadline
              text="Rooms & Suites"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={70}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Choose from the Maharaja Suite, Super Deluxe Room, or Deluxe Room — thoughtfully
              prepared for business stays and family visits in Sri Ganganagar. Published room rates
              start from {formatINR(2875)} per night; contact reception to confirm current
              availability and taxes.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Architectural Editorial Spreads */}
      <section className="py-16 sm:py-24">
        <div className="container-editorial space-y-20 sm:space-y-28">
          {ROOM_CATEGORIES.map((room, index) => {
            const reversed = index % 2 === 1;
            const pIdx = activePhotos[room.id] ?? 0;
            const shownPhoto = room.photos[pIdx] ?? room.photos[0];
            return (
              <Reveal key={room.id} variant={reversed ? 'right' : 'left'}>
                <article
                  id={room.id}
                  className="grid grid-cols-1 items-center gap-10 border-b border-stone-border pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-14"
                >
                  <div className={`space-y-3 lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden rounded-3xl border border-stone-border bg-alabaster">
                      <img
                        key={shownPhoto.src}
                        src={shownPhoto.src}
                        alt={shownPhoto.alt}
                        width={1000}
                        height={667}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        className="carousel-fade aspect-[4/3] w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                      />
                    </div>
                    <div className="grid grid-cols-4 gap-2.5">
                      {room.photos.map((photo, idx) => (
                        <button
                          key={photo.src}
                          type="button"
                          onClick={() =>
                            setActivePhotos((prev) => ({ ...prev, [room.id]: idx }))
                          }
                          aria-label={`View ${room.name} — ${photo.label}`}
                          aria-current={idx === pIdx ? 'true' : undefined}
                          className={`overflow-hidden rounded-xl border-2 transition-[border-color,opacity,transform] duration-200 active:scale-95 ${
                            idx === pIdx
                              ? 'border-brass opacity-100'
                              : 'border-transparent opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt=""
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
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

                    <div className="mt-7 grid grid-cols-2 gap-3 rounded-2xl border border-stone-border bg-alabaster/70 p-4">
                      <div>
                        <p className="text-[11px] font-medium uppercase tracking-wideLabel text-umber">
                          Single / night
                        </p>
                        <p className="mt-0.5 font-serif text-[28px] leading-none text-espresso tabular-nums">
                          {formatINR(room.priceSingle)}
                        </p>
                      </div>
                      <div className="border-l border-stone-border pl-4">
                        <p className="text-[11px] font-medium uppercase tracking-wideLabel text-umber">
                          Double / night
                        </p>
                        <p className="mt-0.5 font-serif text-[28px] leading-none text-espresso tabular-nums">
                          {formatINR(room.priceDouble)}
                        </p>
                      </div>
                      <p className="col-span-2 border-t border-stone-border/80 pt-2.5 text-[12px] text-umber">
                        Extra person {formatINR(HOTEL.extraPersonRate)}/night. Applicable taxes and
                        seasonal availability confirmed by reception.
                      </p>
                    </div>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => openDrawer({ mode: 'stay', room: room.name })}
                        className="btn-primary group"
                      >
                        <span>Book {room.name}</span>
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

      {/* Direct Reservations & Group Stays */}
      <section className="border-t border-stone-border bg-alabaster py-16">
        <div className="container-editorial">
          <div className="flex flex-col gap-6 rounded-3xl border border-stone-border bg-paper p-7 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="eyebrow">Direct Desk</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-espresso">
                Direct Reservations &amp; Group Stays
              </h2>
              <p className="text-[14px] leading-relaxed text-umber">
                Speak directly with our reception team for today&rsquo;s room tariffs, breakfast
                inclusions, corporate bookings, extra-bed arrangements, and flexible check-in
                requests.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openDrawer({ mode: 'stay' })}
                className="btn-primary"
              >
                <span>Reserve a stay</span>
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
              </button>
              <a href={HOTEL.phoneHref} className="btn-outline-dark">
                <Phone className="h-4 w-4 text-brass-text" aria-hidden="true" />
                <span className="tabular-nums">{HOTEL.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

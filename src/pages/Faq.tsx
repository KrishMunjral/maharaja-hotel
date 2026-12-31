import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone } from 'lucide-react';
import { formatINR, HOTEL } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { useInquiryDrawer } from '../components/QuickInquiryDrawer';
import { Reveal } from '../components/Reveal';
import { SplitHeadline } from '../components/SplitHeadline';

const FAQS = [
  {
    q: 'What are the room categories and nightly tariffs?',
    a: `Published hotel rack rates per night (excluding applicable taxes) are: Deluxe Room ${formatINR(2875)} single / ${formatINR(3350)} double; Super Deluxe Room ${formatINR(3475)} single / ${formatINR(3850)} double; and Maharaja Suite ${formatINR(3575)} single / ${formatINR(3950)} double. An extra person charge is ${formatINR(HOTEL.extraPersonRate)} per night. Please confirm live availability and final tax-inclusive rates with reception at ${HOTEL.phoneDisplay}.`,
  },
  {
    q: 'Does submitting the online form confirm my room immediately?',
    a: 'No. Submitting a stay or dining inquiry sends your request details (or prepares an email draft). A reservation is confirmed only after Maharaja Hotel verifies availability and contacts you directly. No online payment or card details are collected on this website.',
  },
  {
    q: 'What is the minimum age to book a room?',
    a: 'In line with the Indian Contract Act, 1872 and hotel check-in rules, the primary guest making a booking must be 18 years of age or older. Guests under 18 may stay when accompanied by a parent or legal guardian.',
  },
  {
    q: 'Is valid ID proof required at check-in?',
    a: 'Yes. All adult guests are required to present an original, valid government-issued photo ID (such as Aadhaar Card, Passport, Driving Licence, or Voter ID) at reception during check-in. Please do not email or upload ID images on this website.',
  },
  {
    q: 'What are the check-in and check-out timings?',
    a: 'Please confirm your exact check-in, check-out, and early arrival or late departure requests directly with reception when booking at 0154 401 5955.',
  },
  {
    q: 'Which amenities are available at Maharaja Hotel Sri Ganganagar?',
    a: 'Guest amenities include air-conditioned rooms, free Wi-Fi, free breakfast options (confirm plan inclusions on booking), free on-site parking, an in-house restaurant, Madira Bar, 24/7 room service, laundry service, accessible entrance ramps, and family-friendly accommodation.',
  },
  {
    q: 'Are there age rules for Madira Bar?',
    a: 'Yes. Under Section 22 of the Rajasthan Excise Act, alcohol is served strictly to guests aged 18 years or older upon presentation of valid government-issued photo ID. Madira Bar remains closed on notified dry days.',
  },
  {
    q: 'Where is the hotel located and how far is the railway station?',
    a: `Maharaja Hotel is located at ${HOTEL.fullAddress} (NH 62, near Shiv Circle). Gauri Shankar Mandir is about a 9-minute walk away, and Sri Ganganagar Junction Railway Station is approximately 3 km away.`,
  },
  {
    q: 'How can I cancel, modify, or request a refund?',
    a: `Since bookings and payments are confirmed directly with reception rather than through an automated payment gateway on this site, please call ${HOTEL.phoneDisplay} or email ${HOTEL.email} to modify or cancel your stay and confirm applicable terms.`,
  },
] as const;

export function Faq() {
  const { openDrawer } = useInquiryDrawer();

  usePageMeta({
    title: 'Frequently Asked Questions (FAQ) | Maharaja Hotel, Sri Ganganagar',
    description:
      'Answers to common guest questions about room tariffs, booking, age & ID proof rules, amenities, Madira Bar, check-in policies, and directions to Maharaja Hotel Sri Ganganagar.',
    path: '/faq',
    breadcrumbName: 'FAQ',
  });

  useEffect(() => {
    const script = document.createElement('script');
    script.id = 'faq-ld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
    document.head.appendChild(script);
    return () => {
      document.getElementById('faq-ld')?.remove();
    };
  }, []);

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Guest Help</p>
            <SplitHeadline
              text="Frequently Asked Questions"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={60}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Quick answers about room rates, booking inquiries, ID requirements, amenities, and
              visiting Maharaja Hotel on Suratgarh Road, Sri Ganganagar.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-editorial max-w-4xl space-y-3">
          {FAQS.map((item, idx) => (
            <Reveal key={item.q} variant="up" delayMs={Math.min(idx * 35, 180)}>
              <details
                open={idx === 0}
                className="group rounded-2xl border border-stone-border bg-paper px-6 py-4 transition-colors open:border-brass/60"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-serif text-[22px] leading-snug text-espresso">
                  <span>{item.q}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-brass-text transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-stone-border/70 pt-3 text-[15px] leading-[1.72] text-umber">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}

          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-stone-border bg-alabaster p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl text-espresso">Still have a question?</h2>
              <p className="mt-1 text-[14px] text-umber">
                Read our{' '}
                <Link to="/privacy" className="font-medium text-burgundy underline underline-offset-4">
                  Privacy &amp; Security Policy
                </Link>{' '}
                or speak with reception directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button type="button" onClick={() => openDrawer({ mode: 'stay' })} className="btn-primary">
                Reserve a stay
              </button>
              <a href={HOTEL.phoneHref} className="btn-outline-dark bg-paper">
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

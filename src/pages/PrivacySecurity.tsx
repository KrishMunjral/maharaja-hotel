import { Link } from 'react-router-dom';
import { Lock, Mail, Phone, ShieldCheck } from 'lucide-react';
import { HOTEL } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { SplitHeadline } from '../components/SplitHeadline';

export function PrivacySecurity() {
  usePageMeta({
    title: 'Privacy, Security & Legal Terms | Maharaja Hotel, Sri Ganganagar',
    description:
      'Privacy notice, website security practices, guest age & ID rules, grievance redressal, and Indian legal compliance information for Maharaja Hotel, Sri Ganganagar.',
    path: '/privacy',
    breadcrumbName: 'Privacy & Security',
  });

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Trust &amp; Compliance</p>
            <SplitHeadline
              text="Privacy, Security & Legal Notice"
              className="mt-3 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-[1.06] text-espresso"
              staggerMs={55}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[64ch] text-[16px] leading-[1.72] text-umber">
              This page explains how Maharaja Hotel, Sri Ganganagar collects, uses, and protects
              guest information in alignment with applicable Indian laws, including the Digital
              Personal Data Protection Act, 2023 (DPDP Act), the Information Technology Act, 2000
              (and SPDI Rules, 2011), and Consumer Protection (E-Commerce) Rules, 2020.
            </p>
            <p className="mt-3 text-[13px] text-umber">Last updated: December 31, 2026</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-editorial max-w-4xl space-y-10 text-[15px] leading-[1.75] text-umber">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-paper p-6">
              <ShieldCheck className="h-5 w-5 text-burgundy" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-2xl text-espresso">No Card Data Collected</h2>
              <p className="mt-1.5 text-[14px]">
                This website does not process online payments or ask for credit/debit card numbers,
                UPI PINs, Aadhaar numbers, or passport scans.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-border bg-paper p-6">
              <Lock className="h-5 w-5 text-burgundy" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-2xl text-espresso">No Ad-Tracking Cookies</h2>
              <p className="mt-1.5 text-[14px]">
                We do not install third-party advertising trackers or sell guest contact details to
                brokers or marketing agencies.
              </p>
            </div>
          </div>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">1. Data We Collect &amp; Purpose</h2>
            <p>
              When you voluntarily submit a booking inquiry, dining inquiry, or review, we process
              only the details you provide: name, phone number, optional email address, preferred
              dates, guest count, room category, primary guest age (to verify adult booking
              eligibility), and optional notes.
            </p>
            <p>
              Your data is used <strong className="text-espresso">solely</strong> to respond to your
              stay or dining request, verify availability, quote applicable tariffs/taxes, or
              display feedback you submit. We rely on your clear affirmative consent (unchecked
              consent box) prior to processing inquiry data.
            </p>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              2. Age Requirement &amp; Protection of Minors (DPDP Act §9)
            </h2>
            <p>
              Under the Indian Contract Act, 1872 and hotel check-in norms, the primary guest
              submitting a room reservation inquiry must be <strong className="text-espresso">18 years or older</strong>.
              If a minor wishes to stay at Maharaja Hotel, the booking must be made by a parent or
              lawful guardian. We do not knowingly collect personal data directly from children.
            </p>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              3. Pricing Transparency &amp; Inquiry Disclaimer
            </h2>
            <p>
              Published nightly room tariffs shown on this website exclude applicable GST/taxes and
              may vary by season, dates, or occupancy. Submitting an inquiry does{' '}
              <strong className="text-espresso">not</strong> create a confirmed booking or binding
              contract until confirmed directly by Maharaja Hotel reception.
            </p>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              4. Check-In ID &amp; Madira Bar Compliance
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Valid original government-issued photo ID is required in person at reception at
                check-in for all adult guests as required by applicable Indian hotel regulations.
              </li>
              <li>
                Under Section 22 of the Rajasthan Excise Act, alcohol service at Madira Bar is
                strictly limited to guests aged <strong className="text-espresso">18+</strong> with
                valid photo ID. The bar remains closed on notified dry days.
              </li>
            </ul>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              5. Website Security &amp; Browser Storage
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Security controls include strict Content Security Policy (CSP),{' '}
                <code>Referrer-Policy</code>, HTTPS-only inquiry endpoint enforcement, input
                sanitization, honeypot spam traps, and a short submission cooldown.
              </li>
              <li>
                Temporary browser storage (<code>sessionStorage</code>) prevents accidental repeat
                submissions. Reviews posted directly on the{' '}
                <Link to="/about" className="text-burgundy underline underline-offset-4">
                  About page
                </Link>{' '}
                are stored locally in your browser (<code>localStorage</code>) on your device and
                can be deleted anytime.
              </li>
              <li>
                Embedded Google Maps iframes and Google Fonts are served directly by Google under
                their respective privacy policies.
              </li>
            </ul>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              6. Your Data Rights &amp; Grievance Redressal
            </h2>
            <p>
              Under the DPDP Act, 2023 you have the right to request access to, correction of,
              withdrawal of consent for, or erasure of your personal data shared with us, as well as
              to raise any complaint or grievance.
            </p>
            <div className="mt-4 rounded-2xl border border-stone-border bg-alabaster p-6 text-[14px] text-espresso space-y-2">
              <p>
                <strong>Entity / Property:</strong> {HOTEL.name}, Sri Ganganagar ({HOTEL.group})
              </p>
              <p>
                <strong>Address:</strong> {HOTEL.fullAddress}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-burgundy" aria-hidden="true" />
                <a href={HOTEL.phoneHref} className="tabular-nums underline underline-offset-4">
                  {HOTEL.phoneDisplay} ({HOTEL.phoneIntl})
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-burgundy" aria-hidden="true" />
                <a href={`mailto:${HOTEL.email}`} className="break-all underline underline-offset-4">
                  {HOTEL.email}
                </a>
              </p>
              <p className="pt-2 text-[13px] text-umber">
                Grievance acknowledgement target: within 48 hours. Resolution target: within 30
                days of receipt (Consumer Protection E-Commerce Rules, 2020).
              </p>
            </div>
          </article>

          <article className="space-y-2.5 border-t border-stone-border pt-8">
            <h2 className="font-serif text-3xl text-espresso">
              7. Intellectual Property &amp; Governing Law
            </h2>
            <p>
              Website design, text, and graphics belong to their respective owners and may not be
              copied for deceptive impersonation. These terms are governed by the laws of India,
              and any disputes arising in connection with this website are subject to the
              jurisdiction of the competent courts in Sri Ganganagar, Rajasthan.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}

import React, { useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { formatINR, HOTEL, ROOM_CATEGORIES } from '../data/hotelData';
import { usePageMeta } from '../lib/seo';
import { SplitHeadline } from '../components/SplitHeadline';
import {
  buildVerifiedWhatsAppUrl,
  checkRateLimit,
  sanitizeField,
  SubmissionResult,
  submitReservationInquiry,
} from '../lib/inquiryService';

interface FormState {
  name: string;
  age: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  inquiryType: 'Room Reservation' | 'Dining / Group Table';
  roomCategory: string;
  notes: string;
  consent: boolean;
  website: string; // honeypot spam trap
}

type FormErrors = Partial<Record<keyof FormState | 'form', string>>;

export function Contact() {
  usePageMeta({
    title: 'Contact & Reservations | Maharaja Hotel, Sri Ganganagar',
    description:
      'Send a reservation or dining inquiry to Maharaja Hotel on Suratgarh Road, Hardeep Colony, Sri Ganganagar. Call 0154 401 5955 directly or request room availability online.',
    path: '/contact',
    breadcrumbName: 'Contact & Reservations',
  });

  const [params] = useSearchParams();
  const renderedAtRef = useRef<number>(Date.now());
  const firstInputRef = useRef<HTMLInputElement>(null);

  const initialInquiryType =
    params.get('inquiry') === 'dining' ? 'Dining / Group Table' : 'Room Reservation';

  const roomParam = params.get('room');
  const initialRoom = ROOM_CATEGORIES.some((r) => r.name === roomParam)
    ? (roomParam as string)
    : ROOM_CATEGORIES[0].name;

  const [form, setForm] = useState<FormState>({
    name: '',
    age: '',
    phone: '',
    email: '',
    checkIn: params.get('checkIn') ?? '',
    checkOut: params.get('checkOut') ?? '',
    adults: params.get('adults') ?? '2',
    children: '0',
    inquiryType: initialInquiryType,
    roomCategory: initialRoom,
    notes: '',
    consent: false,
    website: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const whatsappUrl = buildVerifiedWhatsAppUrl(
    `Hello Maharaja Hotel Sri Ganganagar, I would like to inquire about a ${form.inquiryType.toLowerCase()}.`
  );

  const isRoomInquiry = form.inquiryType === 'Room Reservation';

  const update = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const nameClean = sanitizeField(form.name, 120);
    const phoneDigits = form.phone.replace(/\D/g, '');
    const emailClean = sanitizeField(form.email, 160);

    if (nameClean.length < 2) next.name = 'Please enter the guest full name (at least 2 characters).';
    const numericAge = Number(form.age);
    if (!form.age || !Number.isFinite(numericAge) || numericAge < 1 || numericAge > 120) {
      next.age = 'Please enter the primary guest age.';
    } else if (isRoomInquiry && numericAge < 18) {
      next.age = 'Primary guest must be 18 or older to make a room booking.';
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (emailClean && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailClean)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.checkIn) {
      next.checkIn = isRoomInquiry
        ? 'Please select a check-in date.'
        : 'Please select your preferred date.';
    }
    if (isRoomInquiry) {
      if (!form.roomCategory) {
        next.roomCategory = 'Please select a room category.';
      }
      if (!form.checkOut) {
        next.checkOut = 'Please select a check-out date.';
      } else if (form.checkIn && form.checkOut <= form.checkIn) {
        next.checkOut = 'Check-out date must be after check-in date.';
      }
    }
    if (!form.consent) {
      next.consent = 'Please confirm consent under our Privacy & Security policy.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection: honeypot field must remain empty
    if (form.website.trim().length > 0) {
      setResult({
        mode: 'preview',
        referenceId: 'MH-IGNORED',
        message: 'Inquiry could not be processed. Please call 0154 401 5955 directly.',
      });
      return;
    }

    // Spam protection: reject instant automated submits (< 1.2s)
    if (Date.now() - renderedAtRef.current < 1200) {
      setErrors({ form: 'Please review your inquiry details and submit again.' });
      return;
    }

    const rateError = checkRateLimit();
    if (rateError) {
      setErrors({ form: rateError });
      return;
    }

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.getElementById(firstKey);
      el?.focus();
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const outcome = await submitReservationInquiry({
        name: sanitizeField(form.name, 120),
        phone: sanitizeField(form.phone, 24),
        email: sanitizeField(form.email, 160),
        checkIn: form.checkIn,
        checkOut: isRoomInquiry ? form.checkOut : '',
        adults: form.adults,
        children: form.children,
        age: form.age,
        consent: form.consent,
        inquiryType: form.inquiryType,
        roomCategory: isRoomInquiry ? form.roomCategory : '',
        notes: sanitizeField(form.notes, 1000),
        submittedAt: new Date().toISOString(),
      });
      setResult(outcome);
    } catch {
      setErrors({
        form: 'Unable to send your inquiry right now. Please call 0154 401 5955 directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    renderedAtRef.current = Date.now();
    window.setTimeout(() => firstInputRef.current?.focus(), 0);
  };

  const errorCount = Object.values(errors).filter(Boolean).length;

  return (
    <div>
      <section className="border-b border-stone-border bg-alabaster py-16 sm:py-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <p className="eyebrow">Contact &amp; Reservations</p>
            <SplitHeadline
              text="Direct Reservation Inquiry"
              className="mt-3 font-serif text-[clamp(2.5rem,5vw,4.2rem)] leading-[1.06] text-espresso"
              staggerMs={60}
            />
            <div className="hero-rule-draw mt-6 h-[1px] w-16 bg-brass" aria-hidden="true" />
            <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-umber">
              Submit your stay or dining request below, or call the front desk directly at{' '}
              <a
                href={HOTEL.phoneHref}
                className="font-medium text-burgundy underline underline-offset-4 tabular-nums"
              >
                {HOTEL.phoneDisplay}
              </a>
              . Bookings are not confirmed automatically until verified by Maharaja Hotel.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Column */}
            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-stone-border bg-alabaster p-7 space-y-6">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">Primary Telephone</p>
                    <a
                      href={HOTEL.phoneHref}
                      className="mt-1 inline-block text-[20px] font-medium tabular-nums text-espresso hover:text-burgundy transition-colors"
                    >
                      {HOTEL.phoneDisplay}
                    </a>
                    <p className="text-[12px] text-umber tabular-nums">{HOTEL.phoneIntl}</p>
                    <div className="mt-3 space-y-1 border-t border-stone-border/70 pt-2.5 text-[12px] text-umber">
                      {HOTEL.legacyPhones.map((lp) => (
                        <p key={lp.href}>
                          {lp.label.replace(' (Legacy)', '')}:{' '}
                          <a href={lp.href} className="tabular-nums text-espresso hover:text-burgundy">
                            {lp.display}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-stone-border pt-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="eyebrow">Email</p>
                    <a
                      href={`mailto:${HOTEL.email}`}
                      className="mt-1 block break-all text-[14px] font-medium text-espresso hover:text-burgundy transition-colors"
                    >
                      {HOTEL.email}
                    </a>
                  </div>
                </div>

                {whatsappUrl && (
                  <div className="flex items-start gap-3 border-t border-stone-border pt-5">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-burgundy"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="eyebrow">WhatsApp</p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-dark mt-2 px-4 py-2 text-[11px]"
                      >
                        Message on WhatsApp
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 border-t border-stone-border pt-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-burgundy" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">Address</p>
                    <p className="mt-1 text-[14px] leading-relaxed text-espresso">
                      {HOTEL.fullAddress}
                    </p>
                    <a
                      href={HOTEL.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-medium text-burgundy underline underline-offset-4 hover:text-espresso"
                    >
                      <span>Get Google Maps directions</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-stone-border pt-5 text-[12px] leading-relaxed text-umber">
                  <p>
                    <strong className="text-espresso">Check-in / Check-out:</strong>{' '}
                    {HOTEL.checkInPolicyNote}
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-stone-border bg-alabaster">
                <iframe
                  title="Map showing Maharaja Hotel Sri Ganganagar"
                  src={HOTEL.mapsEmbedUrl}
                  className="aspect-[4/3] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-8">
              {result ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-brass bg-paper p-8 sm:p-10 space-y-5"
                >
                  <CheckCircle2 className="h-9 w-9 text-burgundy" aria-hidden="true" />
                  <div>
                    <p className="eyebrow">
                      {result.mode === 'live' ? 'Inquiry Transmitted' : 'Preview Mode Recorded'} ·{' '}
                      <span className="tabular-nums">{result.referenceId}</span>
                    </p>
                    <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-espresso">
                      Thank you, {form.name}
                    </h2>
                  </div>
                  <p className="text-[15px] leading-relaxed text-umber">{result.message}</p>

                  <dl className="grid grid-cols-1 gap-4 border-y border-stone-border py-5 text-[14px] sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wideLabel text-umber">Type</dt>
                      <dd className="mt-0.5 font-medium text-espresso">{form.inquiryType}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wideLabel text-umber">Phone</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-espresso">
                        {form.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wideLabel text-umber">Dates</dt>
                      <dd className="mt-0.5 font-medium tabular-nums text-espresso">
                        {form.checkIn}
                        {isRoomInquiry && form.checkOut ? ` → ${form.checkOut}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wideLabel text-umber">Guests</dt>
                      <dd className="mt-0.5 font-medium text-espresso">
                        {form.adults} {Number(form.adults) === 1 ? 'Adult' : 'Adults'}
                        {Number(form.children) > 0
                          ? `, ${form.children} ${Number(form.children) === 1 ? 'Child' : 'Children'}`
                          : ''}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap gap-3.5 pt-1">
                    <a href={HOTEL.phoneHref} className="btn-primary">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
                    </a>
                    <button type="button" onClick={resetForm} className="btn-outline-dark">
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-stone-border bg-paper p-6 sm:p-10 space-y-6"
                >
                  {/* Honeypot anti-spam trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Leave this field empty</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => update('website', e.target.value)}
                    />
                  </div>

                  {errorCount > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-burgundy/40 bg-burgundy/5 p-4 text-[13px] text-burgundy"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-medium">
                          {errors.form
                            ? errors.form
                            : `Please review ${errorCount} highlighted field${
                                errorCount === 1 ? '' : 's'
                              } below.`}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Inquiry Type Selector */}
                  <fieldset>
                    <legend className="mb-2.5 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso">
                      Inquiry Type
                    </legend>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(['Room Reservation', 'Dining / Group Table'] as const).map((type) => {
                        const selected = form.inquiryType === type;
                        return (
                          <label
                            key={type}
                            className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[14px] transition-colors ${
                              selected
                                ? 'border-burgundy bg-burgundy/5 text-burgundy font-medium'
                                : 'border-stone-border bg-ivory/40 text-espresso hover:border-burgundy/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="inquiryType"
                              value={type}
                              checked={selected}
                              onChange={() => update('inquiryType', type)}
                              className="h-4 w-4 accent-[#6D1D2C]"
                            />
                            <span>{type}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="name"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        Guest Name *
                      </label>
                      <input
                        ref={firstInputRef}
                        id="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className="field-input"
                        placeholder="Full name"
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1.5 text-[12px] text-burgundy">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="age"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        Age *
                      </label>
                      <input
                        id="age"
                        type="number"
                        inputMode="numeric"
                        min={isRoomInquiry ? 18 : 1}
                        max={120}
                        required
                        value={form.age}
                        onChange={(e) => update('age', e.target.value)}
                        aria-invalid={Boolean(errors.age)}
                        aria-describedby={errors.age ? 'age-error' : undefined}
                        className="field-input px-3 tabular-nums"
                        placeholder={isRoomInquiry ? '18+' : 'Age'}
                      />
                      {errors.age && (
                        <p id="age-error" className="mt-1.5 text-[12px] text-burgundy">
                          {errors.age}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-5">
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className="field-input tabular-nums"
                        placeholder="+91 98XXX XXXXX"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-[12px] text-burgundy">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className="field-input"
                      placeholder="guest@example.com"
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-[12px] text-burgundy">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="checkIn"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        {isRoomInquiry ? 'Check-in Date *' : 'Preferred Date *'}
                      </label>
                      <input
                        id="checkIn"
                        type="date"
                        required
                        value={form.checkIn}
                        onChange={(e) => update('checkIn', e.target.value)}
                        aria-invalid={Boolean(errors.checkIn)}
                        aria-describedby={errors.checkIn ? 'checkIn-error' : undefined}
                        className="field-input tabular-nums"
                      />
                      {errors.checkIn && (
                        <p id="checkIn-error" className="mt-1.5 text-[12px] text-burgundy">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>

                    {isRoomInquiry && (
                      <div>
                        <label
                          htmlFor="checkOut"
                          className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                        >
                          Check-out Date *
                        </label>
                        <input
                          id="checkOut"
                          type="date"
                          required
                          value={form.checkOut}
                          onChange={(e) => update('checkOut', e.target.value)}
                          aria-invalid={Boolean(errors.checkOut)}
                          aria-describedby={errors.checkOut ? 'checkOut-error' : undefined}
                          className="field-input tabular-nums"
                        />
                        {errors.checkOut && (
                          <p id="checkOut-error" className="mt-1.5 text-[12px] text-burgundy">
                            {errors.checkOut}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="adults"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        Adults
                      </label>
                      <select
                        id="adults"
                        value={form.adults}
                        onChange={(e) => update('adults', e.target.value)}
                        className="field-input"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={String(n)}>
                            {n} {n === 1 ? 'Adult' : 'Adults'}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="children"
                        className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                      >
                        Children
                      </label>
                      <select
                        id="children"
                        value={form.children}
                        onChange={(e) => update('children', e.target.value)}
                        className="field-input"
                      >
                        {[0, 1, 2, 3, 4].map((n) => (
                          <option key={n} value={String(n)}>
                            {n} {n === 1 ? 'Child' : 'Children'}
                          </option>
                        ))}
                      </select>
                    </div>

                    {isRoomInquiry && (
                      <div>
                        <label
                          htmlFor="roomCategory"
                          className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                        >
                          Room Category *
                        </label>
                        <select
                          id="roomCategory"
                          required
                          value={form.roomCategory}
                          onChange={(e) => update('roomCategory', e.target.value)}
                          aria-invalid={Boolean(errors.roomCategory)}
                          className="field-input"
                        >
                          {ROOM_CATEGORIES.map((room) => (
                            <option key={room.id} value={room.name}>
                              {room.name} — {formatINR(room.priceSingle)}+
                            </option>
                          ))}
                        </select>
                        {errors.roomCategory && (
                          <p className="mt-1.5 text-[12px] text-burgundy">{errors.roomCategory}</p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-2 block text-[11px] font-medium uppercase tracking-wideLabel text-espresso"
                    >
                      Additional Requirements
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      maxLength={1000}
                      value={form.notes}
                      onChange={(e) => update('notes', e.target.value)}
                      className="field-input min-h-[116px] resize-y"
                      placeholder="Arrival time, extra bedding request, breakfast inclusion question, dietary note..."
                    />
                  </div>

                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-relaxed text-umber">
                      <input
                        id="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => update('consent', e.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#6D1D2C]"
                        required
                      />
                      <span>
                        I agree to the{' '}
                        <Link
                          to="/privacy"
                          className="font-medium text-burgundy underline underline-offset-4"
                        >
                          Privacy &amp; Security Policy
                        </Link>{' '}
                        and consent to Maharaja Hotel processing this inquiry to contact me. *
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1.5 text-[12px] text-burgundy">{errors.consent}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 border-t border-stone-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-[12px] leading-relaxed text-umber">
                      Submitting sends an inquiry only. No payment is taken and no booking is
                      confirmed without direct hotel approval.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full shrink-0 sm:w-auto px-9"
                    >
                      {submitting ? 'Sending Inquiry…' : 'Send Reservation Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

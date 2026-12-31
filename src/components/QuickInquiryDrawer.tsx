import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Copy, Mail, Phone, X } from 'lucide-react';
import { HOTEL, ROOM_CATEGORIES } from '../data/hotelData';
import { lockBackgroundScroll } from '../lib/motion';

type InquiryMode = 'stay' | 'dining';

interface DrawerOptions {
  mode?: InquiryMode;
  room?: string;
}

interface InquiryDrawerContextValue {
  openDrawer: (opts?: DrawerOptions) => void;
  closeDrawer: () => void;
}

const InquiryDrawerContext = createContext<InquiryDrawerContextValue>({
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useInquiryDrawer() {
  return useContext(InquiryDrawerContext);
}

function getTodayIST(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function addDays(dateStr: string, days: number): string {
  const dt = new Date(`${dateStr}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '';
  const dt = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' }).format(dt);
}

export function InquiryDrawerProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<'form' | 'review'>('form');
  const [mode, setMode] = useState<InquiryMode>('stay');
  const [room, setRoom] = useState<string>(ROOM_CATEGORIES[0].name);
  const [checkIn, setCheckIn] = useState<string>('');
  const [checkOut, setCheckOut] = useState<string>('');
  const [guests, setGuests] = useState<number>(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const today = getTodayIST();
  const minCheckOut = checkIn ? addDays(checkIn, 1) : addDays(today, 1);

  const openDrawer = useCallback((opts?: DrawerOptions) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    setMode(opts?.mode ?? 'stay');
    if (opts?.room) {
      setRoom(opts.room);
    } else if (!ROOM_CATEGORIES.some((r) => r.name === room)) {
      setRoom(ROOM_CATEGORIES[0].name);
    }
    setStep('form');
    setError('');
    setCopied(false);
    setOpen(true);
  }, [room]);

  const closeDrawer = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => {
      lastFocusRef.current?.focus({ preventScroll: true });
    }, 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const unlock = lockBackgroundScroll();
    titleRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlock();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeDrawer]);

  const nights =
    mode === 'stay' && checkIn && checkOut && checkOut > checkIn
      ? Math.round(
          (new Date(`${checkOut}T00:00:00Z`).getTime() -
            new Date(`${checkIn}T00:00:00Z`).getTime()) /
            86400000
        )
      : 0;

  const cleanText = (val: string, max: number) => val.replace(/\s+/g, ' ').trim().slice(0, max);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = cleanText(name, 80);
    const cleanPhone = cleanText(phone, 24);

    if (cleanName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (mode === 'stay') {
      if (!checkIn || !checkOut) {
        setError('Please choose both check-in and check-out dates.');
        return;
      }
      if (checkOut <= checkIn) {
        setError('Check-out date must be after check-in.');
        return;
      }
    }

    setStep('review');
    window.setTimeout(() => titleRef.current?.focus({ preventScroll: true }), 0);
  };

  const summaryLines =
    mode === 'stay'
      ? [
          `Maharaja Hotel, Sri Ganganagar — Reservation Inquiry`,
          `Room category: ${room}`,
          `Check-in: ${formatReadableDate(checkIn)}`,
          `Check-out: ${formatReadableDate(checkOut)}${nights ? ` (${nights} ${nights === 1 ? 'night' : 'nights'})` : ''}`,
          `Guests: ${guests}`,
          `Name: ${cleanText(name, 80)}`,
          `Phone: ${cleanText(phone, 24)}`,
          ...(cleanText(note, 220) ? [`Notes: ${cleanText(note, 220)}`] : []),
          ``,
          `Please confirm availability and current room tariff.`,
        ]
      : [
          `Maharaja Hotel, Sri Ganganagar — Table / Dining Inquiry`,
          `Guests: ${guests}`,
          ...(checkIn ? [`Preferred date: ${formatReadableDate(checkIn)}`] : []),
          `Name: ${cleanText(name, 80)}`,
          `Phone: ${cleanText(phone, 24)}`,
          ...(cleanText(note, 220) ? [`Notes: ${cleanText(note, 220)}`] : []),
          ``,
          `Please confirm table availability and current dining hours.`,
        ];

  const summaryText = summaryLines.join('\n');
  const subject = encodeURIComponent(
    mode === 'stay'
      ? `Room Inquiry — ${room} (${cleanText(name, 60)})`
      : `Table Inquiry — ${cleanText(name, 60)}`
  );
  const mailtoHref = `mailto:${HOTEL.email}?subject=${subject}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <InquiryDrawerContext.Provider value={{ openDrawer, closeDrawer }}>
      {children}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-[90] flex justify-end overscroll-none">
            <div
              className="drawer-backdrop absolute inset-0 touch-none bg-[#1B070C]/72"
              onClick={closeDrawer}
              onTouchMove={(e) => e.preventDefault()}
              onWheel={(e) => e.preventDefault()}
              aria-hidden="true"
            />
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-inquiry-title"
              className="drawer-panel relative z-10 flex h-full w-full max-w-[460px] flex-col bg-paper text-espresso shadow-[-24px_0_64px_-20px_rgba(36,22,18,0.45)]"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-stone-border bg-paper px-6">
                <h2
                  id="quick-inquiry-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="font-serif text-[28px] leading-none text-espresso focus:outline-none"
                >
                  {step === 'review'
                    ? 'Review inquiry'
                    : mode === 'dining'
                    ? 'Table inquiry'
                    : 'Reserve a stay'}
                </h2>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close inquiry panel"
                  className="drawer-close inline-flex h-10 w-10 items-center justify-center rounded-full bg-alabaster text-espresso hover:bg-stone-border/70"
                >
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6">
                {step === 'form' ? (
                  <form key="form" onSubmit={handleSubmit} className="drawer-step space-y-5" noValidate>
                    <div
                      role="tablist"
                      aria-label="Inquiry type"
                      className="grid grid-cols-2 gap-1.5 rounded-full border border-stone-border bg-alabaster/70 p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'stay'}
                        onClick={() => {
                          setMode('stay');
                          setError('');
                        }}
                        className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors ${
                          mode === 'stay'
                            ? 'bg-burgundy text-paper'
                            : 'text-umber hover:text-espresso'
                        }`}
                      >
                        Room stay
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'dining'}
                        onClick={() => {
                          setMode('dining');
                          setError('');
                        }}
                        className={`min-h-[38px] rounded-full text-[13px] font-medium transition-colors ${
                          mode === 'dining'
                            ? 'bg-burgundy text-paper'
                            : 'text-umber hover:text-espresso'
                        }`}
                      >
                        Dining / Bar
                      </button>
                    </div>

                    {mode === 'stay' && (
                      <div>
                        <label
                          htmlFor="qi-room"
                          className="mb-1.5 block text-[13px] font-medium text-espresso"
                        >
                          Room category
                        </label>
                        <select
                          id="qi-room"
                          value={room}
                          onChange={(e) => setRoom(e.target.value)}
                          className="field-input"
                        >
                          {ROOM_CATEGORIES.map((rc) => (
                            <option key={rc.id} value={rc.name}>
                              {rc.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="qi-checkin"
                          className="mb-1.5 block text-[13px] font-medium text-espresso"
                        >
                          {mode === 'stay' ? 'Check-in' : 'Date (optional)'}
                        </label>
                        <input
                          id="qi-checkin"
                          type="date"
                          min={today}
                          value={checkIn}
                          onChange={(e) => {
                            const val = e.target.value;
                            setCheckIn(val);
                            if (val && checkOut && checkOut <= val) {
                              setCheckOut(addDays(val, 1));
                            }
                          }}
                          className="field-input px-3 text-[14px]"
                          required={mode === 'stay'}
                        />
                      </div>

                      {mode === 'stay' ? (
                        <div>
                          <label
                            htmlFor="qi-checkout"
                            className="mb-1.5 block text-[13px] font-medium text-espresso"
                          >
                            Check-out
                          </label>
                          <input
                            id="qi-checkout"
                            type="date"
                            min={minCheckOut}
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="field-input px-3 text-[14px]"
                            required
                          />
                        </div>
                      ) : (
                        <div>
                          <label
                            htmlFor="qi-guests"
                            className="mb-1.5 block text-[13px] font-medium text-espresso"
                          >
                            Guests
                          </label>
                          <input
                            id="qi-guests"
                            type="number"
                            min={1}
                            max={30}
                            value={guests}
                            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                            className="field-input"
                          />
                        </div>
                      )}
                    </div>

                    {mode === 'stay' && (
                      <div className="grid grid-cols-2 gap-3 items-end">
                        <div>
                          <label
                            htmlFor="qi-stay-guests"
                            className="mb-1.5 block text-[13px] font-medium text-espresso"
                          >
                            Guests
                          </label>
                          <input
                            id="qi-stay-guests"
                            type="number"
                            min={1}
                            max={12}
                            value={guests}
                            onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))}
                            className="field-input"
                          />
                        </div>
                        <div className="flex min-h-[44px] items-center justify-between rounded-xl bg-alabaster px-4 py-2 text-[13px] font-medium text-espresso">
                          <span>Tariff</span>
                          <span className="text-brass-text tabular-nums">
                            {nights > 0 ? `${nights}n · On inquiry` : 'Confirmed by desk'}
                          </span>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="qi-name"
                        className="mb-1.5 block text-[13px] font-medium text-espresso"
                      >
                        Guest name
                      </label>
                      <input
                        id="qi-name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="field-input"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="qi-phone"
                        className="mb-1.5 block text-[13px] font-medium text-espresso"
                      >
                        Phone number
                      </label>
                      <input
                        id="qi-phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={24}
                        placeholder="+91 ..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="field-input"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="qi-note"
                        className="mb-1.5 block text-[13px] font-medium text-espresso"
                      >
                        Notes <span className="font-normal text-umber">(optional)</span>
                      </label>
                      <textarea
                        id="qi-note"
                        rows={2}
                        maxLength={220}
                        placeholder="Arrival time, extra bed, or seating preference"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="field-input min-h-[72px] resize-none py-2.5"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl border border-burgundy/30 bg-burgundy/5 px-4 py-2.5 text-[13px] font-medium text-burgundy"
                      >
                        {error}
                      </p>
                    )}

                    <button type="submit" className="btn-primary w-full">
                      <span>Prepare inquiry</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    </button>

                    <p className="text-center text-[12px] leading-relaxed text-umber">
                      Reception confirms live room availability, exact tariff, and check-in timing.
                      Prefer a full page?{' '}
                      <Link
                        to="/contact"
                        onClick={closeDrawer}
                        className="font-medium text-burgundy underline underline-offset-4"
                      >
                        Open Contact page
                      </Link>
                    </p>
                  </form>
                ) : (
                  <div key="review" className="drawer-step space-y-5">
                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="inline-flex min-h-[40px] items-center gap-2 text-[13px] font-medium text-burgundy hover:text-espresso transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
                      <span>Edit details</span>
                    </button>

                    <pre className="whitespace-pre-wrap break-words rounded-2xl border border-dashed border-brass/55 bg-alabaster/70 p-5 font-sans text-[14px] leading-relaxed text-espresso">
                      {summaryText}
                    </pre>

                    <div className="space-y-3">
                      <a href={mailtoHref} className="btn-primary w-full">
                        <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                        <span>Open email draft</span>
                      </a>
                      <a href={HOTEL.phoneHref} className="btn-outline-dark w-full">
                        <Phone className="h-4 w-4 text-burgundy" strokeWidth={1.6} aria-hidden="true" />
                        <span className="tabular-nums">Call {HOTEL.phoneDisplay}</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full text-[13px] font-medium text-umber hover:text-burgundy transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-burgundy" strokeWidth={1.8} />
                            <span>Copied to clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" strokeWidth={1.6} />
                            <span>Copy inquiry summary</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-center text-[12px] text-umber break-all">{HOTEL.email}</p>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </InquiryDrawerContext.Provider>
  );
}

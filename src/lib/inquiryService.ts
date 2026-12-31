import { VERIFIED_WHATSAPP_DIGITS } from '../data/hotelData';

export interface ReservationInquiryPayload {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  age?: string;
  consent?: boolean;
  inquiryType: string;
  roomCategory: string;
  notes: string;
  submittedAt: string;
}

export interface SubmissionResult {
  mode: 'live' | 'preview';
  referenceId: string;
  message: string;
}

const RAW_ENDPOINT = (import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined)?.trim() || '';
function resolveSafeEndpoint(raw: string): string {
  if (!raw) return '';
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' ? parsed.toString() : '';
  } catch {
    return '';
  }
}
const ENDPOINT = resolveSafeEndpoint(RAW_ENDPOINT);
const COOLDOWN_KEY = 'maharaja_inquiry_last_ts';
const MIN_COOLDOWN_MS = 15_000;

export function sanitizeField(value: string, maxLength = 500): string {
  return value.replace(/[<>]/g, '').trim().slice(0, maxLength);
}

export function checkRateLimit(): string | null {
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_KEY);
    if (!raw) return null;
    const elapsed = Date.now() - Number(raw);
    if (Number.isFinite(elapsed) && elapsed < MIN_COOLDOWN_MS) {
      const secs = Math.ceil((MIN_COOLDOWN_MS - elapsed) / 1000);
      return `Please wait ${secs} seconds before submitting another inquiry.`;
    }
    return null;
  } catch {
    return null;
  }
}

function recordSubmissionTimestamp() {
  try {
    window.sessionStorage.setItem(COOLDOWN_KEY, String(Date.now()));
  } catch {
    // ignore storage failures in private browsing
  }
}

function generateReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `MH-${stamp}-${rand}`;
}

export async function submitReservationInquiry(
  payload: ReservationInquiryPayload
): Promise<SubmissionResult> {
  const referenceId = generateReference();

  if (ENDPOINT) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10_000);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...payload, referenceId, source: 'maharaja-hotel-website' }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      recordSubmissionTimestamp();
      return {
        mode: 'live',
        referenceId,
        message:
          'Your inquiry has been transmitted to Maharaja Hotel. A booking is not confirmed until our front desk verifies availability and replies.',
      };
    } finally {
      window.clearTimeout(timer);
    }
  }

  // Preview mode (no live backend endpoint configured yet)
  await new Promise((resolve) => window.setTimeout(resolve, 600));
  recordSubmissionTimestamp();
  return {
    mode: 'preview',
    referenceId,
    message:
      'Preview mode: your inquiry details were validated locally. Connect VITE_INQUIRY_ENDPOINT or call 0154 401 5955 directly — no booking has been confirmed.',
  };
}

export function buildVerifiedWhatsAppUrl(message?: string): string | null {
  if (!VERIFIED_WHATSAPP_DIGITS || VERIFIED_WHATSAPP_DIGITS.length < 10) {
    return null;
  }
  const base = `https://wa.me/${VERIFIED_WHATSAPP_DIGITS}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

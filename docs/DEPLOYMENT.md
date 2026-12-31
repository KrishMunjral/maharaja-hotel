# Deployment & Live Backend Integration Guide

> **Important:** Do **not** deploy to a public production domain or modify DNS records without explicit owner approval.

## 1. Pre-Launch Checklist
1. Confirm every item under *Discrepancies Requiring Owner Verification* in `docs/VERIFIED_FACTS.md` (check-in/out times, live tariffs, room count, gym status, dining hours/menu, active email, official WhatsApp number, Party/Kitty Hall).
2. Replace preview Google Maps listing photos with watermark-free original photos supplied/approved by Maharaja Hotel (see `docs/MEDIA_SOURCES.md`).
3. Approve or replace the unofficial geometric crown/arch concept wordmark (`src/components/BrandMark.tsx`).
4. Confirm canonical production URL (update `VITE_SITE_URL`, `index.html`, `public/robots.txt`, and `public/sitemap.xml` if different from `https://mymaharajahotel.com/sgnr/`).

## 2. Connecting Live Inquiry Submissions
Set `VITE_INQUIRY_ENDPOINT` to an HTTPS endpoint (e.g., Formspree, Web3Forms, or a custom serverless function / email relay). Do **not** commit API keys into client-side variables.

Expected `POST` JSON payload from `src/lib/inquiryService.ts`:
```json
{
  "referenceId": "MH-ABC12-XYZ",
  "source": "maharaja-hotel-website",
  "name": "Guest Name",
  "phone": "+91 ...",
  "email": "optional@domain.com",
  "checkIn": "2027-01-10",
  "checkOut": "2027-01-12",
  "adults": "2",
  "children": "0",
  "inquiryType": "Room Reservation",
  "roomCategory": "Maharaja Suite",
  "notes": "Late evening arrival",
  "submittedAt": "2026-12-31T10:00:00.000Z"
}
```

### Recommended Server-Side Controls
- Re-validate every field (required name/phone/dates, `checkOut > checkIn`, string length caps, email syntax).
- Return HTTP `200`/`201` on success and non-2xx on validation/rate-limit failure.
- Apply IP-based rate limiting and Turnstile/reCAPTCHA verification if spam increases.
- Store SMTP/Resend/Twilio credentials exclusively in server environment variables.
- Send an email notification to the confirmed hotel front desk inbox; never auto-confirm room availability without staff approval.

## 3. Static Hosting Options
Run `pnpm build` to output static assets to `dist/`:

- **Vercel:** `vercel.json` is pre-configured with SPA rewrites, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), and immutable image caching.
- **Netlify / Cloudflare Pages:** `public/_redirects` handles clean multi-page SPA fallback routing (`/* /index.html 200`).

# Maharaja Hotel, Sri Ganganagar — Website

Premium, responsive, multi-page hospitality website for **Maharaja Hotel, Sri Ganganagar** (`Suratgarh Road, Hardeep Colony, Sri Ganganagar, Rajasthan 335001, India`), strictly separated from sister Maharaja Group properties in Suratgarh.

## Pages (8 Functional Routes)
- `/` — **Home**: Immersive hero with quick stay inquiry bar, verified property strip, editorial intro, rooms preview, dark Restaurant & Madira Bar showcase, verified amenities grid, gallery mosaic, map overview, and direct inquiry CTA.
- `/about` — **About Us**: Property identity, architectural diptych, strict Sri Ganganagar branch separation notice, public Google Maps rating snapshot (`4.1 / 5` from `1,476` reviews, Dec 2026), and editorial verification commitment.
- `/rooms` — **Rooms & Suites**: Alternating editorial spreads for **Maharaja Suite**, **Super Deluxe Room**, and **Deluxe Room** with real photos, verified amenities, and tariff/timing transparency notices.
- `/dining` — **Restaurant & Dining**: Showcase of the in-house restaurant, private family dining booth, and **Madira Bar** with zero fabricated menu dishes or food stock photos.
- `/gallery` — **Gallery**: Category-filterable responsive gallery (`All`, `Exterior`, `Rooms`, `Restaurant`, `Madira Bar`, `Interiors`) with fullscreen keyboard-accessible lightbox.
- `/facilities` — **Facilities & Services**: Verified amenity matrix categorized by room, dining/lounge, services, and parking/accessibility, plus honest unavailable and pending-verification lists.
- `/location` — **Location**: Full address, Plus Code `WV4G+X2`, embedded Google Map (`29.9074206, 73.8750729`), Get Directions link, and verified nearby landmarks.
- `/contact` — **Contact & Reservations**: Full reservation/dining inquiry form with honeypot + timing + rate-limit spam protection, WCAG 2.2 AA validation, loading state, honest preview/live confirmation, click-to-call `0154 401 5955`, email, env-gated WhatsApp integration, and map.

## Local Execution
```bash
pnpm install
pnpm dev          # local dev server
pnpm build        # TypeScript check + production build in dist/
pnpm preview      # serve production build locally
```

## Documentation
- [docs/VERIFIED_FACTS.md](docs/VERIFIED_FACTS.md) — Verified business details & owner verification queue for discrepancies.
- [docs/MEDIA_SOURCES.md](docs/MEDIA_SOURCES.md) — Source & rights-clearance log for all 10 WebP photos.
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) — Colors, contrast ratios, typography, grid, motion, and brand-mark disclaimer.
- [docs/SKILLS_USED.md](docs/SKILLS_USED.md) — Installed skills utilized and paths.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Environment variables, backend inquiry integration, and static deployment steps.

## Environment Variables
Copy `.env.example` to `.env`:
- `VITE_INQUIRY_ENDPOINT` — Optional live backend endpoint for POST JSON reservation inquiries.
- `VITE_WHATSAPP_NUMBER` — Optional verified WhatsApp Business number (hidden/pending until set).
- `VITE_SITE_URL` — Canonical production domain URL.

> **Do not publish live until** hotel management confirms the disputed items in `docs/VERIFIED_FACTS.md` and clears high-resolution original photography in `docs/MEDIA_SOURCES.md`.

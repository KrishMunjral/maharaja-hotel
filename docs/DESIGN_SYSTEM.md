# Maharaja Hotel — Design System & Creative Direction

**Creative Concept:** *Architectural Quiet Luxury — Modern Courtyard Hospitality*  
Derived directly from the Sri Ganganagar property's real architecture: deep burgundy velvet dining booths, white carved Rajasthani jali screens, walnut timber louver partitions, charcoal granite facade, and crisp crimson crown signage.

---

## 1. Color System (Three-Layer Tokens)

### Surface & Neutral Palette
| Token | Hex | Usage | Contrast Verified |
| --- | --- | --- | --- |
| `--color-ivory` | `#F8F4EE` | Primary page canvas (warm sandstone) | — |
| `--color-alabaster` | `#EFE9DF` | Alternating section surface, subtle inset panels | — |
| `--color-paper` | `#FFFDF9` | Card surfaces on ivory/alabaster | — |
| `--color-charcoal` | `#1A1614` | Hero backdrop, Madira Bar dark band, footer | — |
| `--color-charcoal-soft` | `#251F1C` | Elevated dark card surface | — |
| `--color-stone-border` | `#DDD4C7` | 1px architectural hairline dividers | — |
| `--color-stone-muted` | `#B8ACA0` | Subtle metadata borders | — |

### Text Hierarchy
| Token | Hex | Usage | Contrast |
| --- | --- | --- | --- |
| `--color-espresso` | `#211B17` | Primary headings & body copy on light | ~15.1:1 on `#F8F4EE` |
| `--color-umber` | `#564B43` | Secondary paragraphs & metadata on light | ~7.4:1 on `#F8F4EE`, ~6.6:1 on `#EFE9DF` |
| `--color-ink-on-dark` | `#F5F0E8` | Primary text on `#1A1614` | ~15.6:1 |
| `--color-muted-on-dark` | `#C7BCB0` | Secondary text on `#1A1614` | ~9.1:1 |

### Brand Accents
| Token | Hex | Usage | Contrast |
| --- | --- | --- | --- |
| `--color-burgundy` | `#6D1D2C` | Primary CTA, active states, heritage band | ~9.1:1 with `#FFFDF9` |
| `--color-burgundy-dark` | `#4F131E` | Hover/active CTA | — |
| `--color-burgundy-light` | `#8E293C` | Dark-band interactive highlight | — |
| `--color-brass` | `#9F783C` | Hairline rules, decorative marks | Decorative only |
| `--color-brass-text` | `#7A5A28` | Eyebrow / small label text on ivory/alabaster | ~5.4:1 on `#F8F4EE`, ~4.9:1 on `#EFE9DF` |
| `--color-brass-light` | `#D4B27A` | Eyebrows & icons on `#1A1614` / `#6D1D2C` | ~8.2:1 on `#1A1614`, ~5.2:1 on `#6D1D2C` |

---

## 2. Typography Scale

- **Display / Editorial Serif:** `Cormorant Garamond` (`400`, `500`, `600`, italic `400`) — tight tracking (`-0.015em` display, `-0.01em` section titles).
- **UI & Body Sans:** `Plus Jakarta Sans` (`400`, `500`, `600`) — base `16px`, line-height `1.65`, `tabular-nums` for phone numbers, distances, room specs.
- **Scale:**
  - Hero Display `h1`: `clamp(2.75rem, 6vw, 5.25rem)` / `leading-[1.03]`
  - Page `h1`: `clamp(2.4rem, 4.5vw, 4rem)` / `leading-[1.08]`
  - Section `h2`: `clamp(2rem, 3.6vw, 3.25rem)` / `leading-[1.12]`
  - Card `h3`: `1.625rem – 2rem` / `leading-[1.2]`
  - Eyebrow Label: `11px`, uppercase, `tracking-[0.18em]`, medium `500`
  - Body Copy: `15px–17px` (`max-w-[65ch]`)

---

## 3. Layout Grid & Spacing

- **Desktop (≥1024px):** 12-column grid, `max-w-[1320px]`, `px-12` (48px) outer margins, `gap-8` (32px).
- **Tablet (768px–1023px):** 8-column equivalent, `px-8` (32px), `gap-6` (24px).
- **Mobile (360px–767px):** 4-column flow, `px-5` (20px), `gap-5` (20px).
- **Responsive Targets:** `360px`, `390px`, `768px`, `1024px`, `1440px`, `1920px`.
- **Corners & Elevation:** Architectural sharp edges (`0px`–`2px` border radius), `1px solid` stone borders, restrained shadow only on floating sticky controls and lightbox.

---

## 4. Motion Choreography

- Zero third-party animation bloat — pure GPU-composited CSS + `IntersectionObserver` + `requestAnimationFrame` scroll progress hairline.
- **Hero Entrance:** Smooth staggered headline + rule + CTA reveal (`600ms cubic-bezier(0.22, 1, 0.36, 1)`) and subtle hero frame scale settle (`1.04 → 1`).
- **Scroll Hairline:** Fixed `2px` antique brass progress bar along the top edge.
- **Scroll Reveals:** Subtle `18px` translateY + opacity settle triggered once per section (`threshold: 0.12`).
- **Hover Micro-Interactions:** Image frame zoom `scale(1.035)` over `700ms`, underline rule draw on editorial links, crisp button color transitions (`200ms`).
- **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` disablement leaving all content immediately visible at `opacity: 1`.
- **Route Change:** Subtle fade + 8px vertical settle on `<main>` keyed by pathname.

---

## 5. Brand Wordmark Disclaimer

The geometric minimalist **jharokha crown & wordmark SVG** (`BrandMark`) is an **original unofficial design concept** inspired by the crown glyph visible on the Maharaja Hotel Sri Ganganagar building facade signage. Confirm with hotel management before registering or treating as official brand identity.

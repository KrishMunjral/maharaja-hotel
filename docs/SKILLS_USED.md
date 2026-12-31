# Skills Utilized — Maharaja Hotel Website

Master machine index: `/data/user/0/ai.antigem/files/home/GitHub/SKILLS_INDEX.md`

## Verified Installed Skills Read & Applied

| Skill | Path | How Applied in This Build |
| --- | --- | --- |
| `design-taste-frontend` (`tasteskill 2.5.1`) | `~/.agents/skills/design-taste-frontend` | Anti-slop editorial direction, authentic photography over stock/mood images, restrained palette (no violet/gradients), equal edges, hover micro-interactions, flat grounds for hospitality `place` |
| `ui-ux-pro-max` | `~/.gemini/config/skills/ui-ux-pro-max` | Ran `scripts/search.py` for hospitality palettes, serif+sans typography, editorial layout styles, and pre-delivery UX checklist (adapted away from Liquid Glass/navy to fit the property's actual burgundy/walnut/jali interiors) |
| `design-system` | `~/.gemini/config/skills/design-system` | Three-layer token architecture (primitive → semantic → component) in `src/index.css` & `tailwind.config.js`, documented in `docs/DESIGN_SYSTEM.md` |
| `gsap-creative-engineering` | `~/.agents/skills/gsap-creative-engineering` | Applied motion principles (purposeful section pacing, GPU transform/opacity only, scroll progress hairline, reduced-motion safety, responsive mobile scroll freedom) using zero-dependency native CSS + `IntersectionObserver` to avoid unnecessary bundle/package installs |
| `accessibility` | `~/.agents/skills/accessibility` | WCAG 2.2 AA: verified ≥4.5:1 text contrast (darkened `--color-brass-text`), skip link, semantic landmarks, `aria-current`, visible `:focus-visible`, `scroll-margin-top` for sticky header (2.4.11), ≥44px touch targets (2.5.8), accessible form error linkage & live announcements, keyboard lightbox |
| `seo` | `~/.agents/skills/seo` | Unique per-page `<title>`, meta descriptions, Open Graph/Twitter cards, self-referencing canonical URLs, JSON-LD `Hotel` + `BreadcrumbList` structured data (no fake ratings fabricated!), `robots.txt`, complete 8-page `sitemap.xml`, descriptive internal links & image alt text |
| `browser_mcp` (Live WebView Browser) | Built-in MCP tool | Inspected live Google Maps listing (`Overview`, `About`, `Photos`), extracted exact amenities/coordinates/discrepancies, and used for live multi-route rendering & interactive QA |

## Note on Additional Packages / Skills
Per Termux environment safety rules, no new system packages or extra npm packages (`gsap`, `framer-motion`, `playwright`) were auto-installed. All 8 pages, animations, SEO, accessibility, and browser QA operate cleanly on the existing `pnpm` + Vite + React 18 + Tailwind + TypeScript toolchain.

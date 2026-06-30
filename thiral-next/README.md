# THIRAL — Homepage (Next.js 14)

Production-ready conversion of the THIRAL premium aluminium-door landing page to
**Next.js 14 (App Router) + TypeScript + Tailwind CSS**.

## Tech stack

- Next.js 14 (App Router, `src/` structure)
- TypeScript (strict)
- Tailwind CSS + a ported global stylesheet for the brand's decorative effects
- `next/font/google` for Inter + Space Grotesk
- `next/image` for optimized imagery

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Environment variables

Copy `.env.example` to `.env.local` and set your production URL:

```bash
cp .env.example .env.local
```

| Variable               | Purpose                                            |
| ---------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical + Open Graph base URL (defaults to a placeholder). |

## Project structure

```
src/
  app/
    layout.tsx        # fonts, SEO metadata, JSON-LD, <html>/<body>
    page.tsx          # page composition
    globals.css       # ported brand styles + responsive rules
  components/          # one component per major section
  content/
    landing-copy.ts   # all page copy + data (single source of truth)
  lib/
    useReveal.ts       # scroll-reveal IntersectionObserver hook
public/
  images/             # hero + category photos
  logos/              # brand logos
  fonts/              # (reserved for self-hosted fonts, currently unused)
```

## Before going live (open TODOs)

These require information that isn't in the source material:

- **Series images** — placeholder WebP images ship under
  `public/images/series-0X-*.webp` so the layout renders end-to-end. Replace each
  with the real product photo (same filename, 4:5 ratio recommended).
- **Newsletter** — the form now validates input and clearly reports that online
  registration is unavailable. Production subscriptions still require an
  external provider/API endpoint and deployment credentials.
- **Stats verification** — the `33 χρόνια` / `25+ χώρες` figures (marked `*`) come
  from the brief; verify against official company data before publishing (see
  `TODO` in `src/content/landing-copy.ts`).
- **Domain** — set `NEXT_PUBLIC_SITE_URL` to the production domain (used for
  canonical + Open Graph).

## Notes

- All imagery is WebP. `public/logos/thiral-logo-dark.webp` is the dark-on-light
  logo variant, included for completeness. The current design is dark-themed and
  uses the white logo everywhere; swap to the dark variant if you add
  light-background sections.

## Deploy

Push to GitHub and import into Vercel. Set `NEXT_PUBLIC_SITE_URL` in the Vercel
project settings. No other configuration required.

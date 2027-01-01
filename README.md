# Sezan Ahmed — Portfolio

Personal portfolio for **Sezan Ahmed** (Redoy Khan) — Senior WordPress Developer & Web Team Lead at Razib Marketing, Dhaka.

Cinematic, dark editorial design inspired by [Anamorph](https://anamorph.framer.website/): near-black `#0d0d0d`, warm cream `#ede8dc`, burnt orange `#ff4500`, film grain, timecodes and a developer-native **"Inspect Element"** hero portrait.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack, Cache Components)
- React 19 + TypeScript
- Tailwind CSS v4 (via `@tailwindcss/turbopack`)
- Framer Motion (scroll reveals, hover preview, preloader, cursor)
- Lenis smooth scroll
- Lucide icons
- Fonts: Space Grotesk (display), Inter (body), Instrument Serif (accents), JetBrains Mono (labels) — self-hosted through `next/font`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # eslint
```

## Editing content

Everything lives in one file: [`src/lib/site.ts`](src/lib/site.ts).

- `site` — profile, socials, email, availability
- `site.stats`, `site.services`, `site.experience`, `site.education`, `site.engagements`, `site.recognition`, `site.toolkit`
- `site.projects` — the four featured case studies (`/work/[slug]`)
- `site.moreBuilds` — extra GitHub projects listed on `/work`

> The experience bullets in `site.ts` were drafted from public profile details and are easy to adjust — update them with your exact achievements when you review.

## Assets

- `public/images/sezan-hero.webp` — graded hero portrait (1080×1350)
- `public/images/sezan-about.webp` — about section portrait (960×1080)
- `public/images/og-image.jpg` — social share image (1200×630)
- `src/app/icon.svg`, `src/app/apple-icon.png` — favicons

Set `NEXT_PUBLIC_SITE_URL` when deploying to production so canonical URLs, Open Graph and the sitemap use your real domain (defaults to `https://sezanahmed.com`).

## Structure

```
src/
  app/
    page.tsx                 home
    work/page.tsx            all projects
    work/[slug]/page.tsx     case studies
    not-found.tsx            custom 404
    sitemap.ts, robots.ts    SEO
  components/
    hero.tsx, site-header.tsx, site-footer.tsx
    project-preview.tsx      CSS-drawn browser mockups for each project
    work-list.tsx            hover-preview project list
    preloader.tsx, cursor-follower.tsx, smooth-scroll.tsx
    sections/                home page sections
  lib/
    site.ts                  all content
```

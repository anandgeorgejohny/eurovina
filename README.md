# Eurovian Migration — Website

A modern **Next.js (App Router) + TypeScript + Tailwind CSS** website for **Eurovian Migration**, designed around the **Eurovian Signature Light** direction (Pure White `#FFFFFF`, Pearl White `#F8F9FC`, Warm Ivory `#FAF8F3`, Royal Navy `#061747`, Midnight Navy `#030D2C`, and Champagne Gold `#C9A45C`).

## Key Highlights

- **Brand Identity:** Standardised exclusively as **Eurovian Migration**, using your original logo files (`public/images/brand/logo-horizontal.png` / `logo-horizontal-2x.png`) unchanged.
- **3D & Scroll Craft:** Dynamic **Three.js / React Three Fiber** sculpted 3D golden eagle relief derived directly from the official brand monogram, paired with **GSAP + ScrollTrigger** architectural scroll motion and progressive journey line. Automatically simplified on mobile and respects `prefers-reduced-motion`.
- **Editorial Photography Placeholders:** Every visual container uses `VisualFrame` to hold its locked aspect ratio and specify the exact photography brief (slot title, subject direction, lighting, aspect ratio, and target filename) so final photography can be dropped in cleanly.
- **No Fabricated Claims:** Zero synthetic statistics, fake testimonials, flags, aeroplanes, or visa approval guarantees.
- **Secure Enquiry Backend:** `POST /api/consultation` with strict Zod validation, honeypot spam protection, per-IP rate limiting, HTML escaping, and pluggable Resend email / signed HTTPS webhook delivery.

## Project Structure

```
src/
├── app/
│   ├── api/consultation/route.ts    Secure enquiry backend endpoint
│   ├── destinations/
│   │   ├── page.tsx                 Supported 21 European destinations & comparison table
│   │   └── [slug]/page.tsx          Static route pages (21 European destinations)
│   ├── services/page.tsx            Core services overview & FAQs
│   ├── about/page.tsx               Consultancy ethos & operating standards
│   ├── contact/page.tsx             Consultation booking & verified contact info
│   ├── privacy-policy/page.tsx      Privacy policy
│   ├── terms-conditions/page.tsx    Terms & conditions
│   ├── layout.tsx                   Fonts (Plus Jakarta Sans, Cormorant Garamond, Inter) + shell
│   ├── page.tsx                     Cinematic visual-first homepage
│   ├── sitemap.ts & robots.ts       SEO metadata routes
│   └── globals.css                  Eurovian Signature Light design tokens & styles
├── components/
│   ├── home/                        Hero, Vacancy Tiles, Destinations, Services, Why, Journey, About, Consultation
│   ├── GoldenEagle3D.tsx            R3F 3D sculpted golden eagle relief + error boundary
│   ├── VisualFrame.tsx              Architectural photography placeholder container
│   ├── Navbar.tsx                   Floating translucent white navbar + mobile drawer
│   ├── Footer.tsx                   Midnight Navy footer with original white/gold logo
│   └── ConsultationForm.tsx         Accessible validated enquiry form
├── data/                            Destinations (21), vacancies (10 hubs), services (6), journey definitions
└── lib/                             Centralized config (`site.ts`), Zod schema (`validation.ts`)
```

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Before Deploying to Production

1. **Populate `.env.local`** (see `.env.example`) with verified company contact details (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_OFFICE_ADDRESS`, `NEXT_PUBLIC_OFFICE_HOURS`).
2. **Configure enquiry delivery** by supplying either `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` or `ENQUIRY_WEBHOOK_URL` (+ optional `ENQUIRY_WEBHOOK_SECRET`).
3. **Replace photography placeholder frames** with final high-resolution `.webp` photographs matching the filename, aspect ratio, and lighting brief inside each `VisualFrame`.
4. **Verify supported destinations** in `src/data/destinations.ts` against Eurovian Migration's active service list.

## Content Boundaries

Eurovian Migration is an independent private consultancy—not a government authority, embassy, consulate, or visa application centre. Visas and permits cannot be guaranteed.

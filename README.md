# EuroVina — Europe Migration Consultancy Website

A static, dependency-free marketing site for **EuroVina**, a Europe-only migration consultancy
for UAE residents. Positioning: one core product — legitimate European migration through genuine
work permits, verified employers, official visa appointments and honest visa support.

The site structure (landing page + service pages + route pages + blog + legal pages) mirrors the
genre of a modern visa-consultancy website. All copy, styling, testimonials and assets here are
original EuroVina content authored for this project.

## Structure

```
EUROVINA/
├── index.html                      Homepage (hero, application form, pillars, destinations,
│                                   differentiators, stats, premium flow, reviews, process,
│                                   articles, FAQ, contact, footer)
├── pages/
│   ├── work-permits.html           Core service overview — 8 country routes, sticky section nav,
│   │                               timeline, document list, comparison table, FAQ
│   ├── visa-appointments.html      Appointment desk service + refusal-recovery section
│   ├── germany-work-permit.html    Germany route page (apply form, pathways, documents, process)
│   ├── netherlands-work-permit.html Netherlands route page
│   ├── poland-work-permit.html     Poland route page
│   ├── schengen-visa-from-uae.html Schengen short-stay service page
│   ├── blog.html                   Guide listing + four full-length original guides
│   ├── privacy-policy.html         Privacy policy
│   └── terms-conditions.html       Terms & conditions
├── styles/style.css                Design system + premium effects layer
├── scripts/main.js                 Nav, reveals, marquees, counters, forms, back-to-top
└── images/logo.svg                 EuroVina logo mark (original SVG)
```

## Running it

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8080
# then visit http://localhost:8080
```

## Premium UI effects included

- Sticky glass header + animated stats ticker marquee
- Scroll-reveal animations with sibling stagger (auto-applied site-wide)
- Animated gradient mesh backgrounds on hero/page-hero sections
- Animated gradient text on key headlines (`.grad-text`)
- Card shimmer on hover, lift-and-glow hover states
- Animated stat counters via IntersectionObserver
- Auto-scrolling reviews rail (pauses on hover)
- Sticky in-page section navigation with active-section tracking on long pages
- Numbered timelines, comparison tables, accordion FAQs (`<details>`, no JS needed)
- Back-to-top button, floating WhatsApp consultation button
- Fully responsive with mobile drawer navigation

## Before going live — replace these placeholders

1. **WhatsApp number** — `97140001234` placeholder appears in:
   - `scripts/main.js` (`FORM_ENDPOINT`)
   - every `wa.me/...` link in each HTML page
2. **Phone numbers / emails / office address** — `+971 4 000 1234`, `hello@eurovina.ae`,
   `Office 000, Level 2, Business Bay, Dubai` are placeholders across all pages.
3. **Testimonials** — homepage review cards are labelled sample placeholders; replace with
   genuine, verifiable client statements before launch.
4. **Stats** — homepage counter figures (`data-count` values) are illustrative; set real numbers.
5. **Media/badge strip** — intentionally shows integrity commitments rather than fabricated press
   logos; swap in real credentials if and when they exist.

## Content boundaries baked in

The site states plainly that EuroVina is a private consultancy, not a government authority, that
visas and permits cannot be guaranteed, and that only genuine employer-backed routes are accepted.
Keep those statements — they are the brand's differentiator.

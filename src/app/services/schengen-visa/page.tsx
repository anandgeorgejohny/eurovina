import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Plus, CheckCircle2 } from "lucide-react";
import { VisualFrame } from "@/components/VisualFrame";
import { ConsultationForm } from "@/components/ConsultationForm";
import type { ImageBrief } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Schengen Visa Services",
  description:
    "Structured Schengen visa file preparation, itinerary alignment, and official appointment guidance for travel across 29 European Schengen member states.",
};

const SCHENGEN_HERO_BRIEF: ImageBrief = {
  slot: "Schengen Short-Stay Travel",
  description:
    "Professionals and visitors strolling along a sunlit classical European boulevard.",
  lighting: "Warm golden morning light across pale European limestone",
  aspect: "16:10 widescreen",
  filename: "/public/images/generated/schengen-europe.webp",
  imageSrc: "/images/generated/schengen-europe.webp",
  imageAlt: "Travellers walking along a sunlit classical European boulevard",
  tone: "ivory",
};

const SCHENGEN_COUNTRIES = [
  "Austria",
  "Belgium",
  "Bulgaria",
  "Croatia",
  "Czech Republic",
  "Denmark",
  "Estonia",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "Iceland",
  "Italy",
  "Latvia",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Malta",
  "Netherlands",
  "Norway",
  "Poland",
  "Portugal",
  "Romania",
  "Slovakia",
  "Slovenia",
  "Spain",
  "Sweden",
  "Switzerland",
];

const VISA_CATEGORIES = [
  {
    title: "Tourist Visa",
    subtitle: "Leisure travel, sightseeing & personal visits across Europe",
    documents: [
      "Confirmed hotel or accommodation reservations",
      "Return flight reservation aligned with itinerary",
      "Schengen travel medical insurance (EUR 30,000 min.)",
      "Personal bank statements & UAE residency evidence",
    ],
  },
  {
    title: "Business Visa",
    subtitle: "Conferences, trade visits & corporate meetings",
    documents: [
      "Official invitation letter from the European host company",
      "Employer NOC / UAE trade licence & business registration",
      "Corporate or personal bank statements",
      "Return itinerary and conference registration proof",
    ],
  },
  {
    title: "Family Visit Visa",
    subtitle: "Visiting relatives legally resident or citizens in Schengen states",
    documents: [
      "Formal sponsorship / municipal invitation from host relative",
      "Proof of family relationship (birth or marriage records)",
      "Host passport & valid European residence permit copy",
      "Travel insurance and financial support evidence",
    ],
  },
  {
    title: "Airport / Transit Visa",
    subtitle: "Layovers and onward transit through Schengen international hubs",
    documents: [
      "Confirmed onward flight ticket to final destination",
      "Valid entry visa or residence permit for destination country",
      "Complete transit itinerary",
      "Valid passport meeting minimum Schengen validity rules",
    ],
  },
];

const REQUIRED_DOCUMENTS = [
  "Valid passport (at least 3 months beyond intended exit, with 2 blank pages)",
  "Valid UAE residence visa and Emirates ID evidence",
  "Two recent biometric passport photographs meeting ICAO specifications",
  "Completed and signed Schengen visa application form",
  "Day-by-day travel itinerary and confirmed accommodation bookings",
  "Return flight reservation (non-finalised itinerary before issuance)",
  "Schengen travel medical insurance (minimum EUR 30,000 coverage)",
  "Last 3–6 months stamped personal or business bank statements",
  "Employment NOC, salary certificate, or company trade licence",
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Eligibility & Jurisdiction Check",
    body: "We review your travel history, passport validity, residency status, and primary destination rule to identify the correct consulate and avoid jurisdictional refusals.",
  },
  {
    step: "02",
    title: "Dossier & Itinerary Preparation",
    body: "Every form, cover letter, hotel reservation, flight itinerary, insurance policy, and financial document is checked for consistency before submission.",
  },
  {
    step: "03",
    title: "Official Appointment & Briefing",
    body: "We guide booking through authorised visa application centres (VFS / BLS / TLS / consulate portals) and brief you on biometric and submission expectations.",
  },
  {
    step: "04",
    title: "Tracking & Passport Return",
    body: "Once lodged, we monitor official collection notifications and advise on verifying visa sticker dates, entry counts, and travel readiness.",
  },
];

const PRIMARY_MISSIONS = [
  { country: "Germany", focus: "Business, Trade Fairs & Family Visits" },
  { country: "France", focus: "Tourism, Conferences & Multi-Entry" },
  { country: "Netherlands", focus: "Executive Travel & Corporate Visits" },
  { country: "Spain", focus: "Leisure Travel & Cultural Visits" },
  { country: "Italy", focus: "Tourism, Design & Trade Delegations" },
  { country: "Poland", focus: "Business Meetings & Short-Stay Visits" },
  { country: "Austria", focus: "Winter Travel, Music & Conferences" },
  { country: "Switzerland", focus: "Alpine Leisure & Executive Briefings" },
];

const FAQS = [
  {
    q: "Which Schengen country should I apply through?",
    a: "Under Schengen rules, you must apply at the embassy or visa centre of your main destination—the country where you will spend the longest number of nights. If stays are equal, apply to the country of first entry.",
  },
  {
    q: "How long can I stay on a standard short-stay Schengen visa?",
    a: "A short-stay Type C Schengen visa allows up to 90 days within any rolling 180-day period. It does not permit taking up local employment in Europe.",
  },
  {
    q: "Can a Schengen tourist visa be converted into a work permit inside Europe?",
    a: "In general, no. Long-stay employment requires a dedicated work permit and national D-visa filed under the respective country's rules. For employment routes, explore our Work Permits and Skilled Worker pages.",
  },
  {
    q: "What if I previously received a Schengen visa refusal?",
    a: "We review the exact refusal clauses cited by the consulate, diagnose gaps in travel ties, financials, or itinerary credibility, and rebuild a stronger, transparent submission.",
  },
];

export default function SchengenVisaPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="ev-container grid items-center gap-12 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Short-Stay Schengen Visa Guidance
            </span>
            <h1 className="mt-4 font-sans text-[clamp(2.15rem,4.2vw,3.5rem)] font-bold leading-[1.08] text-royal-navy">
              Prepare a Schengen application with a clear, consistent plan.
            </h1>
            <p className="mt-6 max-w-xl text-[16.5px] leading-[1.72] text-slate-grey">
              For UAE residents travelling for tourism, business, or a family
              visit. We help organise the itinerary and supporting documents
              around your purpose of travel and the consulate responsible for
              your application.
            </p>
            <p className="mt-4 border-l-2 border-champagne-gold pl-4 text-sm font-medium text-royal-navy">
              A short-stay Schengen visa is not permission to take local
              employment. For work or long-term study, use the relevant national
              route page.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 border-y border-soft-silver py-5 sm:grid-cols-3">
              <div>
                <p className="font-sans text-lg font-bold text-royal-navy">
                  29 States
                </p>
                <p className="text-sm text-slate-grey">Schengen Coverage</p>
              </div>
              <div>
                <p className="font-sans text-lg font-bold text-royal-navy">
                  90 / 180 Days
                </p>
                <p className="text-sm text-slate-grey">Short-Stay Rule</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-sans text-lg font-bold text-royal-navy">
                  Scope First
                </p>
                <p className="text-sm text-slate-grey">Dossier &amp; Appointment</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#schengen-enquiry" className="ev-btn-primary min-h-[48px]">
                <span>Review my travel plan</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/contact#consultation-form" className="ev-btn-secondary min-h-[48px]">
                <span>Open consultation form</span>
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-grey">
              Route information last reviewed: <strong>21 December 2026</strong> ·
              Confirm current consulate instructions and fees before applying.
            </p>
          </div>

          <VisualFrame
            brief={SCHENGEN_HERO_BRIEF}
            aspectClassName="aspect-[16/10]"
            sheen
          />
        </div>
      </section>

      {/* One Visa, All 29 Schengen Countries */}
      <section className="bg-pearl py-20 sm:py-24">
        <div className="ev-container">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              About the Schengen Area
            </span>
            <h2 className="mt-4 font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              One Visa, Structured Across Europe
            </h2>
            <p className="mt-4 text-[16px] leading-[1.72] text-slate-grey">
              The Schengen Area comprises 29 European countries without internal
              passport controls. Whether travelling for leisure in Paris, a trade
              fair in Frankfurt, or family visits in Amsterdam, Eurovian
              Migration prepares every supporting record to consular standards.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
            {SCHENGEN_COUNTRIES.map((country) => (
              <div
                key={country}
                className="border border-soft-silver bg-white px-3.5 py-2.5 text-center text-xs font-medium text-royal-navy"
              >
                {country}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Types of Schengen Visa */}
      <section className="border-t border-soft-silver bg-white py-20 sm:py-28">
        <div className="ev-container">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Visa Categories
            </span>
            <h2 className="mt-4 font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Types of Schengen Visa We Assist With
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {VISA_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="border border-soft-silver bg-pearl/70 p-7 sm:p-8"
              >
                <h3 className="font-sans text-xl font-bold text-royal-navy">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-grey">{cat.subtitle}</p>
                <ul className="mt-6 space-y-2.5 border-t border-soft-silver pt-5 text-sm text-charcoal-navy/85">
                  {cat.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5B20]" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Required Documents & 4-Step Process */}
      <section className="border-t border-soft-silver bg-ivory py-20 sm:py-28">
        <div className="ev-container grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Checklist
            </span>
            <h2 className="mt-4 font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Core Required Documents
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-grey">
              We review, structure, and format each document to match embassy
              submission checklists cleanly.
            </p>
            <ul className="mt-8 divide-y divide-soft-silver border-y border-soft-silver bg-white/75 px-6">
              {REQUIRED_DOCUMENTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-4 text-sm text-charcoal-navy/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              How It Works
            </span>
            <h2 className="mt-4 font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Our 4-Step Schengen Process
            </h2>
            <div className="mt-8 space-y-5">
              {PROCESS_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="border border-soft-silver bg-white p-6"
                >
                  <span className="font-serif text-lg font-medium italic text-[#7A5B20]">
                    {s.step}
                  </span>
                  <h3 className="mt-1 font-sans text-lg font-semibold text-royal-navy">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Primary Consular Missions */}
      <section className="border-t border-soft-silver bg-white py-20 sm:py-24">
        <div className="ev-container">
          <h2 className="font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
            Key Schengen Jurisdictions We Prepare For
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRIMARY_MISSIONS.map((m) => (
              <div
                key={m.country}
                className="border border-soft-silver bg-pearl p-6"
              >
                <h3 className="font-sans text-lg font-bold text-royal-navy">
                  {m.country}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-grey">
                  {m.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Application Form */}
      <section
        id="schengen-enquiry"
        className="scroll-mt-24 border-t border-soft-silver bg-pearl py-20 sm:py-28"
      >
        <div className="ev-container grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <h2 className="font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Common Schengen Visa Questions
            </h2>
            <div className="mt-8 divide-y divide-soft-silver border-y border-soft-silver">
              {FAQS.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-sans text-base font-medium text-royal-navy">
                    <span>{item.q}</span>
                    <Plus className="h-4 w-4 shrink-0 text-[#7A5B20] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="border border-soft-silver bg-white p-7 sm:p-10">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Get Started
            </span>
            <h2 className="mt-3 font-sans text-2xl font-bold text-royal-navy">
              Prepare Your Schengen Application
            </h2>
            <p className="mt-2 text-sm text-slate-grey">
              All visa decisions rest solely with the relevant consulate or
              embassy.
            </p>
            <div className="mt-7">
              <ConsultationForm
                defaultService="Schengen Visit & Tourist Visas"
                defaultDestination="Schengen Short-Stay"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

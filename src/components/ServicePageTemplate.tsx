import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Plus } from "lucide-react";
import { VisualFrame } from "@/components/VisualFrame";
import { assetPath } from "@/lib/site";
import { ConsultationForm } from "@/components/ConsultationForm";
import type { ServiceItem } from "@/data/services";
import type { ENQUIRY_SERVICES } from "@/lib/validation";

interface ServiceDetailProps {
  service: ServiceItem;
  eyebrowOverride?: string;
  headlineOverride?: string;
  introOverride?: string;
  primaryCtaLabel?: string;
  lastReviewed?: string;
  extraSections?: {
    heading: string;
    items: { title: string; subtitle?: string; points: string[] }[];
  }[];
  relatedCountries?: { name: string; slug: string; tag: string }[];
  faqs?: { q: string; a: string }[];
  servingNote?: string;
}

export function ServicePageTemplate({
  service,
  eyebrowOverride,
  headlineOverride,
  introOverride,
  primaryCtaLabel = "Check my eligibility",
  lastReviewed = "21 December 2026",
  extraSections = [],
  relatedCountries = [],
  faqs = [],
  servingNote = "Focused on UAE residents. Other nationalities and locations are reviewed case by case.",
}: ServiceDetailProps) {
  return (
    <>
      {/* Hero */}
      <section className="relative border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        {/* Subtle South Asian background wash */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.07]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/generated/hero-south-asian-bg.webp")}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="ev-container relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-royal-navy uppercase transition-colors hover:text-[#6E4F12]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All services</span>
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.12em] text-[#6E4F12] uppercase">
                <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                {eyebrowOverride || `Service ${service.number}`}
              </span>
              <h1 className="mt-4 font-sans text-[clamp(2.15rem,4.2vw,3.5rem)] font-bold leading-[1.08] text-royal-navy">
                {headlineOverride || service.title}
              </h1>
              <p className="mt-5 max-w-xl text-[16.5px] leading-[1.72] text-charcoal-navy">
                {introOverride || service.description}
              </p>
              <p className="mt-4 border-l-2 border-champagne-gold pl-4 text-sm font-medium text-royal-navy">
                {servingNote}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a href="#service-enquiry" className="ev-btn-primary min-h-[48px]">
                  <span>{primaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="#scope-section" className="ev-btn-secondary min-h-[48px]">
                  <span>See what is included</span>
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-grey">
                Route information last reviewed: <strong>{lastReviewed}</strong> ·
                Confirm current official requirements before applying.
              </p>
            </div>

            <VisualFrame
              brief={service.imageBrief}
              aspectClassName="aspect-[16/10]"
              sheen
            />
          </div>
        </div>
      </section>

      {/* Core Scope + Reusable Trust Boundaries */}
      <section id="scope-section" className="scroll-mt-24 bg-pearl py-20 sm:py-24">
        <div className="ev-container grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.12em] text-[#6E4F12] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              What Eurovian Does
            </span>
            <h2 className="mt-3 font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Clear Scope Before Engagement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-grey">
              {service.whoItServes}
            </p>
            <div className="mt-6 space-y-4 border-t border-soft-silver pt-5 text-sm leading-relaxed text-charcoal-navy/85">
              <p>
                <strong className="text-royal-navy">Decision boundary:</strong>{" "}
                Eurovian Migration is an independent private consultancy. Work
                permits, visas, residence permissions, and university admissions
                are decided solely by the relevant employer, institution, or
                public authority. We cannot guarantee an outcome.
              </p>
              <p>
                <strong className="text-royal-navy">Costs &amp; third parties:</strong>{" "}
                Before you engage, we set out the consultancy scope and fee in
                writing. Government charges, translations, attestations,
                insurance, and other third-party costs are listed separately
                where they apply.
              </p>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {service.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 border border-soft-silver bg-white p-5 text-sm font-medium text-royal-navy"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E4F12]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Optional Extended Programme/Category Grids */}
      {extraSections.map((sec, idx) => (
        <section
          key={sec.heading}
          className={`border-t border-soft-silver py-20 sm:py-24 ${
            idx % 2 === 0 ? "bg-white" : "bg-ivory"
          }`}
        >
          <div className="ev-container">
            <h2 className="font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              {sec.heading}
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sec.items.map((card) => (
                <div
                  key={card.title}
                  className="border border-soft-silver bg-white p-6"
                >
                  <h3 className="font-sans text-lg font-bold text-royal-navy">
                    {card.title}
                  </h3>
                  {card.subtitle && (
                    <p className="mt-1 text-xs font-semibold text-[#6E4F12] uppercase tracking-[0.06em]">
                      {card.subtitle}
                    </p>
                  )}
                  <ul className="mt-4 space-y-2 border-t border-soft-silver pt-4 text-sm text-charcoal-navy">
                    {card.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Related Countries */}
      {relatedCountries.length > 0 && (
        <section className="border-t border-soft-silver bg-pearl py-20 sm:py-24">
          <div className="ev-container">
            <h2 className="font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Active European Countries Under This Track
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {relatedCountries.map((c) => (
                <Link
                  key={c.slug}
                  href={`/destinations/${c.slug}`}
                  className="group flex flex-col justify-between border border-soft-silver bg-white p-5 transition-colors hover:border-champagne-gold"
                >
                  <div>
                    <span className="text-[10.5px] font-bold tracking-[0.08em] text-[#6E4F12] uppercase">
                      {c.tag}
                    </span>
                    <h3 className="mt-1 font-sans text-lg font-bold text-royal-navy">
                      {c.name}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-royal-navy group-hover:text-[#6E4F12]">
                    <span>View route</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs + Enquiry Form */}
      <section
        id="service-enquiry"
        className="scroll-mt-24 border-t border-soft-silver bg-white py-20 sm:py-28"
      >
        <div className="ev-container grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          <div>
            <h2 className="font-sans text-2xl font-bold text-royal-navy sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-soft-silver border-y border-soft-silver">
              {faqs.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-sans text-base font-semibold text-royal-navy">
                    <span>{item.q}</span>
                    <Plus className="h-4 w-4 shrink-0 text-[#6E4F12] transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-grey">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div className="border border-soft-silver bg-ivory p-7 sm:p-10">
            <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[#6E4F12] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Get Started
            </span>
            <h2 className="mt-3 font-sans text-2xl font-bold text-royal-navy">
              Enquire About {service.title}
            </h2>
            <p className="mt-2 text-base text-charcoal-navy">
              Share your current residence, preferred destination, and a brief
              non-sensitive summary. Do not attach passport scans or identity
              documents through this initial form.
            </p>
            <div className="mt-7">
              <ConsultationForm
                defaultService={
                  service.enquiryValue as (typeof ENQUIRY_SERVICES)[number]
                }
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

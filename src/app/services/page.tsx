import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Plus } from "lucide-react";
import { SERVICES } from "@/data/services";
import { VisualFrame } from "@/components/VisualFrame";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Employer-tied unskilled work permits, skilled worker & EU Blue Card programmes, Schengen visit visas, and European university admissions & student visas from Eurovian Migration.",
  alternates: { canonical: "/services" },
};

const FAQS = [
  {
    q: "How do Eurovian Migration's unskilled work permit pathways work?",
    a: "We maintain direct employer tie-ups across ten European focus countries—Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, and Lithuania. We coordinate work permit documentation alongside verified employer offers, prepare your national visa dossier, and guide post-arrival registration steps.",
  },
  {
    q: "Which skilled worker and EU Blue Card countries do you support?",
    a: "We support skilled migration programmes across Germany (EU Blue Card, Skilled Worker Visa, Opportunity Card), Netherlands (Highly Skilled Migrant), Denmark (Positive List, Pay Limit Scheme), Austria (Red-White-Red Card, Job-Seeker Visa), France (Talent Passport, EU Blue Card), Spain (HQP Visa, Job Search Visa), Portugal (D3 Tech Visa, EU Blue Card), Estonia (Employment TRP, Startup / Top Specialist Visa), Czech Republic (Employee Card, EU Blue Card), Belgium (Single Permit, EU Blue Card), Finland (Specialist Permit, EU Blue Card), and Sweden (Standard Work Permit, EU Blue Card, Job-Seeker Permit).",
  },
  {
    q: "Do you assist with Schengen visas and European university admissions?",
    a: "Yes. Alongside work migration, we prepare Schengen short-stay tourism, family-visit, and business travel dossiers, and provide end-to-end support for European university admissions, offer coordination, financial proof preparation, and student visa filing.",
  },
  {
    q: "Does Eurovian Migration guarantee visa or work permit approval?",
    a: "No. Visas, work permits, and residence authorisations are decided solely by governments, embassies, and immigration authorities. We focus strictly on genuine pathways, accurate documentation, and honest advice.",
  },
  {
    q: "Are embassy or visa-centre charges included in consultancy fees?",
    a: "No. Government, embassy, translation, attestation, and official visa application centre fees are separate from our professional consultancy fee and are outlined clearly in writing before any engagement begins.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="ev-container">
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
            <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
            Our Services
          </span>
          <h1 className="mt-4 max-w-4xl font-sans text-[clamp(2.4rem,4.6vw,4.1rem)] font-bold leading-[1.04] text-royal-navy">
            Structured European migration, Schengen &amp; study services.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-slate-grey">
            Focused, transparent consultancy covering direct employer work
            permits, skilled worker &amp; EU Blue Card programmes, Schengen
            visas, and European university admissions from the UAE.
          </p>
        </div>
      </section>

      <section className="bg-pearl py-20 sm:py-28">
        <div className="ev-container space-y-24">
          {SERVICES.map((service, index) => {
            const reverse = index % 2 === 1;
            const contactHref = `/contact?service=${encodeURIComponent(service.enquiryValue)}#consultation-form`;
            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 grid items-center gap-10 border-b border-soft-silver pb-20 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-16"
              >
                <div className={reverse ? "lg:order-2" : ""}>
                  <VisualFrame
                    brief={service.imageBrief}
                    aspectClassName={
                      service.layoutVariant === "panoramic"
                        ? "aspect-[16/9]"
                        : "aspect-[4/3]"
                    }
                  />
                </div>
                <div className={reverse ? "lg:order-1" : ""}>
                  <span className="font-serif text-xl font-medium italic text-[#7A5B20]">
                    {service.number}
                  </span>
                  <h2 className="mt-3 font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.12] text-royal-navy">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-[16px] leading-[1.75] text-slate-grey">
                    {service.description}
                  </p>
                  <p className="mt-4 border-l-2 border-champagne-gold/70 pl-4 text-sm text-charcoal-navy/80">
                    {service.whoItServes}
                  </p>
                  <ul className="mt-7 space-y-2.5 text-sm text-charcoal-navy/85">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-gold"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link href={contactHref} className="ev-btn-primary">
                      <span>Book a consultation</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    {service.id === "visit-tourist" && (
                      <Link
                        href="/services/schengen-visa"
                        className="ev-btn-secondary"
                      >
                        <span>Full Schengen Guide</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Common Questions */}
      <section className="border-t border-soft-silver bg-white py-20 sm:py-28">
        <div className="ev-container grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
          <div>
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Clarifications
            </span>
            <h2 className="mt-4 font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="divide-y divide-soft-silver border-y border-soft-silver">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-6">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-sans text-[17px] font-medium text-royal-navy">
                  <span>{item.q}</span>
                  <Plus
                    className="h-4 w-4 shrink-0 text-champagne-gold transition-transform duration-300 group-open:rotate-45"
                    strokeWidth={1.8}
                  />
                </summary>
                <p className="mt-4 max-w-2xl text-[15px] leading-[1.72] text-slate-grey">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

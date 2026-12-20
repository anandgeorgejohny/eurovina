import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { VisualFrame } from "@/components/VisualFrame";

export function ServicesShowcase() {
  const [
    unskilledPermits,
    skilledPrograms,
    visitVisas,
    studentAdmissions,
    employmentVisa,
    otherVisas,
  ] = SERVICES;

  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-soft-silver/70 bg-pearl py-24 sm:py-32"
    >
      <div className="ev-container">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Our Services
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-royal-navy">
              Permits, Schengen &amp; study routes.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-champagne-gold pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:text-[#7A5B20]"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Distinct Asymmetric Service Treatments — Strictly Sequential 01 to 06 */}
        <div className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
          {/* 01 — Unskilled & Operational Work Permits (Split Left Visual) */}
          <article className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <VisualFrame
              brief={unskilledPermits.imageBrief}
              aspectClassName="aspect-[4/5]"
            />
            <div className="max-w-lg">
              <span className="font-serif text-lg font-medium italic text-[#7A5B20]">
                {unskilledPermits.number}
              </span>
              <h3 className="mt-3 font-sans text-[clamp(1.75rem,2.8vw,2.45rem)] font-semibold leading-[1.12] text-royal-navy">
                {unskilledPermits.title}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.7] text-slate-grey">
                {unskilledPermits.shortDescription}
              </p>
              <ul className="mt-7 space-y-3 border-t border-soft-silver pt-6 text-sm text-charcoal-navy/85">
                {unskilledPermits.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href={`/services#${unskilledPermits.slug}`}
                  className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>View employer permit scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href="#vacancies"
                  className="text-sm font-medium text-slate-grey transition-colors hover:text-royal-navy"
                >
                  Browse current vacancy sectors
                </a>
              </div>
            </div>
          </article>

          {/* 02 — Skilled Worker & EU Blue Card Programs (Wide Panoramic Band) */}
          <article>
            <VisualFrame
              brief={skilledPrograms.imageBrief}
              aspectClassName="aspect-[16/9] sm:aspect-[21/9]"
              sheen
            />
            <div className="mt-8 grid gap-6 border-b border-soft-silver pb-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div>
                <span className="font-serif text-lg font-medium italic text-[#7A5B20]">
                  {skilledPrograms.number}
                </span>
                <h3 className="mt-2 font-sans text-[clamp(1.75rem,2.8vw,2.45rem)] font-semibold leading-[1.12] text-royal-navy">
                  {skilledPrograms.title}
                </h3>
              </div>
              <div className="max-w-2xl">
                <p className="text-[16px] leading-[1.7] text-slate-grey">
                  {skilledPrograms.shortDescription}
                </p>
                <div className="mt-5 grid gap-2 text-sm text-charcoal-navy/85 sm:grid-cols-2">
                  {skilledPrograms.highlights.map((item) => (
                    <span key={item} className="inline-flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
                <Link
                  href={`/services#${skilledPrograms.slug}`}
                  className="mt-6 inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>Explore 12 skilled destinations</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>

          {/* 03 & 04 — Schengen Visas & Student Visas / University Admissions */}
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
            <article className="flex flex-col justify-between border border-soft-silver bg-white p-7 sm:p-9">
              <div>
                <VisualFrame
                  brief={visitVisas.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  compact
                />
                <span className="mt-7 block font-serif text-lg font-medium italic text-[#7A5B20]">
                  {visitVisas.number}
                </span>
                <h3 className="mt-2 font-sans text-[1.65rem] font-semibold leading-[1.15] text-royal-navy">
                  {visitVisas.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-slate-grey">
                  {visitVisas.shortDescription}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-soft-silver pt-5 text-sm text-charcoal-navy/85">
                  {visitVisas.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/services/schengen-visa"
                  className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>Schengen visa guide &amp; checklist</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-soft-silver bg-white p-7 sm:p-9">
              <div>
                <VisualFrame
                  brief={studentAdmissions.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  compact
                />
                <span className="mt-7 block font-serif text-lg font-medium italic text-[#7A5B20]">
                  {studentAdmissions.number}
                </span>
                <h3 className="mt-2 font-sans text-[1.65rem] font-semibold leading-[1.15] text-royal-navy">
                  {studentAdmissions.title}
                </h3>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-slate-grey">
                  {studentAdmissions.shortDescription}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-soft-silver pt-5 text-sm text-charcoal-navy/85">
                  {studentAdmissions.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href={`/services#${studentAdmissions.slug}`}
                  className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>Admissions &amp; student visa scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>

          {/* 05 & 06 — Employment Visa Process + Advisory Index Band */}
          <div className="grid gap-10 border-t border-soft-silver pt-14 lg:grid-cols-2 lg:gap-14">
            <article className="flex flex-col justify-between border border-soft-silver bg-ivory p-7 sm:p-9">
              <div>
                <VisualFrame
                  brief={employmentVisa.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  compact
                />
                <span className="mt-7 block font-serif text-lg font-medium italic text-[#7A5B20]">
                  {employmentVisa.number}
                </span>
                <h3 className="mt-2 font-sans text-[1.55rem] font-semibold leading-[1.15] text-royal-navy">
                  {employmentVisa.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate-grey">
                  {employmentVisa.shortDescription}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href={`/services#${employmentVisa.slug}`}
                  className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>View visa filing details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between border border-soft-silver bg-white p-7 sm:p-9">
              <div>
                <VisualFrame
                  brief={otherVisas.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  compact
                />
                <span className="mt-7 block font-serif text-lg font-medium italic text-[#7A5B20]">
                  {otherVisas.number}
                </span>
                <h3 className="mt-2 font-sans text-[1.55rem] font-semibold leading-[1.15] text-royal-navy">
                  {otherVisas.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-slate-grey">
                  {otherVisas.shortDescription}
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact#consultation-form"
                  className="inline-flex items-center gap-2 border-b border-royal-navy pb-1 font-sans text-sm font-medium text-royal-navy transition-colors hover:border-champagne-gold hover:text-[#7A5B20]"
                >
                  <span>Request an advisory session</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

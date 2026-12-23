import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, Plane, ShieldCheck } from "lucide-react";

const CORE_SERVICES = [
  {
    number: "01",
    title: "Employment Opportunities",
    description:
      "Explore employer-backed job opportunities and employment-based immigration pathways across Europe.",
    href: "/services/unskilled-work-permits",
    icon: Briefcase,
  },
  {
    number: "02",
    title: "Skilled Worker Immigration",
    description:
      "Understand skilled migration routes and eligibility requirements based on your qualifications and professional experience.",
    href: "/services/skilled-worker-programs",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Visit & Travel Visas",
    description:
      "Get guidance on Schengen visitor visa applications and travel documentation across 29 European states.",
    href: "/services/schengen-visa",
    icon: Plane,
  },
  {
    number: "04",
    title: "Study in Europe",
    description:
      "Explore educational opportunities, university admissions and student visa pathways.",
    href: "/services/student-visas-and-admissions",
    icon: GraduationCap,
  },
];

export function ServicesShowcase() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-soft-silver/70 bg-pearl py-24 sm:py-28"
    >
      <div className="ev-container">
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Our Services
            </span>
            <h2 className="mt-4 font-sans text-[clamp(1.95rem,3.2vw,2.75rem)] font-bold leading-[1.1] text-royal-navy">
              Clear pathways tailored to your goal.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 border-b border-champagne-gold pb-1 font-sans text-sm font-semibold text-royal-navy transition-colors hover:text-[#5C3F0B]"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-2xl border border-soft-silver bg-white p-7 shadow-[0_12px_32px_-24px_rgba(6,23,71,0.12)] transition-all duration-300 hover:border-champagne-gold hover:shadow-[0_22px_46px_-26px_rgba(6,23,71,0.18)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-soft-silver bg-ivory text-[#5C3F0B]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="font-serif text-lg font-medium italic text-[#5C3F0B]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-sans text-[1.3rem] font-bold text-royal-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-[1.7] text-slate-grey">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-royal-navy transition-colors group-hover:text-[#5C3F0B]">
                  <span>Learn more</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

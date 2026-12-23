import Link from "next/link";
import { ArrowUpRight, Briefcase, GraduationCap, Plane, ShieldCheck } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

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
      className="ev-ambient-section-mist relative scroll-mt-24 overflow-hidden border-t border-soft-silver/70 py-24 sm:py-28"
    >
      <div aria-hidden="true" className="ev-grid-wash pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="ev-ambient-orb -top-20 -left-24 h-72 w-72 bg-[#BFDBFE]/45"
      />
      <div
        aria-hidden="true"
        className="ev-ambient-orb ev-ambient-orb-alt -right-24 bottom-0 h-80 w-80 bg-[#E8CA7A]/22"
      />
      <div className="ev-container relative z-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#6482A8]/20 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
                <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                Our Services
              </span>
              <h2 className="mt-4 font-sans text-[clamp(1.95rem,3.2vw,2.75rem)] font-bold leading-[1.1] text-royal-navy">
                Clear pathways{" "}
                <span className="ev-shimmer-accent">tailored to your goal.</span>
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
        </ScrollReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {CORE_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.href} delayMs={idx * 75}>
                <Link
                  href={item.href}
                  className="ev-glass-card group flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6482A8]/25 bg-gradient-to-br from-white to-[#EEF4FA] text-[#355C8A] shadow-sm transition-colors group-hover:border-champagne-gold/60 group-hover:text-[#5C3F0B]">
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

                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#355C8A] transition-colors group-hover:text-[#5C3F0B]">
                    <span>Learn more</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

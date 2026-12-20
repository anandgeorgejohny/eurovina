import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";
import { VisualFrame } from "@/components/VisualFrame";
import { ConsultationForm } from "@/components/ConsultationForm";
import type { ENQUIRY_DESTINATIONS, ENQUIRY_SERVICES } from "@/lib/validation";

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = getDestinationBySlug(slug);
  if (!dest) return {};
  return {
    title: `${dest.name} Work Permit & Visa Guidance`,
    description: dest.summary,
    alternates: { canonical: `/destinations/${dest.slug}` },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "czech-republic") {
    redirect("/destinations/czechia");
  }
  const dest = getDestinationBySlug(slug);
  if (!dest) notFound();

  const defaultDest = dest.name as (typeof ENQUIRY_DESTINATIONS)[number];
  const defaultService: (typeof ENQUIRY_SERVICES)[number] =
    dest.track === "skilled"
      ? "Skilled Worker & EU Blue Card Programs"
      : "Unskilled Work Permits (Employer Tie-Ups)";

  const trackTitle =
    dest.track === "both"
      ? "Dual Track · Direct Employer Work Permits & Skilled Programmes"
      : dest.track === "unskilled"
        ? "Direct Employer Tie-Up Work Permit Hub"
        : "Skilled Worker & EU Blue Card Programmes";

  return (
    <>
      {/* Hero */}
      <section className="border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="ev-container">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-slate-grey uppercase transition-colors hover:text-royal-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All 21 destinations</span>
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
                <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                {dest.region} · {trackTitle}
              </span>
              <h1 className="mt-4 font-sans text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.03] text-royal-navy">
                {dest.name}
              </h1>
              <p className="mt-2 font-serif text-2xl italic text-slate-grey">
                {dest.cityRef}
              </p>
              <p className="mt-6 max-w-lg text-[16.5px] leading-[1.72] text-slate-grey">
                {dest.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {dest.pathways.map((p) => (
                  <span
                    key={p}
                    className="border border-soft-silver bg-pearl px-3 py-1 text-xs font-medium text-royal-navy"
                  >
                    {p}
                  </span>
                ))}
              </div>
              <div className="mt-8">
                <a href="#enquire" className="ev-btn-primary">
                  <span>Enquire about {dest.name}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <VisualFrame
              brief={dest.imageBrief}
              aspectClassName="aspect-[16/10]"
              sheen
            />
          </div>
        </div>
      </section>

      {/* Pathway Overview & Process */}
      <section className="bg-pearl py-20 sm:py-28">
        <div className="ev-container grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <h2 className="font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
              Pathway overview
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-slate-grey">
              {dest.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {(dest.unskilledPathways || dest.skilledPrograms) && (
              <div className="mt-10 grid gap-6 border-t border-soft-silver pt-8 sm:grid-cols-2">
                {dest.unskilledPathways && (
                  <div className="border border-soft-silver bg-white p-5">
                    <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#7A5B20] uppercase">
                      Employer-Tied Work Permits
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-charcoal-navy/85">
                      {dest.unskilledPathways.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {dest.skilledPrograms && (
                  <div className="border border-soft-silver bg-white p-5">
                    <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#7A5B20] uppercase">
                      Skilled Worker Programmes
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-charcoal-navy/85">
                      {dest.skilledPrograms.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="mt-10 grid gap-6 border-t border-soft-silver pt-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#7A5B20] uppercase">
                  Best suited for
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-navy/85">
                  {dest.bestSuitedFor}
                </p>
              </div>
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.14em] text-[#7A5B20] uppercase">
                  Key dependency
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-navy/85">
                  {dest.keyDependency}
                </p>
              </div>
            </div>

            <div className="mt-14">
              <h2 className="font-sans text-2xl font-semibold text-royal-navy">
                Typical documents coordinated
              </h2>
              <ul className="mt-6 divide-y divide-soft-silver border-y border-soft-silver">
                {dest.typicalDocuments.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 py-4 text-[15px] text-charcoal-navy/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-gold"
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
              How the process unfolds
            </h2>
            <ol className="mt-8 space-y-6">
              {dest.processSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="border border-soft-silver bg-white p-6"
                >
                  <span className="font-serif text-lg font-medium italic text-[#7A5B20]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1 font-sans text-lg font-semibold text-royal-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-grey">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Enquiry Suite */}
      <section id="enquire" className="border-t border-soft-silver bg-white py-20 sm:py-28">
        <div className="ev-container">
          <div className="mx-auto max-w-3xl border border-soft-silver bg-ivory p-7 sm:p-12">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              {dest.name} Enquiry
            </span>
            <h2 className="mt-4 font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
              Discuss your eligibility for {dest.name}.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-grey">
              All immigration approvals are decided solely by official
              authorities. Start with a realistic review of your documents and
              timeline.
              {dest.track === "both" &&
                " Choose between Employer-Tied Work Permits and Skilled Worker / D3 Tech / EU Blue Card programmes in the service selector below."}
            </p>
            <div className="mt-8">
              <ConsultationForm
                defaultDestination={defaultDest}
                defaultService={defaultService}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  DESTINATIONS,
  SKILLED_DESTINATIONS,
  UNSKILLED_DESTINATIONS,
} from "@/data/destinations";
import { VisualFrame } from "@/components/VisualFrame";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore all 21 European destinations supported by Eurovian Migration across direct employer work permits, skilled worker & EU Blue Card programmes, Schengen visas, and student pathways.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <section className="border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
        <div className="ev-container">
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
            <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
            Destinations
          </span>
          <h1 className="mt-4 max-w-4xl font-sans text-[clamp(2.4rem,4.6vw,4.1rem)] font-bold leading-[1.04] text-royal-navy">
            Twenty-one supported European corridors.
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-slate-grey">
            Covering ten direct employer tie-up hubs for operational and
            unskilled work permits alongside twelve skilled migration &amp; EU
            Blue Card destinations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#unskilled-hubs" className="ev-btn-primary">
              <span>Unskilled Employer Hubs (10)</span>
            </a>
            <a href="#skilled-hubs" className="ev-btn-secondary">
              <span>Skilled Worker Programmes (12)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Track 1 — Unskilled Employer Tie-Ups (10 Countries) */}
      <section id="unskilled-hubs" className="scroll-mt-24 bg-pearl py-20 sm:py-28">
        <div className="ev-container">
          <div className="mb-12 max-w-2xl border-b border-soft-silver pb-8">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7A5B20] uppercase">
              Track 01 · Direct Employer Tie-Ups
            </span>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-royal-navy">
              Unskilled &amp; operational work permit hubs
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-grey">
              Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania,
              Bulgaria, Slovakia, and Lithuania—work permit facilitation,
              national visa filing, and post-arrival process support.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            {UNSKILLED_DESTINATIONS.map((dest) => (
              <Link
                key={`unskilled-${dest.slug}`}
                href={`/destinations/${dest.slug}`}
                className="group block"
              >
                <VisualFrame
                  brief={dest.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  className="transition-all duration-500 group-hover:border-champagne-gold/70 group-hover:shadow-[0_24px_56px_-30px_rgba(6,23,71,0.2)]"
                />
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-soft-silver pb-5 transition-colors group-hover:border-champagne-gold/50">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-sans text-2xl font-semibold text-royal-navy">
                        {dest.name}
                      </h3>
                      <span className="font-serif text-base italic text-slate-grey">
                        {dest.cityRef}
                      </span>
                    </div>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-grey">
                      {dest.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(dest.unskilledPathways ?? dest.pathways).map((p) => (
                        <span
                          key={p}
                          className="border border-soft-silver bg-white px-2.5 py-0.5 text-[11px] font-medium text-charcoal-navy/85"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy transition-colors group-hover:border-champagne-gold group-hover:bg-champagne-gold group-hover:text-midnight-navy">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Track 2 — Skilled Worker Programs (12 Countries) */}
      <section
        id="skilled-hubs"
        className="scroll-mt-24 border-t border-soft-silver bg-ivory py-20 sm:py-28"
      >
        <div className="ev-container">
          <div className="mb-12 max-w-2xl border-b border-soft-silver pb-8">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#7A5B20] uppercase">
              Track 02 · Skilled Migration &amp; EU Blue Card
            </span>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-royal-navy">
              Skilled worker programme destinations
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-grey">
              Dedicated national pathways across Germany, Netherlands, Denmark,
              Austria, France, Spain, Portugal, Estonia, Czech Republic,
              Belgium, Finland, and Sweden.
            </p>
          </div>

          <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
            {SKILLED_DESTINATIONS.map((dest) => (
              <Link
                key={`skilled-${dest.slug}`}
                href={`/destinations/${dest.slug}`}
                className="group block"
              >
                <VisualFrame
                  brief={dest.imageBrief}
                  aspectClassName="aspect-[16/10]"
                  className="transition-all duration-500 group-hover:border-champagne-gold/70 group-hover:shadow-[0_24px_56px_-30px_rgba(6,23,71,0.2)]"
                />
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-soft-silver pb-5 transition-colors group-hover:border-champagne-gold/50">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-sans text-2xl font-semibold text-royal-navy">
                        {dest.name}
                      </h3>
                      <span className="font-serif text-base italic text-slate-grey">
                        {dest.cityRef}
                      </span>
                    </div>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-grey">
                      {dest.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(dest.skilledPrograms ?? dest.pathways).map((p) => (
                        <span
                          key={p}
                          className="border border-soft-silver bg-white px-2.5 py-0.5 text-[11px] font-medium text-charcoal-navy/85"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy transition-colors group-hover:border-champagne-gold group-hover:bg-champagne-gold group-hover:text-midnight-navy">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Route Overview Table */}
      <section className="border-t border-soft-silver bg-white py-20 sm:py-24">
        <div className="ev-container">
          <div className="max-w-xl">
            <h2 className="font-sans text-2xl font-semibold text-royal-navy sm:text-3xl">
              Complete pathway orientation snapshot
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-grey">
              High-level comparison across all 21 supported European
              destinations. Exact eligibility and timelines depend on your
              documents, nationality, and employer compliance.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border border-soft-silver">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="border-b border-soft-silver bg-ivory">
                <tr>
                  <th className="px-6 py-4 font-sans text-xs font-semibold tracking-[0.1em] text-royal-navy uppercase">
                    Destination
                  </th>
                  <th className="px-6 py-4 font-sans text-xs font-semibold tracking-[0.1em] text-royal-navy uppercase">
                    Category
                  </th>
                  <th className="px-6 py-4 font-sans text-xs font-semibold tracking-[0.1em] text-royal-navy uppercase">
                    Supported Programmes
                  </th>
                  <th className="px-6 py-4 font-sans text-xs font-semibold tracking-[0.1em] text-royal-navy uppercase">
                    Region
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-soft-silver bg-white">
                {DESTINATIONS.map((dest) => (
                  <tr
                    key={dest.slug}
                    className="transition-colors hover:bg-pearl/70"
                  >
                    <td className="px-6 py-4 font-medium text-royal-navy">
                      <Link
                        href={`/destinations/${dest.slug}`}
                        className="underline decoration-champagne-gold/50 underline-offset-4 hover:text-champagne-gold"
                      >
                        {dest.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-charcoal-navy/85">
                      {dest.track === "both"
                        ? "Unskilled Employer + Skilled"
                        : dest.track === "unskilled"
                          ? "Unskilled Employer Tie-Up"
                          : "Skilled Worker"}
                    </td>
                    <td className="px-6 py-4 text-slate-grey">
                      {dest.pathways.join(" · ")}
                    </td>
                    <td className="px-6 py-4 text-charcoal-navy/80">
                      {dest.region}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  DESTINATIONS,
  SKILLED_DESTINATIONS,
  UNSKILLED_DESTINATIONS,
} from "@/data/destinations";
import { cn } from "@/lib/cn";

type FilterTab = "all" | "unskilled" | "skilled";

export function DestinationsGallery() {
  const [filterTab, setFilterTab] = useState<FilterTab>("all");

  const displayedDestinations = useMemo(() => {
    if (filterTab === "unskilled") return UNSKILLED_DESTINATIONS;
    if (filterTab === "skilled") return SKILLED_DESTINATIONS;
    // Curated representative set on the homepage; full 21-country index lives at /destinations
    const featured = DESTINATIONS.filter((d) => d.featured);
    return (featured.length >= 6 ? featured : DESTINATIONS).slice(0, 6);
  }, [filterTab]);

  return (
    <section
      id="destinations"
      className="ev-ambient-section-sky relative scroll-mt-24 overflow-hidden border-t border-soft-silver/70 py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="ev-ambient-orb top-16 -right-24 h-80 w-80 bg-[#BFDBFE]/42"
      />
      <div className="ev-container relative z-10">
        {/* Heading — Adapted from WHERE WE OPERATE using strictly Eurovian's 21 countries */}
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Where We Operate
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-royal-navy">
              Countries &amp; Pathways We Cover
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-slate-grey">
            Select a country card to inspect required documents, permit tracks,
            and step-by-step guidance across our 10 unskilled employer hubs and
            12 skilled programme destinations.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter European destinations by track"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={filterTab === "all"}
              onClick={() => setFilterTab("all")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                filterTab === "all"
                  ? "border-royal-navy bg-royal-navy text-white"
                  : "border-soft-silver bg-pearl text-charcoal-navy/85 hover:border-champagne-gold"
              )}
            >
              All Countries ({DESTINATIONS.length})
            </button>
            <button
              type="button"
              aria-pressed={filterTab === "unskilled"}
              onClick={() => setFilterTab("unskilled")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                filterTab === "unskilled"
                  ? "border-royal-navy bg-royal-navy text-white"
                  : "border-soft-silver bg-pearl text-charcoal-navy/85 hover:border-champagne-gold"
              )}
            >
              Unskilled Work Permits ({UNSKILLED_DESTINATIONS.length})
            </button>
            <button
              type="button"
              aria-pressed={filterTab === "skilled"}
              onClick={() => setFilterTab("skilled")}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                filterTab === "skilled"
                  ? "border-royal-navy bg-royal-navy text-white"
                  : "border-soft-silver bg-pearl text-charcoal-navy/85 hover:border-champagne-gold"
              )}
            >
              Skilled Worker Programs ({SKILLED_DESTINATIONS.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <Link
              href="/services/schengen-visa"
              className="border-b border-champagne-gold pb-0.5 text-royal-navy hover:text-[#7A5B20]"
            >
              Schengen Visas (29 States)
            </Link>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1 border-b border-soft-silver pb-0.5 text-slate-grey hover:border-champagne-gold hover:text-royal-navy"
            >
              <span>Full comparison table</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Curated Country Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {displayedDestinations.map((dest) => {
            const programs =
              filterTab === "unskilled"
                ? dest.unskilledPathways ?? dest.pathways
                : filterTab === "skilled"
                  ? dest.skilledPrograms ?? dest.pathways
                  : dest.pathways;

            const trackBadge =
              dest.track === "both"
                ? "Employer Tie-Up · Skilled"
                : dest.track === "unskilled"
                  ? "Unskilled Employer Tie-Up"
                  : "Skilled Worker Program";

            return (
              <Link
                key={dest.slug}
                href={`/destinations/${dest.slug}`}
                className="ev-glass-card group flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-block rounded-full border border-soft-silver bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#7A5B20] uppercase">
                      {trackBadge}
                    </span>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy transition-colors group-hover:border-champagne-gold group-hover:bg-champagne-gold group-hover:text-midnight-navy">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-xl font-bold text-royal-navy">
                    {dest.name}
                  </h3>
                  <p className="mt-0.5 font-serif text-sm italic text-slate-grey">
                    {dest.cityRef} · {dest.region}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {programs.slice(0, 3).map((prog) => (
                      <span
                        key={prog}
                        className="border border-soft-silver bg-white px-2.5 py-1 text-[11px] font-medium text-charcoal-navy/85"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-soft-silver pt-4 text-xs">
                  <span className="font-medium text-royal-navy group-hover:text-[#7A5B20]">
                    Explore pathway
                  </span>
                  <span className="text-slate-grey">Tap for details</span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View all destinations + Bottom Advisory Strip */}
        <ScrollReveal delayMs={80}>
          <div className="mt-10 flex justify-center">
            <Link
              href="/destinations"
              className="ev-btn-secondary min-h-[48px] px-7 py-3 text-sm"
            >
              <span>View all {DESTINATIONS.length} destinations</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <div className="ev-glass-card mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:px-8">
          <p className="text-sm text-charcoal-navy/85">
            Planning a short-stay European trip or university admission instead?
            We also assist across all <strong>Schengen Visit Visas</strong> and{" "}
            <strong>European Student Admissions</strong>.
          </p>
          <Link
            href="/contact#consultation-form"
            className="ev-btn-primary shrink-0 px-5 py-2.5 text-xs"
          >
            <span>Discuss Your Route</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { assetPath } from "@/lib/site";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Briefcase,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import {
  VACANCY_FOCUS_COUNTRIES,
  VACANCY_SECTORS,
  VACANCY_TILES,
  type VacancyTile,
} from "@/data/vacancies";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP);

const CARDS_PER_SLIDE = 3;

export function VacancyTransitionTiles() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  const [selectedSector, setSelectedSector] = useState<string>("All Jobs");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [slideOffset, setSlideOffset] = useState<number>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(false);
  const [isInspecting, setIsInspecting] = useState<boolean>(false);

  const filteredTiles = useMemo(() => {
    return VACANCY_TILES.filter((tile) => {
      const sectorOk =
        selectedSector === "All Jobs" || tile.category === selectedSector;
      const countryOk =
        selectedCountry === "All" || tile.countries.includes(selectedCountry);
      return sectorOk && countryOk;
    });
  }, [selectedSector, selectedCountry]);

  // Build visible window of up to 6 tiles that smoothly shifts in transition mode
  const visibleTiles = useMemo(() => {
    if (filteredTiles.length === 0) return [];
    const count = Math.min(CARDS_PER_SLIDE, filteredTiles.length);
    const items: VacancyTile[] = [];
    for (let i = 0; i < count; i++) {
      items.push(filteredTiles[(slideOffset + i) % filteredTiles.length]);
    }
    return items;
  }, [filteredTiles, slideOffset]);

  // Continuous smooth transition cycle across job cards
  useEffect(() => {
    if (!autoCycle || isInspecting || filteredTiles.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setSlideOffset((prev) => (prev + 1) % filteredTiles.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, [autoCycle, isInspecting, filteredTiles.length]);

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      if (!deckRef.current) return;
      const cards = deckRef.current.querySelectorAll("[data-job-card]");
      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { opacity: 0.35, x: 18 },
        {
          opacity: 1,
          x: 0,
          duration: 0.55,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    },
    { dependencies: [slideOffset, selectedSector, selectedCountry], scope: sectionRef }
  );

  function buildEnquiryHref(tile: VacancyTile) {
    const dest =
      selectedCountry !== "All" && tile.countries.includes(selectedCountry)
        ? selectedCountry
        : tile.country;
    const params = new URLSearchParams({
      service: "Unskilled Work Permits (Employer Tie-Ups)",
      destination: dest,
      role: tile.role,
    });
    return `/contact?${params.toString()}#consultation-form`;
  }

  function handleSectorChange(sector: string) {
    setSelectedSector(sector);
    setSlideOffset(0);
  }

  function handleCountryChange(country: string) {
    setSelectedCountry(country);
    setSlideOffset(0);
  }

  return (
    <section
      ref={sectionRef}
      id="vacancies"
      className="scroll-mt-24 border-t border-soft-silver/70 bg-pearl py-24 sm:py-32"
    >
      <div className="ev-container">
        {/* Heading inspired by VERIFIED EU EMPLOYERS */}
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Verified EU Employers
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-royal-navy">
              Current Unskilled Vacancies
              <br />
              and Employer Tie-Ups
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-[15px] leading-relaxed text-slate-grey">
              Direct tie-ups across{" "}
              <strong className="font-semibold text-royal-navy">
                Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania,
                Bulgaria, Slovakia &amp; Lithuania
              </strong>{" "}
              — work permit, visa filing, and post-arrival process support.
            </p>
          </div>
        </div>

        {/* Filter Bar (matching All Jobs + sector chips + live indicator + transition controls) */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filter vacancies by job sector"
            className="flex flex-wrap items-center gap-2"
          >
            {VACANCY_SECTORS.map((sector) => {
              const active = selectedSector === sector;
              return (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSectorChange(sector)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "border-royal-navy bg-royal-navy text-white"
                      : "border-soft-silver bg-white text-charcoal-navy/85 hover:border-champagne-gold hover:text-royal-navy"
                  )}
                >
                  {sector === "All Jobs" && <Briefcase className="h-3.5 w-3.5" />}
                  <span>{sector}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-grey">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full",
                  autoCycle && !isInspecting
                    ? "animate-pulse bg-emerald-500"
                    : "bg-champagne-gold"
                )}
              />
              <span>
                {autoCycle && !isInspecting
                  ? `Transitioning · ${filteredTiles.length} roles`
                  : isInspecting
                    ? `Paused on inspect · ${filteredTiles.length} roles`
                    : `Paused · ${filteredTiles.length} roles`}
              </span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={autoCycle ? "Pause transition" : "Resume transition"}
                onClick={() => setAutoCycle((p) => !p)}
                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-soft-silver bg-white px-3 text-xs font-medium text-royal-navy hover:border-champagne-gold"
              >
                {autoCycle ? (
                  <>
                    <Pause className="h-3 w-3 text-[#7A5B20]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#7A5B20]" />
                    <span>Play</span>
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Previous vacancy slide"
                disabled={filteredTiles.length <= 1}
                onClick={() =>
                  setSlideOffset(
                    (prev) =>
                      (prev - 1 + filteredTiles.length) %
                      Math.max(filteredTiles.length, 1)
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy hover:border-champagne-gold disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next vacancy slide"
                disabled={filteredTiles.length <= 1}
                onClick={() =>
                  setSlideOffset(
                    (prev) => (prev + 1) % Math.max(filteredTiles.length, 1)
                  )
                }
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy hover:border-champagne-gold disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 10 Focus Countries Quick Filter Strip */}
        <div
          role="group"
          aria-label="Filter vacancies by country"
          className="mt-4 flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            aria-pressed={selectedCountry === "All"}
            onClick={() => handleCountryChange("All")}
            className={cn(
              "border px-3 py-1 text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors",
              selectedCountry === "All"
                ? "border-champagne-gold bg-ivory text-royal-navy"
                : "border-soft-silver bg-white/80 text-slate-grey hover:text-royal-navy"
            )}
          >
            All 10 Countries
          </button>
          {VACANCY_FOCUS_COUNTRIES.map((country) => (
            <button
              key={country}
              type="button"
              aria-pressed={selectedCountry === country}
              onClick={() => handleCountryChange(country)}
              className={cn(
                "border px-3 py-1 text-[11px] font-medium transition-colors",
                selectedCountry === country
                  ? "border-champagne-gold bg-ivory text-royal-navy"
                  : "border-soft-silver bg-white/80 text-slate-grey hover:border-champagne-gold/70 hover:text-royal-navy"
              )}
            >
              {country}
            </button>
          ))}
        </div>

        {/* Transitioning 6-Card Grid Matching Reference Structure */}
        {visibleTiles.length > 0 ? (
          <div
            ref={deckRef}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setIsInspecting(true);
            }}
            onPointerLeave={() => setIsInspecting(false)}
            className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleTiles.map((tile, idx) => (
              <article
                key={`${tile.id}-${idx}`}
                data-job-card
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-soft-silver bg-white shadow-[0_12px_32px_-20px_rgba(6,23,71,0.14)] transition-[border-color,box-shadow] duration-300 hover:border-champagne-gold/75 hover:shadow-[0_24px_48px_-24px_rgba(6,23,71,0.2)]"
              >
                <div>
                  {/* Photo Header with Location Pin & Status Pill */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ivory">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath(tile.imageSrc)}
                      alt={tile.imageAlt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-midnight-navy/75 via-midnight-navy/10 to-transparent"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-ivory/95 px-2.5 py-1 text-[11px] font-semibold text-royal-navy shadow-sm">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-champagne-gold"
                      />
                      Sample profile · {tile.badge}
                    </span>

                    <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <MapPin className="h-3.5 w-3.5 text-soft-gold" />
                      <span>
                        {selectedCountry !== "All" &&
                        tile.countries.includes(selectedCountry)
                          ? selectedCountry
                          : `${tile.city}, ${tile.country}`}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-soft-silver bg-pearl px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-royal-navy uppercase">
                      {tile.sector}
                    </span>

                    <h3 className="mt-3 font-sans text-[1.25rem] font-bold leading-snug text-royal-navy">
                      {tile.role}
                    </h3>

                    <p className="mt-1.5 font-sans text-[15px] font-semibold text-[#6E4F12]">
                      {tile.salaryRange.replace(/^EUR\s*/i, "€").replace("/mo", " per month")}
                      <span className="ml-1.5 text-xs font-normal text-slate-grey">
                        (indicative gross · confirm per offer)
                      </span>
                    </p>

                    {/* Permit + Process Bar (replaces fake discount strikethrough with honest scope) */}
                    <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-soft-silver bg-pearl px-3.5 py-2.5 text-xs">
                      <span className="font-medium text-royal-navy">
                        {tile.permitProcess}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-grey">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 text-[#7A5B20]" />
                        {tile.schedule}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#7A5B20]" />
                        {tile.experience}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tile.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="rounded-md bg-ivory px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.04em] text-royal-navy/85 uppercase"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>

                    <p className="mt-3 text-[11.5px] leading-relaxed text-slate-grey">
                      Active corridors: {tile.countries.join(", ")}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between gap-3 border-t border-soft-silver px-6 py-4">
                  <Link
                    href={buildEnquiryHref(tile)}
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-royal-navy transition-colors hover:text-[#6E4F12]"
                  >
                    <span>Check eligibility for this role</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <span className="inline-flex items-center gap-1 rounded-full border border-soft-silver bg-pearl px-2.5 py-1 text-[11px] font-medium text-charcoal-navy/80">
                    <ShieldCheck className="h-3 w-3 text-[#6E4F12]" />
                    Permit guidance
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-soft-silver bg-white p-10 text-center">
            <p className="font-sans text-base font-medium text-royal-navy">
              No roles match that exact combination right now.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSector("All Jobs");
                setSelectedCountry("All");
              }}
              className="mt-4 border-b border-champagne-gold pb-1 text-sm font-medium text-royal-navy hover:text-[#7A5B20]"
            >
              Reset job filters
            </button>
          </div>
        )}

        {/* Note clarifying sample profiles & bottom CTA */}
        <p className="mt-8 text-center text-sm text-slate-grey">
          Note: Role profiles above are representative examples across our 10
          employer-backed corridors. Exact employer identity, pay basis (gross
          or net), hours, housing terms, and current availability are confirmed
          in writing for each active opening.
        </p>
        <div className="mt-6 text-center">
          <Link
            href="/contact?service=Unskilled+Work+Permits+(Employer+Tie-Ups)#consultation-form"
            className="ev-btn-gold min-h-[48px] px-7 py-3.5 text-sm shadow-[0_14px_30px_-14px_rgba(201,164,92,0.55)]"
          >
            <span>Enquire About Current Work-Permit Routes</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

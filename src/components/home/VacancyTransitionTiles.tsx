"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import { assetPath } from "@/lib/site";
import {
  VACANCY_FOCUS_COUNTRIES,
  VACANCY_SECTORS,
  VACANCY_TILES,
  type VacancyTile,
} from "@/data/vacancies";
import { cn } from "@/lib/cn";

const VISIBLE_DESKTOP = 4;

export function VacancyTransitionTiles() {
  const [selectedSector, setSelectedSector] = useState<string>("All Jobs");
  const [selectedCountry, setSelectedCountry] = useState<string>("All");
  const [offset, setOffset] = useState<number>(0);
  const [autoCycle, setAutoCycle] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const filteredTiles = useMemo(() => {
    return VACANCY_TILES.filter((tile) => {
      const sectorOk =
        selectedSector === "All Jobs" || tile.category === selectedSector;
      const countryOk =
        selectedCountry === "All" || tile.countries.includes(selectedCountry);
      return sectorOk && countryOk;
    });
  }, [selectedSector, selectedCountry]);

  // Conveyor-style window of 4 cards: every 3s leftmost leaves & new enters from right
  const visibleCards = useMemo(() => {
    if (filteredTiles.length === 0) return [];
    const count = Math.min(VISIBLE_DESKTOP, filteredTiles.length);
    const items: { tile: VacancyTile; key: string }[] = [];
    for (let i = 0; i < count; i++) {
      const idx = (offset + i) % filteredTiles.length;
      const tile = filteredTiles[idx];
      items.push({ tile, key: `${tile.id}-${idx}` });
    }
    return items;
  }, [filteredTiles, offset]);

  // Auto-advance one card every 3 seconds
  useEffect(() => {
    if (!autoCycle || isPaused || filteredTiles.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setOffset((prev) => (prev + 1) % filteredTiles.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [autoCycle, isPaused, filteredTiles.length]);

  function handleSectorChange(sector: string) {
    setSelectedSector(sector);
    setOffset(0);
  }

  function handleCountryChange(country: string) {
    setSelectedCountry(country);
    setOffset(0);
  }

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

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="vacancies"
        className="scroll-mt-24 border-t border-soft-silver/70 bg-[#F7F8FB] py-20 sm:py-24"
      >
        <div className="ev-container">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
                <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                Verified EU Employers
              </span>
              <h2 className="mt-3 font-sans text-[clamp(1.95rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-royal-navy">
                Current Unskilled Vacancies
                <br />
                and Employer Tie-Ups
              </h2>
            </div>

            <div className="max-w-md lg:text-right">
              <p className="text-[14.5px] leading-relaxed text-slate-grey">
                Direct tie-ups across{" "}
                <strong className="font-semibold text-royal-navy">
                  Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania,
                  Bulgaria, Slovakia &amp; Lithuania
                </strong>{" "}
                — work permit, visa filing, and post-arrival process support.
              </p>
            </div>
          </div>

          {/* Filter Bar + Play/Pause Control */}
          <div className="mt-7 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-royal-navy bg-royal-navy text-white"
                        : "border-soft-silver bg-white text-charcoal-navy hover:border-champagne-gold"
                    )}
                  >
                    {sector === "All Jobs" && <Briefcase className="h-3.5 w-3.5" />}
                    <span>{sector}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-grey">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 rounded-full",
                    autoCycle && !isPaused
                      ? "bg-emerald-500 motion-safe:animate-pulse"
                      : "bg-champagne-gold"
                  )}
                />
                <span>
                  {autoCycle && !isPaused
                    ? `Auto · ${filteredTiles.length} roles`
                    : `Paused · ${filteredTiles.length} roles`}
                </span>
              </span>

              <button
                type="button"
                aria-label={autoCycle ? "Pause auto slide" : "Play auto slide"}
                onClick={() => setAutoCycle((p) => !p)}
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-soft-silver bg-white px-3 text-xs font-semibold text-royal-navy hover:border-champagne-gold"
              >
                {autoCycle ? (
                  <>
                    <Pause className="h-3 w-3 text-[#5C3F0B]" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#5C3F0B]" />
                    <span>Play</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Country Quick Filter */}
          <div
            role="group"
            aria-label="Filter vacancies by country"
            className="mt-3 flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={selectedCountry === "All"}
              onClick={() => handleCountryChange("All")}
              className={cn(
                "cursor-pointer rounded border px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors",
                selectedCountry === "All"
                  ? "border-champagne-gold bg-ivory text-royal-navy"
                  : "border-soft-silver bg-white text-slate-grey hover:text-royal-navy"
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
                  "cursor-pointer rounded border px-2.5 py-1 text-[11px] font-medium transition-colors",
                  selectedCountry === country
                    ? "border-champagne-gold bg-ivory text-royal-navy"
                    : "border-soft-silver bg-white text-slate-grey hover:border-champagne-gold/70 hover:text-royal-navy"
                )}
              >
                {country}
              </button>
            ))}
          </div>

          {/* Reference-Style 4-Card Sliding Carousel Shell */}
          {visibleCards.length > 0 ? (
            <div
              className="relative mt-7 px-0 sm:px-6"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocusCapture={() => setIsPaused(true)}
              onBlurCapture={() => setIsPaused(false)}
            >
              {/* Left Circular Arrow */}
              <button
                type="button"
                aria-label="Previous vacancy"
                disabled={filteredTiles.length <= 1}
                onClick={() =>
                  setOffset(
                    (prev) =>
                      (prev - 1 + filteredTiles.length) %
                      Math.max(filteredTiles.length, 1)
                  )
                }
                className="absolute top-[42%] -left-1 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D6DEEA] bg-white text-[#10234D] shadow-[0_4px_14px_rgba(16,35,77,0.14)] transition-colors hover:border-[#10234D] hover:bg-[#10234D] hover:text-white disabled:opacity-35 sm:-left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Sliding 4-Card Conveyor Grid */}
              <div className="overflow-hidden rounded-2xl py-1">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleCards.map(({ tile, key }) => (
                      <motion.article
                        key={key}
                        layout
                        initial={{ opacity: 0, x: 56 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -56 }}
                        transition={{
                          layout: { duration: 0.55, ease: [0.22, 0.75, 0.25, 1] },
                          opacity: { duration: 0.4 },
                          x: { duration: 0.55, ease: [0.22, 0.75, 0.25, 1] },
                        }}
                        className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#DCE2EB] bg-white shadow-[0_6px_20px_rgba(16,35,77,0.055)]"
                      >
                        {/* Photo Header */}
                        <div className="relative h-[160px] w-full overflow-hidden bg-[#DFE6EF]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={assetPath(tile.imageSrc)}
                            alt={tile.imageAlt}
                            className="h-full w-full object-cover object-center"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 top-[42%] bottom-0 bg-gradient-to-t from-[#07132A]/72 to-transparent"
                          />
                          <span className="absolute top-2.5 left-2.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#10234D] shadow-sm">
                            Sample profile · {tile.badge}
                          </span>
                          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 text-[11px] font-bold text-white">
                            <MapPin className="h-3 w-3 text-[#E8CA7A]" />
                            {selectedCountry !== "All" &&
                            tile.countries.includes(selectedCountry)
                              ? selectedCountry
                              : `${tile.city}, ${tile.country}`}
                          </span>
                        </div>

                        {/* Compact Card Body */}
                        <div className="flex flex-1 flex-col gap-2 p-3.5">
                          <span className="self-start rounded border border-[#DCE2EB] px-2 py-0.5 text-[9.5px] font-extrabold tracking-[0.04em] text-[#42506A] uppercase">
                            {tile.sector}
                          </span>

                          <h3 className="font-sans text-[15px] font-bold leading-snug text-[#10234D]">
                            {tile.role}
                          </h3>

                          <p className="text-[13px] font-extrabold text-[#8B621E]">
                            {tile.salaryRange
                              .replace(/^EUR\s*/i, "€")
                              .replace("/mo", " / month")}{" "}
                            <span className="block text-[10.5px] font-medium text-[#475569]">
                              Indicative gross
                            </span>
                          </p>

                          <div className="rounded-lg border border-[#DCE2EB] bg-[#F8F9FC] px-2.5 py-2 text-[10.5px] font-medium leading-snug text-[#2E3D5A]">
                            {tile.permitProcess}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-medium text-[#334155]">
                            <span className="inline-flex items-center gap-1">
                              <Briefcase className="h-3 w-3 text-[#BD8B32]" />
                              {tile.schedule}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-[#BD8B32]" />
                              {tile.experience}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1">
                            {tile.benefits.slice(0, 3).map((benefit) => (
                              <span
                                key={benefit}
                                className="rounded bg-[#F5F3EE] px-2 py-0.5 text-[9.5px] font-bold text-[#334155] uppercase"
                              >
                                {benefit}
                              </span>
                            ))}
                          </div>

                          <p className="mt-auto pt-1 text-[10.5px] leading-snug text-[#475569]">
                            Corridors: {tile.countries.join(", ")}
                          </p>
                        </div>

                        {/* Compact Footer */}
                        <div className="flex items-center justify-between gap-2 border-t border-[#DCE2EB] px-3.5 py-2.5">
                          <Link
                            href={buildEnquiryHref(tile)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#10234D] hover:text-[#8B621E]"
                          >
                            <span>Check eligibility</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#D9E0EB] bg-[#FAFBFE] px-2 py-1 text-[10px] font-medium text-[#475569]">
                            <ShieldCheck className="h-3 w-3 text-[#8B621E]" />
                            Permit guidance
                          </span>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Circular Arrow */}
              <button
                type="button"
                aria-label="Next vacancy"
                disabled={filteredTiles.length <= 1}
                onClick={() =>
                  setOffset(
                    (prev) => (prev + 1) % Math.max(filteredTiles.length, 1)
                  )
                }
                className="absolute top-[42%] -right-1 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D6DEEA] bg-white text-[#10234D] shadow-[0_4px_14px_rgba(16,35,77,0.14)] transition-colors hover:border-[#10234D] hover:bg-[#10234D] hover:text-white disabled:opacity-35 sm:-right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Indicator Dots */}
              <div
                className="flex items-center justify-center gap-1.5 pt-4"
                role="tablist"
                aria-label="Vacancy slides"
              >
                {filteredTiles.map((tile, idx) => (
                  <button
                    key={tile.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === offset}
                    aria-label={`Show role ${idx + 1}: ${tile.role}`}
                    onClick={() => setOffset(idx)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full border-0 p-0 transition-all duration-300",
                      idx === offset
                        ? "w-5 bg-[#BD8B32]"
                        : "w-1.5 bg-[#CBD3DF] hover:bg-[#BD8B32]/60"
                    )}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-xl border border-soft-silver bg-white p-10 text-center">
              <p className="font-sans text-base font-medium text-royal-navy">
                No roles match that exact combination right now.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector("All Jobs");
                  setSelectedCountry("All");
                }}
                className="mt-4 cursor-pointer border-b border-champagne-gold pb-1 text-sm font-medium text-royal-navy hover:text-[#5C3F0B]"
              >
                Reset job filters
              </button>
            </div>
          )}

          {/* Note + CTA */}
          <p className="mt-7 text-center text-xs text-slate-grey">
            Role profiles above are representative examples across our 10
            employer-backed corridors. Exact employer details, pay basis, hours,
            housing, and availability are confirmed in writing for each active
            opening.
          </p>
          <div className="mt-5 text-center">
            <Link
              href="/contact?service=Unskilled+Work+Permits+(Employer+Tie-Ups)#consultation-form"
              className="ev-btn-gold min-h-[46px] px-7 py-3 text-sm shadow-[0_14px_30px_-14px_rgba(201,164,92,0.55)]"
            >
              <span>Enquire About Current Work-Permit Routes</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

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
  Coins,
  Factory,
  Globe2,
  HardHat,
  IdCard,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
  Truck,
  Utensils,
  Warehouse,
  Wrench,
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

function getCategoryIcon(category: VacancyTile["category"]) {
  switch (category) {
    case "Transport & Driving":
      return Truck;
    case "Construction":
      return HardHat;
    case "Hospitality":
      return Utensils;
    case "Logistics":
      return Warehouse;
    case "Facilities":
      return Wrench;
    case "Manufacturing":
      return Factory;
    default:
      return Briefcase;
  }
}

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
        className="ev-ambient-section-mist relative scroll-mt-24 overflow-hidden border-t border-soft-silver/70 py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="ev-ambient-orb -top-24 -right-24 h-72 w-72 bg-[#BFDBFE]/40"
        />

        <div className="ev-container relative z-10">
          {/* Heading */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#6482A8]/20 pb-8 lg:flex-row lg:items-end">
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
                        ? "border-[#061747] bg-[#061747] text-white shadow-sm"
                        : "border-[#6482A8]/25 bg-white text-[#0B1528] hover:border-[#B8903B]"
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
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[#6482A8]/25 bg-white px-3 text-xs font-semibold text-royal-navy hover:border-[#B8903B]"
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
                "cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold uppercase transition-colors",
                selectedCountry === "All"
                  ? "border-[#B8903B] bg-[#FAF4E6] text-[#061747]"
                  : "border-[#6482A8]/20 bg-white text-[#1E293B] hover:text-[#061747]"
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
                  "cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                  selectedCountry === country
                    ? "border-[#B8903B] bg-[#FAF4E6] text-[#061747]"
                    : "border-[#6482A8]/20 bg-white text-[#1E293B] hover:border-[#B8903B]"
                )}
              >
                {country}
              </button>
            ))}
          </div>

          {/* Curved Wave + Navy/Gold Swoosh Card Carousel */}
          {visibleCards.length > 0 ? (
            <div
              className="relative mt-8 px-0 sm:px-6"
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
                className="absolute top-[42%] -left-1 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D5DCE8] bg-white text-[#061747] shadow-[0_6px_18px_rgba(6,23,71,0.14)] transition-colors hover:border-[#061747] hover:bg-[#061747] hover:text-white disabled:opacity-35 sm:-left-2"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Conveyor 4-Card Grid */}
              <div className="overflow-hidden rounded-3xl py-2">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visibleCards.map(({ tile, key }) => {
                      const CategoryIcon = getCategoryIcon(tile.category);
                      const locationLabel =
                        selectedCountry !== "All" &&
                        tile.countries.includes(selectedCountry)
                          ? selectedCountry
                          : `${tile.city}, ${tile.country}`;
                      const shortPermit = tile.permitProcess
                        .replace("Direct Employer ", "")
                        .replace("National ", "")
                        .replace("Temporary Employment ", "");

                      return (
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
                          className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#DCE5F0] bg-white shadow-[0_14px_34px_-18px_rgba(6,23,71,0.16)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-[#B8903B]/55 hover:shadow-[0_24px_48px_-22px_rgba(6,23,71,0.24)]"
                        >
                          {/* Photo Header with Floating Location Pill & Curved Gold/Navy Swoosh Wave */}
                          <div className="relative h-[196px] w-full overflow-hidden bg-[#E5ECF4]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={assetPath(tile.imageSrc)}
                              alt={tile.imageAlt}
                              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                            />

                            {/* Top-left floating location pill with gold pin */}
                            <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11.5px] font-bold text-[#061747] shadow-[0_6px_18px_rgba(6,23,71,0.16)]">
                              <MapPin
                                className="h-3.5 w-3.5 fill-[#C99A3B] text-[#C99A3B]"
                                strokeWidth={1.8}
                              />
                              <span>{locationLabel}</span>
                            </span>

                            {/* Curved White Cutout + Gold & Navy Ribbon Swoosh */}
                            <svg
                              viewBox="0 0 400 72"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                              className="pointer-events-none absolute -bottom-px left-0 h-[52px] w-full"
                            >
                              {/* Soft Gold swoosh ribbon */}
                              <path
                                d="M0,58 Q185,48 400,2 L400,72 L0,72 Z"
                                fill="#E4C16B"
                              />
                              {/* Deep Royal Navy swoosh ribbon */}
                              <path
                                d="M0,62 Q205,54 400,14 L400,72 L0,72 Z"
                                fill="#061747"
                              />
                              {/* Clean White card body curve */}
                              <path
                                d="M0,48 Q160,18 400,58 L400,72 L0,72 Z"
                                fill="#FFFFFF"
                              />
                            </svg>
                          </div>

                          {/* Card Body */}
                          <div className="relative z-10 -mt-5 flex flex-1 flex-col px-4 pb-4">
                            {/* Solid Royal Navy Category Pill */}
                            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#061747] px-3.5 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_6px_16px_-6px_rgba(6,23,71,0.45)]">
                              <CategoryIcon className="h-3.5 w-3.5 text-[#E8CA7A]" />
                              <span>{tile.category}</span>
                            </span>

                            {/* Role Title */}
                            <h3 className="mt-3 font-sans text-[1.12rem] font-extrabold leading-snug tracking-[-0.015em] text-[#061747]">
                              {tile.role}
                            </h3>

                            {/* Stacked Gold Salary + Disclaimer */}
                            <div className="mt-2 flex items-start gap-2">
                              <Coins
                                className="mt-0.5 h-5 w-5 shrink-0 text-[#B88928]"
                                strokeWidth={2}
                              />
                              <div>
                                <p className="font-sans text-[15px] font-extrabold leading-tight text-[#9B6F19]">
                                  {tile.salaryRange
                                    .replace(/^EUR\s*/i, "€")
                                    .replace("–", " – ")
                                    .replace("/mo", " per month")}
                                </p>
                                <p className="mt-0.5 text-[11px] font-medium text-[#334155]">
                                  (Indicative gross · confirm per offer)
                                </p>
                              </div>
                            </div>

                            {/* Clean 3-Column Icon-Over-Label Facts Strip */}
                            <div className="mt-4 grid grid-cols-3 divide-x divide-[#DCE5F0] border-t border-[#DCE5F0] pt-3.5 text-center">
                              <div className="flex flex-col items-center gap-1 px-1">
                                <Briefcase className="h-4 w-4 text-[#061747]" strokeWidth={1.9} />
                                <span className="text-[11px] font-semibold leading-tight text-[#0B1528]">
                                  {tile.schedule}
                                </span>
                              </div>
                              <div className="flex flex-col items-center gap-1 px-1">
                                <IdCard className="h-4 w-4 text-[#061747]" strokeWidth={1.9} />
                                <span className="text-[11px] font-semibold leading-tight text-[#0B1528]">
                                  {tile.experience}
                                </span>
                              </div>
                              <div className="flex flex-col items-center gap-1 px-1">
                                <ShieldCheck className="h-4 w-4 text-[#061747]" strokeWidth={1.9} />
                                <span className="line-clamp-2 text-[10.5px] font-semibold leading-tight text-[#0B1528]">
                                  {shortPermit}
                                </span>
                              </div>
                            </div>

                            {/* Soft Sky-Blue Active Corridors Pill */}
                            <div className="mt-4 flex items-center gap-2.5 rounded-xl bg-[#EAF2FB] px-3 py-2.5">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#061747]/10 text-[#061747]">
                                <Globe2 className="h-4 w-4" strokeWidth={2} />
                              </span>
                              <div className="min-w-0 text-[11px] leading-snug">
                                <span className="block font-bold text-[#061747]">
                                  Active Corridors:
                                </span>
                                <span className="block truncate font-medium text-[#1E293B]">
                                  {tile.countries.join(", ")}
                                </span>
                              </div>
                            </div>

                            {/* Full-Width Royal Navy CTA with Gold Bottom Accent */}
                            <div className="mt-auto pt-4">
                              <Link
                                href={buildEnquiryHref(tile)}
                                className="group/btn flex h-11 w-full items-center justify-center gap-2 rounded-full border-b-[3px] border-[#D9B55C] bg-[#061747] px-5 font-sans text-[13.5px] font-bold text-white shadow-[0_10px_22px_-10px_rgba(6,23,71,0.55)] transition-all hover:bg-[#0D2563]"
                              >
                                <span>Check Eligibility</span>
                                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                              </Link>
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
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
                className="absolute top-[42%] -right-1 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D5DCE8] bg-white text-[#061747] shadow-[0_6px_18px_rgba(6,23,71,0.14)] transition-colors hover:border-[#061747] hover:bg-[#061747] hover:text-white disabled:opacity-35 sm:-right-2"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Indicator Dots */}
              <div
                className="flex items-center justify-center gap-1.5 pt-5"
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
                        ? "w-6 bg-[#B88928]"
                        : "w-1.5 bg-[#CBD3DF] hover:bg-[#B88928]/60"
                    )}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-soft-silver bg-white p-10 text-center">
              <p className="font-sans text-base font-medium text-royal-navy">
                No roles match that exact combination right now.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector("All Jobs");
                  setSelectedCountry("All");
                }}
                className="mt-4 cursor-pointer border-b border-champagne-gold pb-1 text-sm font-semibold text-royal-navy hover:text-[#5C3F0B]"
              >
                Reset job filters
              </button>
            </div>
          )}

          {/* Note + CTA */}
          <p className="mt-7 text-center text-xs text-slate-grey">
            Role profiles above are representative sample examples across our 10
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

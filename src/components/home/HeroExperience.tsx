"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Flag,
  Globe,
  Mail,
  User,
  Calendar,
} from "lucide-react";
import { assetPath } from "@/lib/site";

type PathwayKey = "work" | "study" | "visit" | "skilled";

const PATHWAYS: {
  key: PathwayKey;
  label: string;
  serviceParam: string;
}[] = [
  {
    key: "work",
    label: "Work",
    serviceParam: "Unskilled Work Permits (Employer Tie-Ups)",
  },
  {
    key: "study",
    label: "Study",
    serviceParam: "Student Visas & University Admissions",
  },
  {
    key: "visit",
    label: "Visit",
    serviceParam: "Schengen Visit & Tourist Visas",
  },
  {
    key: "skilled",
    label: "Skilled",
    serviceParam: "Skilled Worker & EU Blue Card Programs",
  },
];

const AGE_CATEGORIES = ["15-20", "20-30", "30-40", "40-50", "50+"] as const;

const NATIONALITIES = [
  "India",
  "Pakistan",
  "Bangladesh",
  "Nepal",
  "Sri Lanka",
  "Philippines",
  "Egypt",
  "Nigeria",
  "Kenya",
  "Ghana",
  "Other",
] as const;

const QUICK_DESTINATIONS = [
  "Not sure yet",
  "Germany",
  "Netherlands",
  "Austria",
  "Poland",
  "Malta",
  "Portugal",
  "Croatia",
  "Hungary",
  "Romania",
  "Schengen Short-Stay",
  "European University Admissions",
];

const ROUTE_CHOICES = [
  {
    label: "Operational Work",
    short: "Work",
    href: "/services/unskilled-work-permits",
  },
  {
    label: "Skilled Route",
    short: "Skilled",
    href: "/services/skilled-worker-programs",
  },
  {
    label: "Visit Europe",
    short: "Visit",
    href: "/services/schengen-visa",
  },
  {
    label: "Study in Europe",
    short: "Study",
    href: "/services/student-visas-and-admissions",
  },
  {
    label: "Track Application",
    short: "Track",
    href: "/track-status",
  },
];

const FIELD_CLASS =
  "h-9.5 w-full rounded-xl border border-[#061747]/15 bg-white/70 text-[13.5px] font-medium text-[#061747] placeholder:text-[#475569]/75 backdrop-blur-md outline-none transition-colors focus:border-[#B8903B] focus:bg-white/95";

const HERO_SLIDES = [
  {
    src: "/images/hero/hero-south-asian-bg.png",
    alt: "South Asian professionals walking along a sunlit European corporate boulevard",
    position: "object-[58%_25%]",
  },
  {
    src: "/images/hero/hero-bg-europe.png",
    alt: "Professionals walking across a sunlit classical European financial plaza",
    position: "object-[60%_30%]",
  },
] as const;

export function HeroExperience() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 28, active: false });
  const [activeSlide, setActiveSlide] = useState(0);

  // Smooth dissolving transition between the two hero background images
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  // Quick Assessment state
  const [pathway, setPathway] = useState<PathwayKey>("skilled");
  const [fullName, setFullName] = useState("");
  const [ageGroup, setAgeGroup] = useState<string>("20-30");
  const [nationality, setNationality] = useState<string>("India");
  const [destination, setDestination] = useState("Germany");
  const [contact, setContact] = useState("");
  const [uaeResident, setUaeResident] = useState(true);
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedPathway =
    PATHWAYS.find((p) => p.key === pathway) || PATHWAYS[0];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  }

  function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (fullName.trim().length < 2) {
      setFormError("Please enter your name.");
      return;
    }
    if (contact.trim().length < 5) {
      setFormError("Please enter a valid email address or WhatsApp number.");
      return;
    }
    setSubmitted(true);
  }

  const mappedDest =
    destination === "Not sure yet" ? "Advise me on options" : destination;

  const continueHref = `/contact?${new URLSearchParams({
    service: selectedPathway.serviceParam,
    destination: mappedDest,
    name: fullName.trim(),
    contact: contact.trim(),
    role: `${selectedPathway.label} pathway · Name: ${fullName.trim()} · Age: ${ageGroup} · Nationality: ${nationality}${uaeResident ? " · UAE resident" : ""}`,
  }).toString()}#consultation-form`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex flex-col justify-between overflow-hidden bg-[#F8F9FC] pt-22 pb-8 sm:pt-24 sm:pb-10">
        {/* Dissolving Dual-Image Hero Background with Light Transparent White Shade */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                key={slide.src}
                src={assetPath(slide.src)}
                alt={slide.alt}
                className={`absolute inset-0 h-full w-full object-cover ${slide.position} transition-all duration-[1800ms] ease-in-out ${
                  isActive ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
              />
            );
          })}
          {/* Lighter, more transparent white shade so both European scenes clearly show through */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white/76 via-white/44 to-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white/55 via-transparent to-white/24"
          />
        </div>

        {/* Main Hero Grid — tight top spacing directly below floating navbar */}
        <div className="ev-container relative z-10 w-full py-4 sm:py-6">
          <div className="grid w-full items-center gap-6 lg:grid-cols-[1.28fr_0.72fr] lg:gap-8">
            {/* Left Column — High-Contrast Navy Copy on Light White Shade */}
            <div className="max-w-[46rem]">
              <motion.p
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/60 px-3 py-1 text-[13px] font-semibold tracking-[0.12em] text-[#5C3F0B] uppercase backdrop-blur-sm"
              >
                <span aria-hidden="true" className="h-px w-6 bg-[#B8903B]" />
                <span>Eurovian Migration · Your Gateway to European Opportunities</span>
              </motion.p>

              <motion.h1
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 font-sans text-[clamp(2.2rem,4.3vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#061747] drop-shadow-[0_1px_12px_rgba(255,255,255,0.85)]"
              >
                A Clearer Pathway to Work, Study and Travel in Europe
              </motion.h1>

              <motion.p
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 max-w-[44rem] rounded-2xl bg-white/45 p-3 font-body text-[16px] leading-[1.68] font-medium text-[#0B1528] backdrop-blur-[2px] sm:bg-transparent sm:p-0 sm:text-[17.5px] sm:backdrop-blur-none sm:drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]"
              >
                Explore international opportunities through employer-sponsored
                employment, skilled-worker immigration pathways, Schengen
                visitor visas and European education programmes. At{" "}
                <strong className="font-semibold text-[#061747]">
                  Eurovian Migration
                </strong>
                , we help you identify suitable pathways, prepare documentation
                and navigate the application process with confidence.
              </motion.p>

              <motion.div
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <a
                  href="#route-selector"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#B8903B]/70 bg-gradient-to-b from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] px-6 py-3 font-sans text-[15px] font-bold text-[#08142E] shadow-[0_14px_30px_-12px_rgba(184,144,59,0.5)] transition-all hover:brightness-105"
                >
                  <span>Find My Pathway</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <Link
                  href="/services/unskilled-work-permits"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#061747]/25 bg-white/80 px-6 py-3 font-sans text-[15px] font-semibold text-[#061747] backdrop-blur-md transition-colors hover:border-[#B8903B] hover:bg-white"
                >
                  <span>Explore Work Permit Options</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </motion.div>
            </div>

            {/* Right Column — Compact Light Transparent Liquid-Glass Quick Assessment Box */}
            <motion.div
              initial={{ scale: 0.96, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.18 }}
              className="relative mx-auto w-full max-w-[440px] lg:mr-0 lg:ml-auto"
            >
              {/* Subtle triangular liquid-glass corner tabs behind chamfered cuts */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 z-0 h-11 w-11 border-t border-l border-[#B8903B]/65 bg-white/50 backdrop-blur-md"
                style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-0 h-11 w-11 border-r border-b border-[#B8903B]/65 bg-white/50 backdrop-blur-md"
                style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />

              {/* Ultra-transparent Light Liquid-Glass Chamfered Card */}
              <div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={() =>
                  setSpotlight((s) => ({ ...s, active: false }))
                }
                className="relative z-10 overflow-hidden border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.58)_0%,rgba(248,249,252,0.36)_52%,rgba(217,181,92,0.1)_100%)] p-5 shadow-[0_24px_60px_-22px_rgba(6,23,71,0.22),inset_0_1px_2px_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(184,144,59,0.25)] backdrop-blur-xl backdrop-saturate-150"
                style={{
                  clipPath:
                    "polygon(22px 0%, 100% 0%, 100% calc(100% - 22px), calc(100% - 22px) 100%, 0% 100%, 0% 22px)",
                }}
              >
                {/* Specular liquid glass top highlight streak */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                />
                {/* Pointer-tracking liquid refraction sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spotlight.active ? 1 : 0,
                    background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.55), rgba(217,181,92,0.16) 42%, transparent 72%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Compact Header */}
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-sans text-[1.35rem] font-bold leading-tight text-[#061747]">
                      <span>Quick </span>
                      <span className="text-[#8F691F]">Assessment</span>
                    </h2>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#B8903B]/45 bg-white/75 px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.1em] text-[#7A5B20] uppercase backdrop-blur-md">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#B8903B] motion-safe:animate-pulse"
                      />
                      60-Sec Check
                    </span>
                  </div>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 rounded-2xl border border-[#B8903B]/40 bg-white/80 p-4 text-[#061747] backdrop-blur-md"
                    >
                      <CheckCircle2
                        className="h-7 w-7 text-[#8F691F]"
                        strokeWidth={1.8}
                      />
                      <h3 className="mt-2 font-sans text-base font-bold text-[#061747]">
                        Ready, {fullName.trim()}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                        <strong className="text-[#7A5B20]">
                          {selectedPathway.label}
                        </strong>{" "}
                        · {mappedDest} · Age {ageGroup} · {nationality}. Continue
                        to send this to our advisory desk.
                      </p>
                      <div className="mt-3.5 flex flex-col gap-2">
                        <Link
                          href={continueHref}
                          className="group inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] font-sans text-[13.5px] font-bold text-[#08142E]"
                        >
                          <span>Continue to Enquiry Form</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="cursor-pointer text-xs font-medium text-[#334155] underline-offset-4 hover:text-[#061747] hover:underline"
                        >
                          Edit selections
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form
                      onSubmit={handleQuickSubmit}
                      noValidate
                      className="mt-3.5 space-y-2.5"
                    >
                      {/* Target Pathway Segmented Pills */}
                      <div
                        role="radiogroup"
                        aria-label="Target pathway"
                        className="grid grid-cols-4 gap-1 rounded-full border border-[#061747]/15 bg-white/55 p-0.5 backdrop-blur-md"
                      >
                        {PATHWAYS.map((item) => {
                          const active = pathway === item.key;
                          return (
                            <button
                              key={item.key}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setPathway(item.key)}
                              className={`relative cursor-pointer rounded-full py-1.5 text-[12.5px] font-semibold transition-colors ${
                                active
                                  ? "text-white"
                                  : "text-[#1E293B] hover:text-[#061747]"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="heroPathwayPill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-full bg-[#061747]"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="relative z-10">{item.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Row 1: Name + Age Category */}
                      <div className="grid grid-cols-[1.35fr_0.95fr] gap-2.5">
                        <div>
                          <label
                            htmlFor="quick-name"
                            className="mb-1 block text-[11.5px] font-semibold text-[#061747]"
                          >
                            Full name
                          </label>
                          <div className="relative">
                            <User
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8F691F]"
                            />
                            <input
                              id="quick-name"
                              type="text"
                              required
                              autoComplete="name"
                              value={fullName}
                              onChange={(e) => {
                                setFullName(e.target.value);
                                if (formError) setFormError("");
                              }}
                              placeholder="Your name"
                              className={`${FIELD_CLASS} pr-3 pl-8.5`}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quick-age"
                            className="mb-1 block text-[11.5px] font-semibold text-[#061747]"
                          >
                            Age group
                          </label>
                          <div className="relative">
                            <Calendar
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8F691F]"
                            />
                            <select
                              id="quick-age"
                              value={ageGroup}
                              onChange={(e) => setAgeGroup(e.target.value)}
                              className={`${FIELD_CLASS} appearance-none pr-7 pl-8`}
                            >
                              {AGE_CATEGORIES.map((age) => (
                                <option key={age} value={age}>
                                  {age}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#334155]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 2: Nationality + Preferred Destination (Same Line) */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="quick-nationality"
                            className="mb-1 block text-[11.5px] font-semibold text-[#061747]"
                          >
                            Nationality
                          </label>
                          <div className="relative">
                            <Flag
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8F691F]"
                            />
                            <select
                              id="quick-nationality"
                              value={nationality}
                              onChange={(e) => setNationality(e.target.value)}
                              className={`${FIELD_CLASS} appearance-none pr-7 pl-8`}
                            >
                              {NATIONALITIES.map((nat) => (
                                <option key={nat} value={nat}>
                                  {nat}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#334155]"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="quick-destination"
                            className="mb-1 block text-[11.5px] font-semibold text-[#061747]"
                          >
                            Destination
                          </label>
                          <div className="relative">
                            <Globe
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8F691F]"
                            />
                            <select
                              id="quick-destination"
                              value={destination}
                              onChange={(e) => setDestination(e.target.value)}
                              className={`${FIELD_CLASS} appearance-none pr-7 pl-8`}
                            >
                              {QUICK_DESTINATIONS.map((dest) => (
                                <option key={dest} value={dest}>
                                  {dest}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#334155]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Row 3: Email or WhatsApp */}
                      <div>
                        <label
                          htmlFor="quick-contact"
                          className="mb-1 block text-[11.5px] font-semibold text-[#061747]"
                        >
                          Email or WhatsApp
                        </label>
                        <div className="relative">
                          <Mail
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#8F691F]"
                          />
                          <input
                            id="quick-contact"
                            type="text"
                            required
                            value={contact}
                            onChange={(e) => {
                              setContact(e.target.value);
                              if (formError) setFormError("");
                            }}
                            placeholder="name@email.com or +971..."
                            className={`${FIELD_CLASS} pr-3 pl-8.5`}
                          />
                        </div>
                      </div>

                      {formError && (
                        <p role="alert" className="text-xs font-medium text-red-700">
                          {formError}
                        </p>
                      )}

                      {/* Compact Checkbox Row */}
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <label className="flex cursor-pointer items-center gap-2 text-[12px] font-medium text-[#1E293B]">
                          <input
                            type="checkbox"
                            checked={uaeResident}
                            onChange={(e) => setUaeResident(e.target.checked)}
                            className="sr-only"
                          />
                          <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              uaeResident
                                ? "border-[#061747] bg-[#061747] text-[#E8CA7A]"
                                : "border-[#061747]/35 bg-white/70"
                            }`}
                          >
                            {uaeResident && (
                              <Check className="h-3 w-3" strokeWidth={3} />
                            )}
                          </span>
                          <span>UAE resident</span>
                        </label>
                        <span className="text-[11px] font-medium text-[#334155]">
                          No visa guarantees · No ID scans
                        </span>
                      </div>

                      {/* Primary Gold Gradient CTA */}
                      <button
                        type="submit"
                        className="group inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] font-sans text-[14px] font-bold text-[#08142E] shadow-[0_10px_24px_-8px_rgba(184,144,59,0.55)] transition-all hover:brightness-105"
                      >
                        <span>Start Free Assessment</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width straight trust line spanning under both copy and Quick Assessment box */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-full border border-white/60 bg-white/55 px-6 py-2.5 text-center text-[13.5px] font-semibold text-[#061747] backdrop-blur-md lg:flex-nowrap lg:justify-between lg:px-10"
          >
            <span className="whitespace-nowrap">Independent Immigration Consultancy</span>
            <span aria-hidden="true" className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8903B] sm:inline-block" />
            <span className="whitespace-nowrap">Clear consultation scope</span>
            <span aria-hidden="true" className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8903B] sm:inline-block" />
            <span className="whitespace-nowrap">No guaranteed visa approvals</span>
          </motion.div>
        </div>

        {/* Bottom Route Selector Strip — Single Line Across Resolutions */}
        <div
          id="route-selector"
          className="ev-container relative z-10 w-full scroll-mt-24 pt-2"
        >
          <div className="rounded-2xl border border-white/80 bg-white/75 px-4 py-3 shadow-[0_14px_34px_-18px_rgba(6,23,71,0.18)] backdrop-blur-xl sm:px-5">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
              <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-sm font-semibold text-[#5C3F0B]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>What are you planning?</span>
              </span>

              <nav
                aria-label="Choose your migration pathway"
                className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 lg:justify-end lg:overflow-visible lg:pb-0"
              >
                {ROUTE_CHOICES.map((choice) => (
                  <Link
                    key={choice.href}
                    href={choice.href}
                    className="inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#061747]/15 bg-white/90 px-3.5 py-1.5 font-sans text-[13px] font-semibold text-[#061747] transition-colors hover:border-[#061747] hover:bg-[#061747] hover:text-white xl:px-4 xl:text-[13.5px]"
                  >
                    <span className="hidden sm:inline">{choice.label}</span>
                    <span className="sm:hidden">{choice.short}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-80" />
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

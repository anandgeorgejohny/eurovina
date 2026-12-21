"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  Globe,
  Mail,
  MapPin,
} from "lucide-react";
import { assetPath } from "@/lib/site";

type PathwayKey = "work" | "study" | "visit" | "skilled";

const PATHWAYS: {
  key: PathwayKey;
  label: string;
  serviceParam: string;
  href: string;
}[] = [
  {
    key: "work",
    label: "Work",
    serviceParam: "Unskilled Work Permits (Employer Tie-Ups)",
    href: "/services/unskilled-work-permits",
  },
  {
    key: "study",
    label: "Study",
    serviceParam: "Student Visas & University Admissions",
    href: "/services/student-visas-and-admissions",
  },
  {
    key: "visit",
    label: "Visit",
    serviceParam: "Schengen Visit & Tourist Visas",
    href: "/services/schengen-visa",
  },
  {
    key: "skilled",
    label: "Skilled",
    serviceParam: "Skilled Worker & EU Blue Card Programs",
    href: "/services/skilled-worker-programs",
  },
];

const QUICK_DESTINATIONS = [
  "Not sure yet",
  "Germany",
  "Netherlands",
  "Austria",
  "Poland",
  "Malta",
  "Portugal",
  "Croatia",
  "Schengen Short-Stay",
  "European University Admissions",
];

const ROUTE_CHOICES = [
  {
    label: "Work in an operational role",
    short: "Operational work",
    href: "/services/unskilled-work-permits",
  },
  {
    label: "Use my professional qualifications",
    short: "Skilled route",
    href: "/services/skilled-worker-programs",
  },
  {
    label: "Visit Europe",
    short: "Visit Europe",
    href: "/services/schengen-visa",
  },
  {
    label: "Study in Europe",
    short: "Study in Europe",
    href: "/services/student-visas-and-admissions",
  },
  {
    label: "Help me choose",
    short: "Help me choose",
    href: "/services/other-visa-consultation",
  },
];

export function HeroExperience() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });

  // Quick Assessment state
  const [pathway, setPathway] = useState<PathwayKey>("skilled");
  const [destination, setDestination] = useState("Germany");
  const [residency, setResidency] = useState("");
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
    if (contact.trim().length < 5) {
      setFormError("Please enter a valid email address or WhatsApp number.");
      return;
    }
    setSubmitted(true);
  }

  const mappedDest =
    destination === "Not sure yet"
      ? "Advise me on options"
      : destination;

  const continueHref = `/contact?${new URLSearchParams({
    service: selectedPathway.serviceParam,
    destination: mappedDest,
    role: `${selectedPathway.label} pathway${residency.trim() ? ` (${residency.trim()})` : ""}${uaeResident ? " — UAE resident" : ""}`,
  }).toString()}#consultation-form`;

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden bg-[#08142E] pt-28 pb-10 sm:pt-32 sm:pb-14">
        {/* Full-bleed background photograph with consistent high-contrast navy scrim */}
        <div className="pointer-events-none absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetPath("/images/generated/hero-south-asian-bg.webp")}
            alt="South Asian professionals walking along a sunlit European boulevard"
            className="h-full w-full object-cover object-[72%_25%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#040A18]/94 via-[#08142E]/84 to-[#08142E]/52"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#040A18]/92 via-transparent to-[#040A18]/45"
          />
        </div>

        {/* Main Hero Grid */}
        <div className="ev-container relative z-10 flex w-full flex-1 items-center py-6 sm:py-10">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            {/* Left Column — Copy & Primary Actions */}
            <div className="max-w-2xl">
              <motion.p
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.12em] text-[#D9B55C] uppercase"
              >
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-[#D9B55C]"
                />
                <span>European Migration Guidance · For UAE Residents</span>
              </motion.p>

              <motion.h1
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-sans text-[clamp(2.25rem,4.4vw,3.85rem)] font-bold leading-[1.07] tracking-[-0.025em] text-white"
              >
                A clearer route to work, study or travel in Europe.
              </motion.h1>

              <motion.p
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-[38rem] font-body text-[16px] leading-[1.7] text-[#F1F5F9] sm:text-[18px]"
                style={{ color: "#F1F5F9" }}
              >
                Explore employer-backed roles, skilled-worker pathways, Schengen
                visits and European study options. Eurovian helps you understand
                the route, prepare your documents and plan the next steps—without
                promising decisions made by official authorities.
              </motion.p>

              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              >
                <a
                  href="#route-selector"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E8CA7A]/60 bg-gradient-to-b from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] px-7 py-3.5 font-sans text-[15px] font-bold text-[#08142E] shadow-[0_14px_34px_-12px_rgba(217,181,92,0.55)] transition-all hover:brightness-105"
                >
                  <span>Find my pathway</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </a>
                <Link
                  href="/services/unskilled-work-permits"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/45 bg-[#08142E]/55 px-7 py-3.5 font-sans text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:border-[#D9B55C] hover:bg-[#08142E]/80"
                >
                  <span>Explore work-permit routes</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.4 }}
                className="mt-6 text-[13.5px] font-medium leading-relaxed text-[#E2E8F0]"
              >
                Independent private consultancy · Clear scope before engagement ·
                No visa guarantees
              </motion.p>
            </div>

            {/* Right Column — Chamfered Glassy Quick Assessment Box */}
            <motion.div
              initial={{ scale: 0.96, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: 0.22 }}
              className="relative mx-auto w-full max-w-[420px] lg:mr-0 lg:ml-auto"
            >
              {/* Subtle triangular glass accent tabs tucked behind chamfered corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-1.5 -left-1.5 z-0 h-14 w-14 border-t border-l border-[#D9B55C]/45 bg-[#061024]/70"
                style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-1.5 -bottom-1.5 z-0 h-14 w-14 border-r border-b border-[#D9B55C]/45 bg-[#061024]/70"
                style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
              />

              {/* Main chamfered frosted-glass card */}
              <div
                ref={cardRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
                className="relative z-10 overflow-hidden rounded-tr-[28px] rounded-bl-[28px] border border-[#D9B55C]/30 bg-[#061024]/68 p-6 shadow-[0_24px_64px_-20px_rgba(0,0,0,0.65),0_0_48px_rgba(217,181,92,0.12),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl sm:p-7"
                style={{
                  clipPath:
                    "polygon(26px 0%, 100% 0%, 100% calc(100% - 26px), calc(100% - 26px) 100%, 0% 100%, 0% 26px)",
                }}
              >
                {/* Pointer-tracking radial gold/ice sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spotlight.active ? 1 : 0,
                    background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(217,181,92,0.16), rgba(255,255,255,0.04) 45%, transparent 72%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Header */}
                  <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold tracking-[0.14em] text-[#D9B55C] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#D9B55C] motion-safe:animate-pulse"
                    />
                    <span>60-Second Check</span>
                  </div>

                  <h2 className="mt-2 font-sans text-[1.65rem] font-bold leading-tight text-white">
                    <span>Quick </span>
                    <span className="text-[#D9B55C]">Assessment</span>
                  </h2>
                  <p className="mt-1 text-[13.5px] text-slate-300/90">
                    Check your European pathway eligibility from the UAE
                  </p>

                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6 rounded-2xl border border-[#D9B55C]/35 bg-[#0B1B3D]/70 p-5 text-white"
                    >
                      <CheckCircle2 className="h-8 w-8 text-[#D9B55C]" strokeWidth={1.7} />
                      <h3 className="mt-3 font-sans text-lg font-bold text-white">
                        Ready for your review
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                        We&apos;ve prepared your{" "}
                        <strong className="text-[#D9B55C]">
                          {selectedPathway.label}
                        </strong>{" "}
                        enquiry for <strong>{mappedDest}</strong>. Complete the
                        brief form on our Contact page to submit it to the
                        advisory desk.
                      </p>
                      <div className="mt-5 flex flex-col gap-2.5">
                        <Link
                          href={continueHref}
                          className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] font-sans text-sm font-bold text-[#08142E]"
                        >
                          <span>Continue to Enquiry Form</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="text-xs font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline"
                        >
                          Edit selections
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleQuickSubmit} noValidate className="mt-5 space-y-4">
                      {/* Segmented Pathway Pills */}
                      <div>
                        <span className="mb-1.5 block text-[12.5px] font-medium text-slate-200">
                          Target pathway
                        </span>
                        <div
                          role="radiogroup"
                          aria-label="Target pathway"
                          className="grid grid-cols-4 gap-1 rounded-full border border-white/15 bg-[#040A18]/65 p-1"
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
                                className={`relative cursor-pointer rounded-full py-2 text-[13px] font-semibold transition-colors ${
                                  active
                                    ? "text-[#08142E]"
                                    : "text-slate-200 hover:text-white"
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="heroPathwayPill"
                                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                    className="absolute inset-0 rounded-full bg-[#D9B55C]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="relative z-10">{item.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Destination Select */}
                      <div>
                        <label
                          htmlFor="quick-destination"
                          className="mb-1.5 block text-[12.5px] font-medium text-slate-200"
                        >
                          Preferred destination
                        </label>
                        <div className="relative">
                          <Globe
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D9B55C]"
                          />
                          <select
                            id="quick-destination"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            className="h-11 w-full appearance-none rounded-xl border border-white/15 bg-[#040A18]/70 pr-9 pl-10 text-[15px] text-white outline-none transition-colors focus:border-[#D9B55C]"
                          >
                            {QUICK_DESTINATIONS.map((dest) => (
                              <option
                                key={dest}
                                value={dest}
                                className="bg-[#08142E] text-white"
                              >
                                {dest}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-300"
                          />
                        </div>
                      </div>

                      {/* Residency / Nationality */}
                      <div>
                        <label
                          htmlFor="quick-residency"
                          className="mb-1.5 block text-[12.5px] font-medium text-slate-200"
                        >
                          Nationality / current city
                        </label>
                        <div className="relative">
                          <MapPin
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D9B55C]"
                          />
                          <input
                            id="quick-residency"
                            type="text"
                            value={residency}
                            onChange={(e) => setResidency(e.target.value)}
                            placeholder="e.g. Indian · Dubai, UAE"
                            className="h-11 w-full rounded-xl border border-white/15 bg-[#040A18]/70 pr-4 pl-10 text-[15px] text-white placeholder:text-slate-400 outline-none transition-colors focus:border-[#D9B55C]"
                          />
                        </div>
                      </div>

                      {/* Email or WhatsApp */}
                      <div>
                        <label
                          htmlFor="quick-contact"
                          className="mb-1.5 block text-[12.5px] font-medium text-slate-200"
                        >
                          Email or WhatsApp
                        </label>
                        <div className="relative">
                          <Mail
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D9B55C]"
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
                            className="h-11 w-full rounded-xl border border-white/15 bg-[#040A18]/70 pr-4 pl-10 text-[15px] text-white placeholder:text-slate-400 outline-none transition-colors focus:border-[#D9B55C]"
                          />
                        </div>
                        {formError && (
                          <p role="alert" className="mt-1.5 text-xs text-amber-300">
                            {formError}
                          </p>
                        )}
                      </div>

                      {/* Checkbox Row */}
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-slate-200">
                          <input
                            type="checkbox"
                            checked={uaeResident}
                            onChange={(e) => setUaeResident(e.target.checked)}
                            className="sr-only"
                          />
                          <span
                            className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                              uaeResident
                                ? "border-[#D9B55C] bg-[#D9B55C] text-[#08142E]"
                                : "border-white/35 bg-transparent"
                            }`}
                          >
                            {uaeResident && <Check className="h-3 w-3" strokeWidth={3} />}
                          </span>
                          <span>Currently residing in UAE</span>
                        </label>
                        <span className="text-[11.5px] text-slate-300/80">
                          No guarantees
                        </span>
                      </div>

                      {/* Primary Gold Gradient CTA */}
                      <button
                        type="submit"
                        className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] font-sans text-[14.5px] font-bold text-[#08142E] shadow-[0_12px_28px_-10px_rgba(217,181,92,0.6)] transition-all hover:brightness-105"
                      >
                        <span>Start Free Assessment</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>

                      <p className="text-center text-[11.5px] text-slate-300/80">
                        Private consultancy · 21 European destinations · No ID
                        scans required
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Route Selector Strip */}
        <div
          id="route-selector"
          className="ev-container relative z-10 w-full scroll-mt-24 pt-2"
        >
          <div className="ev-hero-glass rounded-2xl p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <span className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-semibold text-[#D9B55C]">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>What are you planning?</span>
              </span>

              <nav
                aria-label="Choose your migration pathway"
                className="flex flex-wrap gap-2"
              >
                {ROUTE_CHOICES.map((choice) => (
                  <Link
                    key={choice.href}
                    href={choice.href}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-[#08142E]/78 px-4 py-2 font-sans text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#D9B55C] hover:bg-[#D9B55C] hover:text-[#08142E]"
                  >
                    <span className="hidden sm:inline">{choice.label}</span>
                    <span className="sm:hidden">{choice.short}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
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

"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { assetPath } from "@/lib/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GoldenEagle3D = dynamic(
  () => import("@/components/GoldenEagle3D").then((m) => m.GoldenEagle3D),
  { ssr: false }
);

const NATIONALITY_HIGHLIGHTS = [
  { label: "India 🇮🇳", key: "india" },
  { label: "Bangladesh 🇧🇩", key: "bangladesh" },
  { label: "Pakistan 🇵🇰", key: "pakistan" },
  { label: "Nepal 🇳🇵", key: "nepal" },
  { label: "Sri Lanka 🇱🇰", key: "srilanka" },
  { label: "Philippines 🇵🇭", key: "philippines" },
];

const NATIONALITY_CYCLE = [
  { label: "India 🇮🇳", key: "india" },
  { label: "Bangladesh 🇧🇩", key: "bangladesh" },
  { label: "Pakistan 🇵🇰", key: "pakistan" },
  { label: "Nepal 🇳🇵", key: "nepal" },
  { label: "Sri Lanka 🇱🇰", key: "srilanka" },
  { label: "Philippines 🇵🇭", key: "philippines" },
];

const FLOATING_CARDS = [
  {
    src: "/images/generated/sa-construction.webp",
    alt: "South Asian construction professional in Europe",
    label: "Construction",
    className: "top-[8%] right-[2%] w-[42%]",
    delay: 0,
  },
  {
    src: "/images/generated/sa-skilled-engineers.webp",
    alt: "South Asian skilled engineers collaborating",
    label: "Engineering",
    className: "top-[48%] right-[18%] w-[36%]",
    delay: 1.1,
  },
  {
    src: "/images/generated/sa-hospitality.webp",
    alt: "South Asian hospitality professional in Europe",
    label: "Hospitality",
    className: "top-[28%] right-[0%] w-[32%]",
    delay: 0.55,
  },
];

export function HeroExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const floatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Cycling nationality badge
  const [cycleIdx, setCycleIdx] = useState(0);
  const [cycleVisible, setCycleVisible] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setCycleVisible(false);
      setTimeout(() => {
        setCycleIdx((prev) => (prev + 1) % NATIONALITY_CYCLE.length);
        setCycleVisible(true);
      }, 350);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reduced) {
        gsap.from("[data-hero-reveal]", {
          y: 20,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Floating card oscillation
        floatRefs.current.forEach((el, i) => {
          if (!el) return;
          gsap.to(el, {
            y: "-=14",
            duration: 3.2 + i * 0.4,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: FLOATING_CARDS[i].delay,
          });
        });
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
          if (!reduced && bgRef.current) {
            gsap.set(bgRef.current, {
              y: self.progress * 48,
              scale: 1 + self.progress * 0.04,
            });
          }
        },
      });
    },
    { scope: sectionRef }
  );

  const activeCycle = NATIONALITY_CYCLE[cycleIdx];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88svh] items-center overflow-hidden bg-midnight-navy pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Full-bleed high-resolution South Asian European professionals background */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/images/generated/hero-south-asian-bg.webp")}
          alt="South Asian professionals walking along a sunlit European financial boulevard"
          className="h-full w-full object-cover object-[72%_25%]"
        />
        {/* Crisp left-to-right Royal Navy editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#030D2C]/92 via-[#061747]/76 to-[#061747]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#030D2C]/70 via-transparent to-[#030D2C]/28"
        />
      </div>

      {/* Subtle moving champagne light sweep */}
      <div
        aria-hidden="true"
        className="ev-golden-sweep pointer-events-none absolute -top-1/2 -left-1/3 h-[210%] w-[32%] bg-gradient-to-r from-transparent via-[#E4C47C]/16 to-transparent blur-2xl"
      />

      <div className="ev-container relative z-10 w-full">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Column */}
          <div className="max-w-2xl">
            {/* Cycling nationality badge */}
            <div
              data-hero-reveal
              className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-soft-gold/50 bg-midnight-navy/60 px-4 py-1.5 backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-champagne-gold animate-pulse"
              />
              <span
                className="font-sans text-[12px] font-bold tracking-[0.12em] text-soft-gold transition-opacity duration-300"
                style={{ opacity: cycleVisible ? 1 : 0 }}
              >
                {activeCycle.label}
              </span>
              <span className="text-[11px] font-medium text-white/60 tracking-wide">
                · Your path to Europe
              </span>
            </div>

            <div
              data-hero-reveal
              className="mb-5 inline-flex items-center gap-3 rounded-full border border-soft-gold/45 bg-midnight-navy/55 px-4 py-1.5 text-[11.5px] font-semibold tracking-[0.16em] text-soft-gold uppercase backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-soft-gold"
              />
              <span>Eurovian Migration · UAE to Europe</span>
            </div>

            <h1
              data-hero-reveal
              className="font-sans text-[clamp(2.25rem,4.4vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(3,13,44,0.45)]"
            >
              YOUR AMBITION.
              <br />
              <span className="text-soft-gold">BEYOND BORDERS.</span>
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-[35rem] font-body text-[16.5px] leading-[1.7] text-white/92 sm:text-[18px]"
            >
              Direct employer-backed unskilled work permits across 10 European
              countries, flagship skilled worker &amp; EU Blue Card routes,
              Schengen visas, and European university admissions.
            </p>

            {/* Primary Nationality Focus Strip */}
            <div
              data-hero-reveal
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-soft-gold uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                Serving Applicants From:
              </span>
              {NATIONALITY_HIGHLIGHTS.map((nation) => (
                <span
                  key={nation.key}
                  className="rounded-full border border-white/28 bg-white/12 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm"
                >
                  {nation.label}
                </span>
              ))}
            </div>

            <div
              data-hero-reveal
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#vacancies"
                className="ev-btn-gold px-7 py-3.5 text-sm shadow-[0_14px_34px_-12px_rgba(201,164,92,0.6)]"
              >
                <span>Explore Current Roles</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <Link
                href="/contact#consultation-form"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/14 px-7 py-3.5 font-sans text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-soft-gold hover:bg-white/22"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>

            <div
              data-hero-reveal
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-white/85"
            >
              <span className="font-serif text-[1.15rem] italic text-soft-gold">
                The Art of Going Beyond
              </span>
              <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/30 sm:inline-block" />
              <span>10 Employer Tie-Up Hubs · 12 Skilled Hubs · Schengen &amp; Study</span>
            </div>
          </div>

          {/* Right Column — Floating Image Cards + Eagle Medallion */}
          <div
            data-hero-reveal
            className="hidden justify-end lg:flex"
          >
            <div className="relative w-full" style={{ minHeight: 480 }}>
              {/* Floating image cards */}
              {FLOATING_CARDS.map((card, i) => (
                <div
                  key={card.label}
                  ref={(el) => { floatRefs.current[i] = el; }}
                  className={`absolute overflow-hidden rounded-2xl border border-white/25 shadow-[0_14px_38px_-12px_rgba(3,13,44,0.55)] ${card.className}`}
                  style={{ zIndex: 10 - i }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(card.src)}
                    alt={card.alt}
                    className="h-full w-full object-cover"
                    style={{ aspectRatio: "4/3" }}
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#030D2C]/75 to-transparent px-3 pb-2 pt-4">
                    <span className="text-[11px] font-bold tracking-[0.1em] text-white uppercase">
                      {card.label}
                    </span>
                  </div>
                </div>
              ))}

              {/* Eagle medallion card at bottom */}
              <div className="absolute bottom-0 left-0 z-20 ev-liquid-glass flex flex-col items-center gap-3 rounded-3xl p-5 text-center shadow-[0_28px_64px_-24px_rgba(3,13,44,0.55)]">
                <div className="h-[120px] w-[120px]">
                  <GoldenEagle3D scrollProgress={scrollProgress} />
                </div>
                <div className="border-t border-royal-navy/15 pt-2.5">
                  <p className="font-sans text-[11px] font-bold tracking-[0.16em] text-royal-navy uppercase">
                    Eurovian Signature
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-charcoal-navy">
                    21 European Corridors
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDownRight, ArrowUpRight, Compass } from "lucide-react";
import { assetPath } from "@/lib/site";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const GoldenEagle3D = dynamic(
  () => import("@/components/GoldenEagle3D").then((m) => m.GoldenEagle3D),
  { ssr: false }
);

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
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reduced) {
        gsap.from("[data-hero-reveal]", {
          y: 16,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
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
              y: self.progress * 36,
            });
          }
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[82svh] flex-col justify-between overflow-hidden bg-midnight-navy pt-28 pb-10 sm:pt-36 sm:pb-14"
    >
      {/* Full-bleed background photograph with consistent high-contrast navy scrim */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/images/generated/hero-south-asian-bg.webp")}
          alt="South Asian professionals walking along a sunlit European boulevard"
          className="h-full w-full object-cover object-[72%_25%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#030D2C]/95 via-[#061747]/88 to-[#061747]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#030D2C]/90 via-transparent to-[#030D2C]/40"
        />
      </div>

      {/* Main Hero Grid */}
      <div className="ev-container relative z-10 w-full flex-1 flex items-center py-6 sm:py-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left Column — Copy & Primary Actions */}
          <div className="max-w-2xl">
            <p
              data-hero-reveal
              className="inline-flex items-center gap-2.5 text-[13px] font-semibold tracking-[0.12em] text-soft-gold uppercase"
            >
              <span
                aria-hidden="true"
                className="h-px w-6 bg-soft-gold"
              />
              <span>European Migration Guidance · For UAE Residents</span>
            </p>

            <h1
              data-hero-reveal
              className="mt-5 font-sans text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F8FAFC]"
            >
              A clearer route to work, study or travel in Europe.
            </h1>

            <p
              data-hero-reveal
              className="mt-6 max-w-[38rem] font-body text-[16px] leading-[1.7] text-[#F1F5F9] sm:text-[18px]"
              style={{ color: "#F1F5F9" }}
            >
              Explore employer-backed roles, skilled-worker pathways, Schengen
              visits and European study options. Eurovian helps you understand
              the route, prepare your documents and plan the next steps—without
              promising decisions made by official authorities.
            </p>

            <div
              data-hero-reveal
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <a
                href="#route-selector"
                className="ev-btn-gold min-h-[48px] px-7 py-3.5 text-[15px] shadow-[0_14px_34px_-12px_rgba(201,164,92,0.5)]"
              >
                <span>Find my pathway</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <Link
                href="/services/unskilled-work-permits"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/55 bg-[#061747]/55 px-7 py-3.5 font-sans text-[15px] font-semibold text-white transition-colors hover:border-soft-gold hover:bg-[#061747]/80"
              >
                <span>Explore work-permit routes</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>

            <p
              data-hero-reveal
              className="mt-6 text-[13.5px] font-medium leading-relaxed text-[#E2E8F0]"
            >
              Independent private consultancy · Clear scope before engagement ·
              No visa guarantees
            </p>
          </div>

          {/* Right Column — Calm Signature Medallion */}
          <div
            data-hero-reveal
            className="hidden justify-end lg:flex"
          >
            <div className="ev-hero-glass flex flex-col items-center gap-4 rounded-3xl p-7 text-center shadow-[0_24px_56px_-24px_rgba(3,13,44,0.65)]">
              <div className="h-[175px] w-[175px]">
                <GoldenEagle3D scrollProgress={scrollProgress} />
              </div>
              <div className="border-t border-white/15 pt-3.5">
                <p className="font-sans text-[13px] font-semibold tracking-[0.12em] text-soft-gold uppercase">
                  Eurovian Migration
                </p>
                <p className="mt-1 text-sm text-[#E2E8F0]">
                  21 European destinations · 4 route families
                </p>
                <p className="mt-1 text-xs text-[#CBD5E1]">
                  For UAE residents · Other applicants reviewed case by case
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Route Selector Strip */}
      <div
        id="route-selector"
        className="ev-container relative z-10 w-full scroll-mt-24 pt-4"
      >
        <div className="ev-hero-glass rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <span className="inline-flex shrink-0 items-center gap-2 font-sans text-sm font-semibold text-soft-gold">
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
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/30 bg-[#061747]/80 px-4 py-2 font-sans text-sm font-medium text-[#F8FAFC] transition-colors hover:border-soft-gold hover:bg-[#C9A45C] hover:text-[#030D2C]"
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
  );
}

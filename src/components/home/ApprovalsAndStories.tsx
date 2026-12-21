"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { assetPath } from "@/lib/site";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import {
  RECENT_APPROVALS,
  SUCCESS_STORIES,
} from "@/data/approvals";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP);

export function ApprovalsAndStories() {
  const sectionRef = useRef<HTMLElement>(null);
  const ledgerRef = useRef<HTMLDivElement>(null);
  const storyCardRef = useRef<HTMLDivElement>(null);

  const [approvalOffset, setApprovalOffset] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);
  const [autoTransition, setAutoTransition] = useState(false);
  const [pausedHover, setPausedHover] = useState(false);

  // Smooth rotating window of 5 recent approval rows
  const visibleApprovals = Array.from({ length: 5 }, (_, i) => {
    return RECENT_APPROVALS[(approvalOffset + i) % RECENT_APPROVALS.length];
  });

  const activeStory = SUCCESS_STORIES[storyIdx];

  useEffect(() => {
    if (!autoTransition || pausedHover) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setApprovalOffset((prev) => (prev + 1) % RECENT_APPROVALS.length);
      setStoryIdx((prev) => (prev + 1) % SUCCESS_STORIES.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, [autoTransition, pausedHover]);

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      if (ledgerRef.current) {
        gsap.fromTo(
          ledgerRef.current.querySelectorAll("[data-approval-row]"),
          { opacity: 0.4, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
      if (storyCardRef.current) {
        gsap.fromTo(
          storyCardRef.current,
          { opacity: 0.55, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
        );
      }
    },
    { dependencies: [approvalOffset, storyIdx], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="approvals"
      className="scroll-mt-24 border-t border-soft-silver/70 bg-ivory py-24 sm:py-32"
    >
      <div className="ev-container">
        {/* Top Row: Heading & Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Case Milestones
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-royal-navy">
              Our Recent Approvals &amp; Success Stories
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setAutoTransition((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-soft-silver bg-white px-4 py-2 text-xs font-medium text-royal-navy hover:border-champagne-gold"
            >
              {autoTransition ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#7A5B20]" />
                  <span>{pausedHover ? "Paused on Inspect" : "Transitioning Feed"}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#7A5B20]" />
                  <span>Feed Paused</span>
                </>
              )}
            </button>
            <Link
              href="/contact#consultation-form"
              className="ev-btn-primary px-5 py-2.5 text-xs"
            >
              <span>Start Your Application</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPausedHover(true);
          }}
          onPointerLeave={() => setPausedHover(false)}
          className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch"
        >
          {/* Left: OUR RECENT APPROVALS (Transitioning Royal Navy Ledger) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-royal-navy/20 bg-royal-navy p-6 text-white shadow-[0_28px_64px_-38px_rgba(3,13,44,0.45)] sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-soft-gold uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"
                    />
                    Our Recent Approvals
                  </span>
                  <h3 className="mt-1.5 font-sans text-xl font-semibold text-white">
                    Representative Approved Milestones
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous approval entries"
                    onClick={() =>
                      setApprovalOffset(
                        (prev) =>
                          (prev - 1 + RECENT_APPROVALS.length) %
                          RECENT_APPROVALS.length
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-soft-gold"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next approval entries"
                    onClick={() =>
                      setApprovalOffset(
                        (prev) => (prev + 1) % RECENT_APPROVALS.length
                      )
                    }
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-soft-gold"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={ledgerRef}
                className="mt-5 divide-y divide-white/10"
              >
                {visibleApprovals.map((item) => (
                  <div
                    key={item.id}
                    data-approval-row
                    className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-soft-gold/40 bg-midnight-navy font-sans text-xs font-semibold text-soft-gold">
                        {item.initials}
                      </span>
                      <div>
                        <p className="font-sans text-sm font-semibold text-white">
                          {item.applicantLabel} ·{" "}
                          <span className="text-soft-gold">{item.destination}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-white/65">
                          {item.pathway}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:flex-col sm:items-end sm:gap-0.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        {item.statusLabel}
                      </span>
                      <span className="text-[11px] text-white/50">
                        {item.periodLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-white/12 pt-4 text-[11.5px] leading-relaxed text-white/55">
              Client initials are anonymised to protect privacy. Representative
              case profiles illustrate pathways handled by Eurovian Migration;
              all visa and permit decisions rest solely with government
              authorities.
            </p>
          </div>

          {/* Right: OUR SUCCESS STORIES (Transitioning Editorial Pathway Showcase) */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-soft-silver bg-white shadow-[0_24px_56px_-34px_rgba(6,23,71,0.16)]">
            <div ref={storyCardRef}>
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-pearl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(activeStory.imageSrc)}
                  alt={activeStory.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-midnight-navy/70 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 rounded-full bg-white/92 px-3 py-1 text-[10.5px] font-semibold tracking-[0.1em] text-royal-navy uppercase">
                  Our Success Stories · {activeStory.category}
                </span>
                <p className="absolute bottom-4 left-4 font-sans text-sm font-semibold text-white">
                  {activeStory.destination}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-gold/50 bg-ivory font-sans text-xs font-bold text-royal-navy">
                    {activeStory.initials}
                  </span>
                  <div>
                    <p className="font-sans text-sm font-semibold text-royal-navy">
                      {activeStory.clientLabel}
                    </p>
                    <p className="text-xs text-[#7A5B20]">
                      {activeStory.routeTitle}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-serif text-[1.22rem] leading-[1.55] italic text-royal-navy/90">
                  “{activeStory.summary}”
                </p>

                <div className="mt-6 border border-soft-silver bg-pearl px-4 py-3 text-xs font-medium text-charcoal-navy/85">
                  Pathway sequence: {activeStory.milestone}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-soft-silver px-6 py-4 sm:px-8">
              <div className="flex items-center gap-1.5">
                {SUCCESS_STORIES.map((story, idx) => (
                  <button
                    key={story.id}
                    type="button"
                    aria-label={`View success story ${idx + 1}: ${story.destination}`}
                    onClick={() => setStoryIdx(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      idx === storyIdx
                        ? "w-7 bg-champagne-gold"
                        : "w-2 bg-soft-silver hover:bg-champagne-gold/60"
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous success story"
                  onClick={() =>
                    setStoryIdx(
                      (prev) =>
                        (prev - 1 + SUCCESS_STORIES.length) %
                        SUCCESS_STORIES.length
                    )
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft-silver text-royal-navy hover:border-champagne-gold"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next success story"
                  onClick={() =>
                    setStoryIdx((prev) => (prev + 1) % SUCCESS_STORIES.length)
                  }
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-soft-silver text-royal-navy hover:border-champagne-gold"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

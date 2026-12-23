"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { JOURNEY_STAGES } from "@/data/journey";
import { assetPath } from "@/lib/site";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const manualOverrideUntil = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);

  function selectStage(idx: number) {
    manualOverrideUntil.current = Date.now() + 2400;
    setActiveIndex(idx);
  }

  useGSAP(
    () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 55%",
        scrub: 0.4,
        onUpdate: (self) => {
          if (!reduced && lineFillRef.current) {
            gsap.set(lineFillRef.current, { scaleY: self.progress });
          }
          if (Date.now() < manualOverrideUntil.current) return;
          const idx = Math.min(
            JOURNEY_STAGES.length - 1,
            Math.floor(self.progress * JOURNEY_STAGES.length)
          );
          setActiveIndex(idx);
        },
      });
    },
    { scope: sectionRef }
  );

  const activeStage = JOURNEY_STAGES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="scroll-mt-24 bg-white py-24 sm:py-32"
    >
      <div className="ev-container">
        <div className="flex flex-col justify-between gap-6 border-b border-soft-silver pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              How It Works
            </span>
            <h2 className="mt-4 font-sans text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] text-royal-navy">
              Your European journey in 4 structured steps.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-slate-grey">
            Whether entering through a direct employer tie-up or a skilled
            residence programme, every file follows a clear, documented sequence.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          {/* Left: Vertical Progress Spine */}
          <div className="relative pl-8 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-px bg-soft-silver"
            />
            <div
              ref={lineFillRef}
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2 w-[1.5px] origin-top scale-y-0 bg-champagne-gold"
            />

            <div className="space-y-10 sm:space-y-12">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => selectStage(idx)}
                    className={cn(
                      "group relative block w-full cursor-pointer text-left transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-65 hover:opacity-90"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-2 -left-[2.05rem] h-2.5 w-2.5 rounded-full border transition-all duration-300 sm:-left-[2.55rem]",
                        isActive
                          ? "border-champagne-gold bg-champagne-gold shadow-[0_0_0_5px_rgba(201,164,92,0.16)]"
                          : "border-soft-silver bg-white group-hover:border-champagne-gold/70"
                      )}
                    />

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-lg font-medium italic text-[#7A5B20]">
                          {stage.step}
                        </span>
                        <h3 className="font-sans text-[1.35rem] font-semibold text-royal-navy sm:text-[1.55rem]">
                          {stage.title}
                        </h3>
                      </div>
                      <span className="border border-soft-silver bg-pearl px-2.5 py-0.5 text-[11px] font-medium text-royal-navy/80">
                        {stage.timeframe}
                      </span>
                    </div>
                    <p className="mt-1 font-serif text-base italic text-slate-grey">
                      {stage.subtitle}
                    </p>
                    <p className="mt-3 max-w-lg text-[15px] leading-[1.7] text-slate-grey">
                      {stage.description}
                    </p>
                    <p className="mt-3 text-xs font-medium tracking-[0.04em] text-royal-navy/80">
                      Deliverable: {stage.deliverable}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Sticky Stage Video Plate */}
          <div className="lg:sticky lg:top-28">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-soft-silver bg-ivory shadow-[0_28px_64px_-38px_rgba(6,23,71,0.22)]">
              <video
                key={activeStage.videoSrc}
                src={assetPath(activeStage.videoSrc)}
                poster={
                  activeStage.imageBrief.imageSrc
                    ? assetPath(activeStage.imageBrief.imageSrc)
                    : undefined
                }
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={`${activeStage.title} — stage ${activeStage.step} overview video`}
                className="h-full w-full object-cover object-center transition-opacity duration-500"
              />
              {/* Subtle editorial corner accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-navy/35 via-transparent to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-white/80"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r border-b border-white/80"
              />
              <div className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-midnight-navy/65 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9B55C]" />
                <span>
                  Stage {activeStage.step} · {activeStage.title}
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-soft-silver pt-4 text-xs text-slate-grey">
              <span>
                Step {activeStage.step} of 04 — {activeStage.title}
              </span>
              <div className="flex items-center gap-1.5">
                {JOURNEY_STAGES.map((stage, idx) => (
                  <button
                    key={stage.step}
                    type="button"
                    aria-label={`Select step ${stage.step}: ${stage.title}`}
                    onClick={() => selectStage(idx)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                      idx === activeIndex
                        ? "w-7 bg-champagne-gold"
                        : "w-2 bg-soft-silver hover:bg-champagne-gold/50"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

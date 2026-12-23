"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { JOURNEY_STAGES } from "@/data/journey";
import { assetPath } from "@/lib/site";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function JourneyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const manualOverrideUntil = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inView, setInView] = useState(false);

  const selectStage = useCallback((idx: number, pauseScroll = true) => {
    if (pauseScroll) {
      manualOverrideUntil.current = Date.now() + 3000;
    }
    setActiveIndex(
      ((idx % JOURNEY_STAGES.length) + JOURNEY_STAGES.length) %
        JOURNEY_STAGES.length
    );
  }, []);

  const advanceNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % JOURNEY_STAGES.length);
  }, []);

  // Track section visibility so videos only auto-play when in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Play the active video from the start when activeIndex changes or section enters view
  useEffect(() => {
    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === activeIndex && inView) {
        video.currentTime = 0;
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // Autoplay blocked in some browsers — fail silently
          });
        }
      } else {
        video.pause();
      }
    });
  }, [activeIndex, inView]);

  // ScrollTrigger advances steps 01 -> 02 -> 03 -> 04 smoothly as user scrolls through the section
  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 15%",
        end: "bottom 85%",
        scrub: true,
        onUpdate: (self) => {
          if (Date.now() < manualOverrideUntil.current) return;
          const idx = Math.min(
            JOURNEY_STAGES.length - 1,
            Math.floor(self.progress * JOURNEY_STAGES.length)
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });
    },
    { scope: sectionRef }
  );

  const activeStage = JOURNEY_STAGES[activeIndex];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="journey"
        className="scroll-mt-24 bg-white py-16 sm:py-24 lg:min-h-[165vh] lg:py-0"
      >
        <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20">
          <div className="ev-container">
            {/* Heading */}
            <div className="flex flex-col justify-between gap-4 border-b border-soft-silver pb-7 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#5C3F0B] uppercase">
                  <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                  How It Works
                </span>
                <h2 className="mt-3 font-sans text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.08] text-royal-navy">
                  Your European journey in 4 structured steps.
                </h2>
              </div>

              {/* Compact Step Indicator Pills (Click to jump) */}
              <div
                role="tablist"
                aria-label="Journey steps"
                className="flex flex-wrap items-center gap-2"
              >
                {JOURNEY_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectStage(idx)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-all duration-300",
                        isActive
                          ? "border-royal-navy bg-royal-navy text-white shadow-sm"
                          : "border-soft-silver bg-pearl text-royal-navy hover:border-champagne-gold"
                      )}
                    >
                      <span
                        className={cn(
                          "font-serif italic",
                          isActive ? "text-[#E8CA7A]" : "text-[#5C3F0B]"
                        )}
                      >
                        {stage.step}
                      </span>
                      <span className="hidden sm:inline">
                        {stage.title.split("&")[0].trim()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Single Focused Active Step + Dissolving Video Plate */}
            <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
              {/* Left: Shows ONLY the active step (crossfades smoothly on change) */}
              <div className="min-h-[280px] sm:min-h-[300px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.step}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl border border-soft-silver bg-ivory/65 p-7 shadow-[0_18px_46px_-28px_rgba(6,23,71,0.16)] sm:p-9"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-serif text-3xl font-medium italic text-[#5C3F0B]">
                        Step {activeStage.step}
                        <span className="ml-1.5 font-sans text-sm font-medium not-italic text-slate-grey">
                          / 04
                        </span>
                      </span>
                      <span className="rounded-full border border-champagne-gold/50 bg-white px-3 py-1 text-xs font-semibold text-[#5C3F0B]">
                        {activeStage.timeframe}
                      </span>
                    </div>

                    <h3 className="mt-5 font-sans text-[clamp(1.55rem,2.5vw,2.1rem)] font-bold leading-tight text-royal-navy">
                      {activeStage.title}
                    </h3>

                    <p className="mt-1.5 font-serif text-lg italic text-[#5C3F0B]">
                      {activeStage.subtitle}
                    </p>

                    <p className="mt-4 text-[16px] leading-[1.72] text-slate-grey">
                      {activeStage.description}
                    </p>

                    <div className="mt-6 flex items-start gap-2.5 border-t border-soft-silver pt-5 text-sm font-semibold text-royal-navy">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C3F0B]" />
                      <span>Deliverable: {activeStage.deliverable}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Manual Prev / Next + Progress Hint */}
                <div className="mt-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous step"
                      onClick={() => selectStage(activeIndex - 1)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy transition-colors hover:border-champagne-gold hover:bg-ivory"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next step"
                      onClick={() => selectStage(activeIndex + 1)}
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-soft-silver bg-white text-royal-navy transition-colors hover:border-champagne-gold hover:bg-ivory"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-grey">
                    <span>Scroll or wait for video to advance</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#5C3F0B]" />
                  </p>
                </div>
              </div>

              {/* Right: Stacked Dissolving Videos — old dissolves out as next emerges */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-soft-silver bg-ivory shadow-[0_28px_64px_-36px_rgba(6,23,71,0.28)]">
                {JOURNEY_STAGES.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <video
                      key={stage.videoSrc}
                      ref={(el) => {
                        videoRefs.current[idx] = el;
                      }}
                      src={assetPath(stage.videoSrc)}
                      poster={
                        stage.imageBrief.imageSrc
                          ? assetPath(stage.imageBrief.imageSrc)
                          : undefined
                      }
                      muted
                      playsInline
                      preload="metadata"
                      onEnded={() => {
                        if (isActive) advanceNext();
                      }}
                      aria-label={`${stage.title} — stage ${stage.step} video`}
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1100ms] ease-in-out",
                        isActive
                          ? "z-10 scale-100 opacity-100"
                          : "pointer-events-none z-0 scale-[1.03] opacity-0"
                      )}
                    />
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-midnight-navy/35 via-transparent to-transparent"
                />
                <div className="pointer-events-none absolute bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-white/30 bg-midnight-navy/68 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D9B55C]" />
                  <span>
                    Stage {activeStage.step} · {activeStage.title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

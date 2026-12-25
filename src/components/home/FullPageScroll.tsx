"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

const SECTION_LABELS = [
  "Home",
  "Services",
  "How It Works",
  "Vacancies",
  "Destinations",
  "About Us",
  "Consultation",
  "Footer",
];

/**
 * Smooth section-to-section desktop scroll controller with subtle side dot indicator.
 * Respects tall sections (lets users scroll inside before moving to the next section),
 * form inputs, mobile viewports, and prefers-reduced-motion.
 */
export function FullPageScroll() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sectionCount, setSectionCount] = useState(0);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-section]")
    );
    if (sections.length === 0) return;
    setSectionCount(sections.length);

    const HEADER_OFFSET = 70;
    let isAnimating = false;
    let unlockTimer: number | null = null;

    // Track active section smoothly via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        let bestIdx = -1;
        let bestRatio = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              bestRatio = entry.intersectionRatio;
              bestIdx = idx;
            }
          }
        });
        if (bestIdx !== -1) setActiveIdx(bestIdx);
      },
      { threshold: [0.2, 0.4, 0.6], rootMargin: "-70px 0px -15% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));

    const getCurrentIndex = () => {
      const probe = window.scrollY + HEADER_OFFSET + window.innerHeight * 0.25;
      let idx = 0;
      sections.forEach((sec, i) => {
        if (sec.offsetTop <= probe) idx = i;
      });
      return idx;
    };

    const scrollToIndex = (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(sections.length - 1, targetIdx));
      const target = sections[clamped];
      if (!target) return;
      isAnimating = true;
      setActiveIdx(clamped);
      const top = Math.max(0, target.offsetTop - HEADER_OFFSET);
      window.scrollTo({ top, behavior: "smooth" });
      if (unlockTimer) window.clearTimeout(unlockTimer);
      unlockTimer = window.setTimeout(() => {
        isAnimating = false;
      }, 780);
    };

    const onWheel = (e: WheelEvent) => {
      // Only activate smooth section glide on desktop and when motion is allowed
      if (window.innerWidth < 1024) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Math.abs(e.deltaY) < 18 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.ctrlKey || e.metaKey) return;

      // Never hijack scrolling inside dropdowns, chat dialogs, or textareas
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl?.closest(
          "[role='dialog'], select, textarea, .overflow-y-auto, [data-native-scroll]"
        )
      ) {
        return;
      }

      if (isAnimating) {
        e.preventDefault();
        return;
      }

      const currentIdx = getCurrentIndex();
      const current = sections[currentIdx];
      if (!current) return;

      const secTop = current.offsetTop - HEADER_OFFSET;
      const secBottom = current.offsetTop + current.offsetHeight;
      const viewTop = window.scrollY;
      const viewBottom = window.scrollY + window.innerHeight;
      const direction = e.deltaY > 0 ? 1 : -1;

      // Allow natural scrolling inside taller sections (e.g., pinned Journey timeline)
      if (current.offsetHeight > window.innerHeight * 1.18) {
        if (direction > 0 && viewBottom < secBottom - 40) return;
        if (direction < 0 && viewTop > secTop + 40) return;
      }

      const nextIdx = currentIdx + direction;
      if (nextIdx < 0 || nextIdx >= sections.length) return;

      e.preventDefault();
      scrollToIndex(nextIdx);
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      observer.disconnect();
      window.removeEventListener("wheel", onWheel);
      if (unlockTimer) window.clearTimeout(unlockTimer);
    };
  }, []);

  if (sectionCount <= 1) return null;

  const jumpTo = (idx: number) => {
    const sections = document.querySelectorAll<HTMLElement>("[data-scroll-section]");
    const target = sections[idx];
    if (!target) return;
    setActiveIdx(idx);
    window.scrollTo({
      top: Math.max(0, target.offsetTop - 70),
      behavior: "smooth",
    });
  };

  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-[#6482A8]/20 bg-white/75 px-2 py-3 shadow-[0_8px_24px_-10px_rgba(6,23,71,0.18)] backdrop-blur-md xl:flex"
    >
      {Array.from({ length: sectionCount }).map((_, idx) => {
        const isActive = idx === activeIdx;
        const label = SECTION_LABELS[idx] || `Section ${idx + 1}`;
        return (
          <button
            key={label}
            type="button"
            onClick={() => jumpTo(idx)}
            aria-label={`Jump to ${label}`}
            title={label}
            className={cn(
              "cursor-pointer rounded-full transition-all duration-300",
              isActive
                ? "h-5 w-2 bg-[#061747] shadow-[0_0_0_2px_rgba(184,144,59,0.45)]"
                : "h-2 w-2 bg-[#6482A8]/45 hover:scale-125 hover:bg-[#B8903B]"
            )}
          />
        );
      })}
    </nav>
  );
}

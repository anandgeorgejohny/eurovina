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

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Deterministic, silky-smooth full-section scroll glide for desktop viewports.
 * Uses a custom requestAnimationFrame cubic ease-out scroll so one wheel action
 * glides smoothly from section to section without tiny awkward stops.
 */
export function FullPageScroll() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [sectionCount, setSectionCount] = useState(0);

  useEffect(() => {
    const getSections = () => {
      const list = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scroll-section]")
      );
      const footer = document.querySelector<HTMLElement>("footer");
      if (footer && !list.includes(footer)) list.push(footer);
      return list;
    };

    const sections = getSections();
    if (sections.length <= 1) return;
    setSectionCount(sections.length);

    let isAnimating = false;
    let rafId = 0;

    const getCurrentIndex = () => {
      const mid = window.scrollY + window.innerHeight * 0.38;
      let best = 0;
      sections.forEach((sec, i) => {
        if (sec.offsetTop <= mid) best = i;
      });
      return best;
    };

    const smoothScrollTo = (targetY: number, duration = 680) => {
      if (rafId) cancelAnimationFrame(rafId);
      const startY = window.scrollY;
      const diff = targetY - startY;
      if (Math.abs(diff) < 4) {
        isAnimating = false;
        return;
      }

      isAnimating = true;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        window.scrollTo({
          top: startY + diff * easeOutCubic(progress),
          behavior: "instant" as ScrollBehavior,
        });
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          // Cooldown so trackpad inertia does not glitch or double-skip
          window.setTimeout(() => {
            isAnimating = false;
          }, 260);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const goToIndex = (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(sections.length - 1, targetIdx));
      const target = sections[clamped];
      if (!target) return;
      setActiveIdx(clamped);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const destY = Math.min(Math.max(0, target.offsetTop), Math.max(0, maxScroll));
      smoothScrollTo(destY);
    };

    const onScroll = () => {
      if (isAnimating) return;
      setActiveIdx(getCurrentIndex());
    };

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (Math.abs(e.deltaY) < 12 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (e.ctrlKey || e.metaKey) return;

      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl?.closest(
          "[role='dialog'], select, textarea, .overflow-y-auto, [data-native-scroll]"
        )
      ) {
        return;
      }

      e.preventDefault();
      if (isAnimating) return;

      const currentIdx = getCurrentIndex();
      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIdx = currentIdx + direction;
      if (nextIdx < 0 || nextIdx >= sections.length) return;

      goToIndex(nextIdx);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 1024) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "PageDown" || e.key === "PageUp") {
        e.preventDefault();
        if (isAnimating) return;
        const dir = e.key === "PageDown" ? 1 : -1;
        goToIndex(getCurrentIndex() + dir);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (sectionCount <= 1) return null;

  const jumpTo = (idx: number) => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-section]")
    );
    const footer = document.querySelector<HTMLElement>("footer");
    if (footer && !sections.includes(footer)) sections.push(footer);
    const target = sections[idx];
    if (!target) return;
    setActiveIdx(idx);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: Math.min(Math.max(0, target.offsetTop), Math.max(0, maxScroll)),
      behavior: "smooth",
    });
  };

  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 right-3.5 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[#061747]/15 bg-white/80 px-1.5 py-2.5 shadow-[0_8px_24px_-10px_rgba(6,23,71,0.2)] backdrop-blur-md xl:flex"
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
                ? "h-5 w-2 bg-[#061747] shadow-[0_0_0_2px_rgba(217,181,92,0.5)]"
                : "h-2 w-2 bg-[#6482A8]/50 hover:scale-125 hover:bg-[#B8903B]"
            )}
          />
        );
      })}
    </nav>
  );
}

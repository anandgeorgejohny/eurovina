"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in milliseconds (keep modest for snappy UX) */
  delayMs?: number;
  /** Vertical start offset variant */
  offset?: "sm" | "md";
}

/**
 * Lightweight, GPU-friendly scroll reveal powered by native IntersectionObserver.
 * Disconnects immediately after revealing and respects prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  className,
  delayMs = 0,
  offset = "md",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        typeof IntersectionObserver === "undefined")
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]",
        visible
          ? "translate-y-0 opacity-100"
          : offset === "sm"
            ? "translate-y-4 opacity-0"
            : "translate-y-7 opacity-0",
        className
      )}
    >
      {children}
    </div>
  );
}

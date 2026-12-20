import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/site";
import type { ImageBrief } from "@/data/destinations";
import { ImageIcon } from "lucide-react";

interface VisualFrameProps {
  brief: ImageBrief;
  className?: string;
  aspectClassName?: string;
  compact?: boolean;
  /** Subtle sheen animation (reserved for hero / feature plates) */
  sheen?: boolean;
  children?: React.ReactNode;
}

/**
 * Architectural editorial frame that renders high-resolution photography when
 * `brief.imageSrc` is supplied, or holds an aspect-locked photography brief
 * until country-specific photography is added.
 */
export function VisualFrame({
  brief,
  className,
  aspectClassName,
  compact = false,
  sheen = false,
  children,
}: VisualFrameProps) {
  const tone = brief.tone ?? "ivory";
  const isDark = tone === "dark";

  if (brief.imageSrc) {
    return (
      <div
        className={cn(
          "group relative overflow-hidden border border-soft-silver bg-ivory transition-colors duration-500",
          aspectClassName,
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath(brief.imageSrc)}
          alt={brief.imageAlt || brief.slot}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        {/* Subtle warm editorial tint and bottom readability vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-navy/35 via-transparent to-white/10"
        />

        {sheen && (
          <div
            aria-hidden="true"
            className="ev-golden-sweep pointer-events-none absolute -top-1/2 -left-1/3 h-[210%] w-[36%] bg-gradient-to-r from-transparent via-[#E4C47C]/22 to-transparent blur-xl"
          />
        )}

        {/* Delicate corner registration accents */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l border-white/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r border-white/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l border-white/75"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r border-b border-white/75"
        />

        {children}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden border transition-colors duration-500",
        isDark
          ? "ev-frame-blueprint-dark border-champagne-gold/25 text-white"
          : tone === "pearl"
            ? "ev-frame-blueprint-cool border-soft-silver text-royal-navy"
            : "ev-frame-blueprint border-soft-silver text-royal-navy",
        aspectClassName,
        className
      )}
      role="img"
      aria-label={`${brief.slot}: ${brief.description}`}
    >
      {/* Subtle architectural corner registration marks */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-3.5 left-3.5 h-3.5 w-3.5 border-t border-l transition-colors duration-500",
          isDark
            ? "border-soft-gold/55"
            : "border-champagne-gold/75 group-hover:border-champagne-gold"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute top-3.5 right-3.5 h-3.5 w-3.5 border-t border-r transition-colors duration-500",
          isDark
            ? "border-soft-gold/55"
            : "border-champagne-gold/75 group-hover:border-champagne-gold"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-3.5 left-3.5 h-3.5 w-3.5 border-b border-l transition-colors duration-500",
          isDark
            ? "border-soft-gold/55"
            : "border-champagne-gold/75 group-hover:border-champagne-gold"
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute right-3.5 bottom-3.5 h-3.5 w-3.5 border-r border-b transition-colors duration-500",
          isDark
            ? "border-soft-gold/55"
            : "border-champagne-gold/75 group-hover:border-champagne-gold"
        )}
      />

      {/* Ambient radial lighting wash */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          isDark
            ? "bg-[radial-gradient(ellipse_at_72%_28%,rgba(228,196,124,0.22),transparent_58%)]"
            : "bg-[radial-gradient(ellipse_at_75%_22%,rgba(228,196,124,0.2),transparent_62%)]"
        )}
      />

      {/* Optional moving champagne light sweep */}
      {sheen && (
        <div
          aria-hidden="true"
          className="ev-golden-sweep pointer-events-none absolute -top-1/2 -left-1/3 h-[210%] w-[36%] bg-gradient-to-r from-transparent via-[#E4C47C]/26 to-transparent blur-xl"
        />
      )}

      {children}

      {/* Editorial photography placeholder specification */}
      <div
        className={cn(
          "relative z-10 flex h-full w-full flex-col justify-between",
          compact ? "p-5" : "p-6 sm:p-8"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <span
            className={cn(
              "inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase",
              isDark ? "text-soft-gold/85" : "text-royal-navy/65"
            )}
          >
            <ImageIcon
              className={cn(
                "h-3.5 w-3.5 shrink-0",
                isDark ? "text-soft-gold" : "text-champagne-gold"
              )}
              strokeWidth={1.6}
            />
            {brief.slot}
          </span>
          <span
            className={cn(
              "hidden shrink-0 border px-2.5 py-0.5 text-[10px] tracking-[0.08em] uppercase sm:inline-block",
              isDark
                ? "border-soft-gold/30 text-soft-gold/80"
                : "border-soft-silver bg-white/70 text-slate-grey"
            )}
          >
            {brief.aspect}
          </span>
        </div>

        <div className={cn("mt-auto max-w-[34rem] pt-6", compact && "pt-4")}>
          <p
            className={cn(
              "font-serif text-[1.05rem] leading-[1.45] italic sm:text-[1.15rem]",
              compact && "text-[0.95rem] leading-[1.4]",
              isDark ? "text-white/88" : "text-royal-navy/82"
            )}
          >
            “{brief.description}”
          </p>
          <div
            className={cn(
              "mt-3 flex flex-col gap-0.5 text-[11px]",
              isDark ? "text-white/55" : "text-slate-grey"
            )}
          >
            <span>Light: {brief.lighting}</span>
            <span className="font-mono text-[10.5px] opacity-80 break-all">
              {brief.filename}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

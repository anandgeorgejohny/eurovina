"use client";

import Link from "next/link";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Compass,
  Globe,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { assetPath, SITE } from "@/lib/site";
import { FEATURED_DESTINATIONS } from "@/data/destinations";
import { cn } from "@/lib/cn";

export function Footer() {
  const year = new Date().getFullYear();
  const [sapphireMode, setSapphireMode] = useState(false);
  const [email, setEmail] = useState("");
  const [subError, setSubError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setSubError("");
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setSubError("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative overflow-hidden bg-gradient-to-b from-[#040A18] via-[#061026] to-[#08142E] pt-12 pb-8 text-white sm:pt-16 sm:pb-10">
        {/* Ambient radial glows peeking through translucent glass layers */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute top-12 -left-32 h-[420px] w-[520px] rounded-full bg-[#1E4B9E]/25 blur-[110px]" />
          <div className="absolute top-6 right-[-80px] h-[380px] w-[480px] rounded-full bg-[#D9B55C]/14 blur-[110px]" />
          <div className="absolute bottom-[-60px] left-1/3 h-[260px] w-[420px] rounded-full bg-[#163675]/30 blur-[100px]" />
        </motion.div>

        <div className="ev-container relative z-10">
          {/* Wavy Liquid-Glass Main Container */}
          <motion.div
            initial={{ y: 36, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "relative overflow-hidden rounded-[32px] border transition-colors duration-500 backdrop-blur-2xl",
              sapphireMode
                ? "border-sky-200/25 bg-[#122A55]/68 shadow-[0_32px_90px_-28px_rgba(4,12,30,0.75),inset_0_1px_0_rgba(255,255,255,0.22)]"
                : "border-white/15 bg-[#091633]/70 shadow-[0_32px_90px_-28px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]"
            )}
          >
            {/* Signature Undulating SVG Wave Crest Along Top Edge */}
            <div className="pointer-events-none relative w-full overflow-hidden" aria-hidden="true">
              <svg
                viewBox="0 0 1440 54"
                preserveAspectRatio="none"
                className="block h-10 w-full sm:h-12"
              >
                <defs>
                  <linearGradient id="evWaveCrest" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
                    <stop offset="50%" stopColor="rgba(217,181,92,0.42)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.14)" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,26 C220,54 420,4 720,26 C1020,48 1220,6 1440,26 L1440,0 L0,0 Z"
                  fill="rgba(255,255,255,0.04)"
                />
                <path
                  d="M0,26 C220,54 420,4 720,26 C1020,48 1220,6 1440,26"
                  fill="none"
                  stroke="url(#evWaveCrest)"
                  strokeWidth="1.4"
                />
              </svg>
            </div>

            <div className="px-6 pt-4 pb-6 sm:px-10 sm:pt-6 lg:px-12">
              {/* Upper Row: Asymmetric 2-Column Layout */}
              <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-12">
                {/* Left Column: Brand & Route Updates Pill */}
                <motion.div
                  initial={{ y: 14, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="max-w-md"
                >
                  <Link
                    href="/"
                    className="inline-block"
                    aria-label="Eurovian Migration"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={assetPath("/images/brand/logo-horizontal.png")}
                      srcSet={`${assetPath("/images/brand/logo-horizontal.png")} 1x, ${assetPath("/images/brand/logo-horizontal-2x.png")} 2x`}
                      alt="Eurovian Migration"
                      className="h-10 w-auto object-contain sm:h-11"
                    />
                  </Link>

                  <p className="mt-5 font-serif text-[1.25rem] italic text-[#D9B55C]">
                    {SITE.tagline}
                  </p>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-200/80">
                    Personalised European work permit and visa guidance for UAE
                    residents, built on verified routes and clear, human-centred
                    advice.
                  </p>

                  {/* Vertix-Style Email Updates Pill */}
                  <form
                    onSubmit={handleSubscribe}
                    noValidate
                    className="mt-6"
                    aria-label="Route updates signup"
                  >
                    <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#050C1C]/72 p-1.5 pl-4 transition-shadow focus-within:border-[#D9B55C]/60 focus-within:ring-1 focus-within:ring-[#D9B55C]/50">
                      <input
                        type="email"
                        value={email}
                        disabled={subscribed}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (subError) setSubError("");
                        }}
                        placeholder="you@email.com"
                        aria-label="Email address for route updates"
                        className="min-w-0 flex-1 bg-transparent text-[15px] text-white placeholder:text-slate-400 outline-none disabled:opacity-70"
                      />
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="submit"
                        disabled={subscribed}
                        className={cn(
                          "inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-5 font-sans text-sm font-semibold transition-colors",
                          subscribed
                            ? "bg-emerald-400/90 text-[#051126]"
                            : "bg-[#D9B55C] text-[#08142E] hover:bg-[#E8CA7A]"
                        )}
                      >
                        {subscribed ? (
                          <>
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                            <span>Noted</span>
                          </>
                        ) : (
                          <span>Subscribe</span>
                        )}
                      </motion.button>
                    </div>
                    {subError ? (
                      <p role="alert" className="mt-2 pl-2 text-xs text-amber-300">
                        {subError}
                      </p>
                    ) : (
                      <p className="mt-2 pl-2 text-xs text-slate-300/75">
                        {subscribed
                          ? "Thank you — to receive tailored route guidance directly, use our consultation form."
                          : "Verified route updates. Unsubscribe anytime."}
                      </p>
                    )}
                  </form>
                </motion.div>

                {/* Right Column: Inner Frosted-Glass Link Panel */}
                <motion.div
                  initial={{ y: 16, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: 0.14 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl sm:p-8"
                >
                  <div className="grid gap-8 sm:grid-cols-3">
                    {/* Consultancy Column */}
                    <div>
                      <h3 className="font-sans text-[11px] font-bold tracking-[0.18em] text-[#D9B55C] uppercase">
                        Consultancy
                      </h3>
                      <ul className="mt-5 space-y-3 text-sm text-slate-200/85">
                        {[
                          { label: "Home", href: "/" },
                          { label: "Services", href: "/services" },
                          { label: "Schengen Visas", href: "/services/schengen-visa" },
                          { label: "Destinations", href: "/destinations" },
                          { label: "About Us", href: "/about" },
                          { label: "Contact", href: "/contact" },
                        ].map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                            >
                              <span>{item.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Routes Column */}
                    <div>
                      <h3 className="font-sans text-[11px] font-bold tracking-[0.18em] text-[#D9B55C] uppercase">
                        Key Routes
                      </h3>
                      <ul className="mt-5 space-y-3 text-sm text-slate-200/85">
                        {FEATURED_DESTINATIONS.map((dest) => (
                          <li key={dest.slug}>
                            <Link
                              href={`/destinations/${dest.slug}`}
                              className="inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                            >
                              <span>{dest.name}</span>
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href="/destinations"
                            className="group inline-flex items-center gap-1 font-medium text-[#D9B55C] transition-colors hover:text-white"
                          >
                            <span>All 21 supported destinations</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* Enquiries Column */}
                    <div>
                      <h3 className="font-sans text-[11px] font-bold tracking-[0.18em] text-[#D9B55C] uppercase">
                        Enquiries
                      </h3>
                      <div className="mt-5 space-y-3 text-sm text-slate-200/85">
                        {SITE.contact.email && (
                          <p>
                            <a
                              href={`mailto:${SITE.contact.email}`}
                              className="transition-colors hover:text-[#D9B55C]"
                            >
                              {SITE.contact.email}
                            </a>
                          </p>
                        )}
                        {SITE.contact.phone && (
                          <p>
                            <a
                              href={`tel:${SITE.contact.phone.replace(/\s+/g, "")}`}
                              className="transition-colors hover:text-[#D9B55C]"
                            >
                              {SITE.contact.phone}
                            </a>
                          </p>
                        )}
                        {SITE.contact.address && (
                          <p className="leading-relaxed text-slate-300/80">
                            {SITE.contact.address}
                          </p>
                        )}
                        <div className="pt-0.5">
                          <Link
                            href="/contact#consultation-form"
                            className="group inline-flex items-center gap-1.5 border-b border-[#D9B55C]/65 pb-1 text-sm font-semibold text-[#D9B55C] transition-colors hover:border-white hover:text-white"
                          >
                            <span>Book a consultation</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </div>

                        <div className="mt-4 space-y-1.5 rounded-xl border border-white/10 bg-[#040A18]/45 p-3.5 text-xs text-slate-300/85">
                          <p className="font-semibold text-white">
                            UAE Residents Focus
                          </p>
                          <p>
                            {SITE.contact.hours || "Written advisory · Clear scope before engagement"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Metadata & Compliance Row */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-12 border-t border-white/10 pt-7"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  {/* Left: Copyright + Status Dot */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-slate-300/85">
                    <p>
                      © {year} {SITE.name}. All rights reserved.
                    </p>
                    <span
                      aria-hidden="true"
                      className="hidden h-3 w-px bg-white/20 sm:inline-block"
                    />
                    <span className="inline-flex items-center gap-2 text-xs text-slate-200/85">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)] motion-safe:animate-pulse"
                      />
                      <span>Private consultancy · Online</span>
                    </span>
                  </div>

                  {/* Right: Frosted Quick-Links & Glass Mode Pill + Legal Links */}
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] p-1 backdrop-blur-md">
                      {[
                        { label: "Destinations", href: "/destinations", icon: Globe },
                        { label: "Services", href: "/services", icon: Compass },
                        { label: "About", href: "/about", icon: ShieldCheck },
                        { label: "Contact", href: "/contact#consultation-form", icon: Mail },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            aria-label={item.label}
                            title={item.label}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200/85 transition-all hover:bg-white/12 hover:text-[#D9B55C]"
                          >
                            <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                          </Link>
                        );
                      })}

                      <span
                        aria-hidden="true"
                        className="mx-1 h-4 w-px bg-white/15"
                      />

                      {/* Midnight / Sapphire Frost Glass Toggle */}
                      <button
                        type="button"
                        onClick={() => setSapphireMode((prev) => !prev)}
                        aria-label={
                          sapphireMode
                            ? "Switch to Midnight Glass footer theme"
                            : "Switch to Sapphire Frost footer theme"
                        }
                        aria-pressed={sapphireMode}
                        className="relative flex h-8 w-14 cursor-pointer items-center rounded-full bg-[#040A18]/65 p-1 transition-colors"
                      >
                        <motion.span
                          layout
                          transition={{ type: "spring", stiffness: 420, damping: 28 }}
                          className={cn(
                            "flex h-6 w-6 items-center justify-center rounded-full",
                            sapphireMode
                              ? "ml-auto bg-[#D9B55C] text-[#08142E]"
                              : "bg-white/20 text-white"
                          )}
                        >
                          {sapphireMode ? (
                            <Sun className="h-3.5 w-3.5" />
                          ) : (
                            <Moon className="h-3.5 w-3.5" />
                          )}
                        </motion.span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-5 text-[13px] text-slate-300/85">
                      <Link
                        href="/privacy-policy"
                        className="transition-colors hover:text-[#D9B55C]"
                      >
                        Privacy Policy
                      </Link>
                      <Link
                        href="/terms-conditions"
                        className="transition-colors hover:text-[#D9B55C]"
                      >
                        Terms &amp; Conditions
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Regulatory Disclaimer */}
                <p className="mt-5 max-w-4xl text-[11.5px] leading-relaxed text-slate-400/85">
                  {SITE.disclaimer}
                </p>
              </motion.div>
            </div>

            {/* Giant Refractive Bottom Glass Wordmark */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="pointer-events-none relative -mb-[0.18em] flex select-none justify-center overflow-hidden pt-4"
            >
              <span className="ev-wordmark-glass font-sans text-[clamp(4.4rem,16vw,13.5rem)] font-extrabold leading-[0.82] tracking-[-0.045em]">
                Eurovian
              </span>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </MotionConfig>
  );
}

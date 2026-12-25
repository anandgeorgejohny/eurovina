"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileSearch,
  Menu,
  X,
} from "lucide-react";
import { assetPath, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

const SERVICE_MENU = [
  {
    label: "Employer-Backed Work Permits",
    sub: "10 operational employer tie-up hubs",
    href: "/services/unskilled-work-permits",
  },
  {
    label: "Skilled Worker & EU Blue Card",
    sub: "12 European skilled hubs",
    href: "/services/skilled-worker-programs",
  },
  {
    label: "Schengen Visit & Tourist Visas",
    sub: "29 Schengen member states",
    href: "/services/schengen-visa",
  },
  {
    label: "Student Visas & Admissions",
    sub: "European universities & D-visa",
    href: "/services/student-visas-and-admissions",
  },
  {
    label: "Employment Visa & Post-Permit",
    sub: "Embassy filing & arrival support",
    href: "/services/employment-visa-assistance",
  },
  {
    label: "Advisory & Refusal Consultation",
    sub: "Case diagnostics & family routes",
    href: "/services/other-visa-consultation",
  },
];

const DESTINATION_MENU = [
  {
    group: "Employer Tie-Up Hubs (10)",
    items: [
      { label: "Malta", href: "/destinations/malta" },
      { label: "Portugal", href: "/destinations/portugal" },
      { label: "Poland", href: "/destinations/poland" },
      { label: "Hungary", href: "/destinations/hungary" },
      { label: "Serbia", href: "/destinations/serbia" },
      { label: "Croatia", href: "/destinations/croatia" },
      { label: "Romania", href: "/destinations/romania" },
      { label: "Bulgaria", href: "/destinations/bulgaria" },
      { label: "Slovakia", href: "/destinations/slovakia" },
      { label: "Lithuania", href: "/destinations/lithuania" },
    ],
  },
  {
    group: "Skilled Worker Programs (12)",
    items: [
      { label: "Germany", href: "/destinations/germany" },
      { label: "Netherlands", href: "/destinations/netherlands" },
      { label: "Denmark", href: "/destinations/denmark" },
      { label: "Austria", href: "/destinations/austria" },
      { label: "France", href: "/destinations/france" },
      { label: "Spain", href: "/destinations/spain" },
      { label: "Estonia", href: "/destinations/estonia" },
      { label: "Czech Republic", href: "/destinations/czechia" },
      { label: "Belgium", href: "/destinations/belgium" },
      { label: "Finland", href: "/destinations/finland" },
      { label: "Sweden", href: "/destinations/sweden" },
      { label: "Portugal (D3 / Blue Card)", href: "/destinations/portugal" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "destinations" | null>(
    null
  );
  const [mobileExpanded, setMobileExpanded] = useState<
    "services" | "destinations" | null
  >(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const linkClass = (active: boolean) =>
    cn(
      "relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 font-sans text-[13.5px] font-medium transition-colors",
      active ? "text-white font-semibold" : "text-white/75 hover:text-white"
    );

  return (
    <MotionConfig reducedMotion="user">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5">
        {/* Single Floating Rounded Pill Bar — Logo Background Color (#061747) */}
        <div
          ref={wrapRef}
          className={cn(
            "pointer-events-auto relative mx-auto flex h-[58px] max-w-[1320px] items-center justify-between gap-4 rounded-full border border-white/12 bg-[#061747] pr-2.5 pl-4 backdrop-blur-xl transition-shadow duration-300 sm:pl-6",
            scrolled
              ? "bg-[#061747]/96 shadow-[0_18px_42px_-12px_rgba(6,23,71,0.65)]"
              : "bg-[#061747]/95 shadow-[0_12px_32px_-10px_rgba(6,23,71,0.5)]"
          )}
        >
          {/* Left: Eurovian Migration Logo directly on matching #061747 bar */}
          <Link
            href="/"
            aria-label="Eurovian Migration — Home"
            className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B55C]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/brand/logo-horizontal.png")}
              srcSet={`${assetPath("/images/brand/logo-horizontal.png")} 1x, ${assetPath("/images/brand/logo-horizontal-2x.png")} 2x`}
              alt="Eurovian Migration"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </Link>

          {/* Center: Clean Minimal Links with Subtle Chevrons */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setOpenMenu(null)}
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={linkClass(pathname === "/")}
            >
              <span>Home</span>
              {pathname === "/" && (
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] rounded-full bg-[#D9B55C]"
                />
              )}
            </Link>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("destinations")}
            >
              <button
                type="button"
                aria-expanded={openMenu === "destinations"}
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "destinations" ? null : "destinations"
                  )
                }
                className={cn(
                  linkClass(pathname.startsWith("/destinations")),
                  "cursor-pointer"
                )}
              >
                <span>Destinations</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 opacity-75 transition-transform duration-200",
                    openMenu === "destinations" && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {openMenu === "destinations" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.99 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-full left-1/2 mt-3.5 w-[560px] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#061747]/98 p-6 text-white shadow-[0_24px_60px_-20px_rgba(3,10,24,0.75)] backdrop-blur-xl"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      {DESTINATION_MENU.map((group) => (
                        <div key={group.group}>
                          <p className="mb-3 border-b border-white/12 pb-2 text-[11px] font-bold tracking-[0.12em] text-[#D9B55C] uppercase">
                            {group.group}
                          </p>
                          <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                            {group.items.map((item) => (
                              <li key={`${group.group}-${item.label}`}>
                                <Link
                                  href={item.href}
                                  onClick={() => setOpenMenu(null)}
                                  className="block rounded-lg px-2 py-1.5 text-[13px] font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-4">
                      <span className="text-xs text-white/65">
                        All 21 supported European corridors
                      </span>
                      <Link
                        href="/destinations"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D9B55C] hover:text-white"
                      >
                        <span>View comparison directory</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                className={cn(
                  linkClass(pathname.startsWith("/services")),
                  "cursor-pointer"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 opacity-75 transition-transform duration-200",
                    openMenu === "services" && "rotate-180"
                  )}
                />
              </button>

              <AnimatePresence>
                {openMenu === "services" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.99 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-full left-1/2 mt-3.5 w-[440px] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#061747]/98 p-4 text-white shadow-[0_24px_60px_-20px_rgba(3,10,24,0.75)] backdrop-blur-xl"
                  >
                    <div className="space-y-1">
                      {SERVICE_MENU.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/10"
                        >
                          <div>
                            <span className="block font-sans text-[13.5px] font-semibold text-white group-hover:text-[#D9B55C]">
                              {item.label}
                            </span>
                            <span className="block text-[12px] text-white/65">
                              {item.sub}
                            </span>
                          </div>
                          <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#D9B55C]" />
                        </Link>
                      ))}
                    </div>
                    <div className="mt-3 border-t border-white/12 px-3 pt-3">
                      <Link
                        href="/services"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#D9B55C] hover:text-white"
                      >
                        <span>View all services overview</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              aria-current={pathname.startsWith("/about") ? "page" : undefined}
              className={linkClass(pathname.startsWith("/about"))}
            >
              <span>About</span>
              {pathname.startsWith("/about") && (
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] rounded-full bg-[#D9B55C]"
                />
              )}
            </Link>

            <Link
              href="/contact"
              aria-current={pathname.startsWith("/contact") ? "page" : undefined}
              className={linkClass(pathname.startsWith("/contact"))}
            >
              <span>Contact</span>
              {pathname.startsWith("/contact") && (
                <span
                  aria-hidden="true"
                  className="absolute right-3.5 bottom-1 left-3.5 h-[1.5px] rounded-full bg-[#D9B55C]"
                />
              )}
            </Link>
          </nav>

          {/* Right: Track Status Icon Button + Crisp White Pill CTA (matching screenshot) */}
          <div className="flex items-center gap-2">
            <Link
              href="/track-status"
              aria-label="Track Application Status"
              title="Track Application Status"
              className={cn(
                "hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#D9B55C] hover:bg-white/10 hover:text-white sm:inline-flex",
                pathname.startsWith("/track-status") &&
                  "border-[#D9B55C] bg-white/12 text-[#D9B55C]"
              )}
            >
              <FileSearch className="h-4 w-4" strokeWidth={2} />
            </Link>

            <Link
              href="/contact#consultation-form"
              className="group hidden h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-5 font-sans text-[13.5px] font-semibold text-[#061747] shadow-sm transition-all hover:bg-[#FAF4E6] sm:inline-flex"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.2} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#D9B55C] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Dark Navy Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-[#030A18]/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-[78px] max-h-[calc(100svh-96px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#061747]/98 p-5 text-white shadow-[0_24px_60px_-20px_rgba(3,10,24,0.8)] backdrop-blur-xl"
            >
              <div className="flex flex-col divide-y divide-white/10">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 font-sans text-base font-semibold text-white"
                >
                  Home
                </Link>

                {/* Mobile Services Accordion */}
                <div className="py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === "services" ? null : "services"
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between font-sans text-base font-semibold text-white"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#D9B55C] transition-transform",
                        mobileExpanded === "services" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileExpanded === "services" && (
                    <ul className="mt-2.5 space-y-1 pl-2">
                      {SERVICE_MENU.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2 py-2 text-sm font-medium text-white/85 hover:bg-white/10"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Mobile Destinations Accordion */}
                <div className="py-3">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded((prev) =>
                        prev === "destinations" ? null : "destinations"
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between font-sans text-base font-semibold text-white"
                  >
                    <span>Destinations</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#D9B55C] transition-transform",
                        mobileExpanded === "destinations" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileExpanded === "destinations" && (
                    <div className="mt-2.5 space-y-3 pl-2">
                      <Link
                        href="/destinations"
                        onClick={() => setMobileOpen(false)}
                        className="block text-xs font-bold tracking-wider text-[#D9B55C] uppercase"
                      >
                        View all 21 countries →
                      </Link>
                      {DESTINATION_MENU.map((group) => (
                        <div key={group.group}>
                          <p className="mb-1 text-[11px] font-semibold text-white/60 uppercase">
                            {group.group}
                          </p>
                          <div className="grid grid-cols-2 gap-1">
                            {group.items.map((item) => (
                              <Link
                                key={`${group.group}-${item.label}`}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded px-2 py-1 text-sm text-white/85 hover:bg-white/10"
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/track-status"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3.5 font-sans text-base font-semibold text-white"
                >
                  <FileSearch className="h-4 w-4 text-[#D9B55C]" />
                  <span>Track Status</span>
                </Link>

                {SITE.navLinks
                  .filter((l) => l.href === "/about" || l.href === "/contact")
                  .map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-3.5 font-sans text-base font-semibold text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
              </div>

              <div className="mt-5">
                <Link
                  href="/contact#consultation-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-[#061747]"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

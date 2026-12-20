"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { assetPath, SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

const SERVICE_MENU = [
  {
    label: "Unskilled Work Permits",
    sub: "10 direct employer tie-up countries",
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
    group: "Unskilled Employer Hubs (10)",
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
  const navWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
      if (
        navWrapRef.current &&
        !navWrapRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        {/* CONSTANT SIZE ON SCROLL — strictly same max-width, padding, height, and logo size */}
        <div
          ref={navWrapRef}
          className={cn(
            "pointer-events-auto relative mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 rounded-full px-5 transition-[background,border-color,box-shadow] duration-300 sm:px-7",
            scrolled ? "ev-liquid-glass-scrolled" : "ev-liquid-glass"
          )}
        >
          {/* Left: Unmodified Original Eurovian Migration Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-full bg-royal-navy px-4 py-2 transition-colors duration-200 hover:bg-midnight-navy focus-visible:rounded-full"
            aria-label="Eurovian Migration — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/brand/logo-horizontal.png")}
              srcSet={`${assetPath("/images/brand/logo-horizontal.png")} 1x, ${assetPath("/images/brand/logo-horizontal-2x.png")} 2x`}
              alt="Eurovian Migration"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </Link>

          {/* Centre: High-contrast Desktop Nav with Dropdowns */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 font-sans text-[14px] font-semibold transition-colors",
                pathname === "/"
                  ? "text-[#061747]"
                  : "text-[#111C33] hover:text-[#061747]"
              )}
            >
              Home
              {pathname === "/" && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-champagne-gold"
                />
              )}
            </Link>

            {/* Destinations Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("destinations")}
              onMouseLeave={() => setOpenMenu(null)}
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
                  "relative inline-flex items-center gap-1 rounded-full px-4 py-2 font-sans text-[14px] font-semibold transition-colors",
                  pathname.startsWith("/destinations")
                    ? "text-[#061747]"
                    : "text-[#111C33] hover:text-[#061747]"
                )}
              >
                <span>Destinations</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    openMenu === "destinations" && "rotate-180"
                  )}
                />
                {pathname.startsWith("/destinations") && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-champagne-gold"
                  />
                )}
              </button>

              {openMenu === "destinations" && (
                <div className="ev-liquid-dropdown absolute top-full left-1/2 mt-3 w-[560px] -translate-x-1/2 rounded-2xl p-6">
                  <div className="grid grid-cols-2 gap-6">
                    {DESTINATION_MENU.map((group) => (
                      <div key={group.group}>
                        <p className="mb-3 border-b border-soft-silver pb-2 text-[11px] font-bold tracking-[0.12em] text-[#6E4F12] uppercase">
                          {group.group}
                        </p>
                        <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                          {group.items.map((item) => (
                            <li key={`${group.group}-${item.label}`}>
                              <Link
                                href={item.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-md px-2 py-1 text-[13px] font-medium text-charcoal-navy transition-colors hover:bg-ivory hover:text-royal-navy"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-soft-silver pt-4">
                    <span className="text-xs text-slate-grey">
                      All 21 supported European corridors
                    </span>
                    <Link
                      href="/destinations"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-royal-navy hover:text-[#6E4F12]"
                    >
                      <span>View comparison directory</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
              onMouseLeave={() => setOpenMenu(null)}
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
                  "relative inline-flex items-center gap-1 rounded-full px-4 py-2 font-sans text-[14px] font-semibold transition-colors",
                  pathname.startsWith("/services")
                    ? "text-[#061747]"
                    : "text-[#111C33] hover:text-[#061747]"
                )}
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    openMenu === "services" && "rotate-180"
                  )}
                />
                {pathname.startsWith("/services") && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-champagne-gold"
                  />
                )}
              </button>

              {openMenu === "services" && (
                <div className="ev-liquid-dropdown absolute top-full left-1/2 mt-3 w-[440px] -translate-x-1/2 rounded-2xl p-4">
                  <div className="space-y-1">
                    {SERVICE_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-ivory"
                      >
                        <div>
                          <span className="block font-sans text-[13.5px] font-semibold text-royal-navy">
                            {item.label}
                          </span>
                          <span className="block text-[12px] text-slate-grey">
                            {item.sub}
                          </span>
                        </div>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#6E4F12]" />
                      </Link>
                    ))}
                  </div>
                  <div className="mt-3 border-t border-soft-silver pt-3 px-3">
                    <Link
                      href="/services"
                      onClick={() => setOpenMenu(null)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-royal-navy hover:text-[#6E4F12]"
                    >
                      <span>View all services overview</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              aria-current={pathname.startsWith("/about") ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 font-sans text-[14px] font-semibold transition-colors",
                pathname.startsWith("/about")
                  ? "text-[#061747]"
                  : "text-[#111C33] hover:text-[#061747]"
              )}
            >
              About
              {pathname.startsWith("/about") && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-champagne-gold"
                />
              )}
            </Link>

            <Link
              href="/contact"
              aria-current={pathname.startsWith("/contact") ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2 font-sans text-[14px] font-semibold transition-colors",
                pathname.startsWith("/contact")
                  ? "text-[#061747]"
                  : "text-[#111C33] hover:text-[#061747]"
              )}
            >
              Contact
              {pathname.startsWith("/contact") && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-champagne-gold"
                />
              )}
            </Link>
          </nav>

          {/* Right: Fixed-size Gold CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/contact#consultation-form"
              className="ev-btn-gold hidden whitespace-nowrap px-5 py-2.5 text-[13.5px] sm:inline-flex"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-royal-navy/20 bg-white/90 text-royal-navy transition-colors hover:border-champagne-gold lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={2} />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer with Accordion Dropdowns */}
      <div
        className={cn(
          "fixed inset-0 z-40 transition-all duration-300 lg:hidden",
          mobileOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-midnight-navy/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={cn(
            "ev-liquid-dropdown absolute inset-x-3 top-[86px] max-h-[calc(100svh-104px)] overflow-y-auto rounded-3xl p-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            mobileOpen ? "translate-y-0" : "-translate-y-4"
          )}
        >
          <div className="flex flex-col divide-y divide-soft-silver">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 font-sans text-base font-semibold text-royal-navy"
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
                className="flex w-full items-center justify-between font-sans text-base font-semibold text-royal-navy"
              >
                <span>Services</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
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
                        className="block rounded-lg px-2 py-2 text-sm font-medium text-charcoal-navy hover:bg-ivory"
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
                className="flex w-full items-center justify-between font-sans text-base font-semibold text-royal-navy"
              >
                <span>Destinations</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 transition-transform",
                    mobileExpanded === "destinations" && "rotate-180"
                  )}
                />
              </button>
              {mobileExpanded === "destinations" && (
                <div className="mt-2.5 space-y-3 pl-2">
                  <Link
                    href="/destinations"
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs font-bold text-[#6E4F12] uppercase"
                  >
                    View all 21 countries →
                  </Link>
                  {DESTINATION_MENU.map((group) => (
                    <div key={group.group}>
                      <p className="mb-1 text-[11px] font-semibold text-slate-grey uppercase">
                        {group.group}
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {group.items.map((item) => (
                          <Link
                            key={`${group.group}-${item.label}`}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded px-2 py-1 text-sm text-charcoal-navy hover:bg-ivory"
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

            {SITE.navLinks
              .filter((l) => l.href === "/about" || l.href === "/contact")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 font-sans text-base font-semibold text-royal-navy"
                >
                  {item.label}
                </Link>
              ))}
          </div>

          <div className="mt-5">
            <Link
              href="/contact#consultation-form"
              onClick={() => setMobileOpen(false)}
              className="ev-btn-gold w-full py-3.5 text-sm"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}

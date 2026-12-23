"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
} from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  FileSearch,
  Globe,
  Home,
  Mail,
  Menu,
  ShieldCheck,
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

type TabId = "home" | "destinations" | "services" | "track" | "about" | "contact";

const NAV_TABS: {
  id: TabId;
  label: string;
  href: string;
  icon: typeof Home;
  hasDropdown?: "destinations" | "services";
}[] = [
  { id: "home", label: "Home", href: "/", icon: Home },
  {
    id: "destinations",
    label: "Destinations",
    href: "/destinations",
    icon: Globe,
    hasDropdown: "destinations",
  },
  {
    id: "services",
    label: "Services",
    href: "/services",
    icon: Briefcase,
    hasDropdown: "services",
  },
  { id: "track", label: "Track Status", href: "/track-status", icon: FileSearch },
  { id: "about", label: "About", href: "/about", icon: ShieldCheck },
  { id: "contact", label: "Contact", href: "/contact", icon: Mail },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "destinations" | null>(
    null
  );
  const [hoveredTab, setHoveredTab] = useState<TabId | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<
    "services" | "destinations" | null
  >(null);
  const navWrapRef = useRef<HTMLDivElement>(null);

  const activeTab: TabId = pathname.startsWith("/destinations")
    ? "destinations"
    : pathname.startsWith("/services")
      ? "services"
      : pathname.startsWith("/track-status")
        ? "track"
        : pathname.startsWith("/about")
          ? "about"
          : pathname.startsWith("/contact")
            ? "contact"
            : "home";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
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

  return (
    <MotionConfig reducedMotion="user">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <motion.div
          ref={navWrapRef}
          initial={{ y: -14, opacity: 0 }}
          animate={{
            y: 0,
            opacity: 1,
            scale: scrolled ? 0.975 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative mx-auto flex max-w-[1320px] items-center justify-between gap-3"
        >
          {/* Left Anchor: Dark-Navy Glass Logo Pill */}
          <Link
            href="/"
            className={cn(
              "flex h-[54px] shrink-0 items-center rounded-full border px-4 backdrop-blur-xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B55C] sm:px-5",
              scrolled
                ? "border-[#D9B55C]/35 bg-[#08142E]/92 shadow-[0_14px_34px_-12px_rgba(3,10,24,0.55)]"
                : "border-[#D9B55C]/25 bg-[#0B1B3D]/85 shadow-[0_12px_28px_-12px_rgba(3,10,24,0.45)]"
            )}
            aria-label="Eurovian Migration — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/brand/logo-horizontal.png")}
              srcSet={`${assetPath("/images/brand/logo-horizontal.png")} 1x, ${assetPath("/images/brand/logo-horizontal-2x.png")} 2x`}
              alt="Eurovian Migration"
              className="h-7 w-auto object-contain sm:h-[30px]"
            />
          </Link>

          {/* Center Anchor: Expandable Glass Pill Dock */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "relative hidden h-[54px] items-center gap-1 rounded-full border p-1.5 backdrop-blur-2xl transition-all duration-300 lg:flex",
              scrolled
                ? "border-[#D9B55C]/25 bg-[#08142E]/90 shadow-[0_16px_42px_-12px_rgba(3,10,24,0.6),inset_0_1px_0_rgba(255,255,255,0.12)]"
                : "border-white/15 bg-[#08142E]/78 shadow-[0_12px_40px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.14)]"
            )}
            onMouseLeave={() => {
              setHoveredTab(null);
              setOpenMenu(null);
            }}
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const isExpanded = isActive || hoveredTab === tab.id || openMenu === tab.hasDropdown;

              const innerContent = (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="eurovianActiveTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#D9B55C] shadow-[0_4px_16px_rgba(217,181,92,0.4)]"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 inline-flex items-center gap-2 whitespace-nowrap px-2 py-1 text-[13.5px] font-semibold transition-colors",
                      isActive
                        ? "text-[#08142E]"
                        : "text-white/85 hover:text-white"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.span
                          key={`${tab.id}-label`}
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: "auto", opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          {tab.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {tab.hasDropdown && isExpanded && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 transition-transform duration-200",
                          openMenu === tab.hasDropdown && "rotate-180"
                        )}
                      />
                    )}
                  </span>
                </>
              );

              if (tab.hasDropdown) {
                return (
                  <div
                    key={tab.id}
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredTab(tab.id);
                      setOpenMenu(tab.hasDropdown!);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={openMenu === tab.hasDropdown}
                      aria-label={tab.label}
                      onFocus={() => {
                        setHoveredTab(tab.id);
                        setOpenMenu(tab.hasDropdown!);
                      }}
                      onClick={() =>
                        setOpenMenu((prev) =>
                          prev === tab.hasDropdown ? null : tab.hasDropdown!
                        )
                      }
                      className="relative flex h-[40px] cursor-pointer items-center rounded-full px-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#D9B55C]"
                    >
                      {innerContent}
                    </button>

                    <AnimatePresence>
                      {openMenu === tab.hasDropdown && tab.hasDropdown === "destinations" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-full left-1/2 mt-4 w-[580px] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#07111A]/94 p-6 text-white shadow-[0_28px_68px_-20px_rgba(3,10,24,0.75)] backdrop-blur-2xl"
                        >
                          <div className="grid grid-cols-2 gap-6">
                            {DESTINATION_MENU.map((group) => (
                              <div key={group.group}>
                                <p className="mb-3 border-b border-white/12 pb-2 text-[11px] font-bold tracking-[0.14em] text-[#D9B55C] uppercase">
                                  {group.group}
                                </p>
                                <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
                                  {group.items.map((item) => (
                                    <li key={`${group.group}-${item.label}`}>
                                      <Link
                                        href={item.href}
                                        onClick={() => setOpenMenu(null)}
                                        className="block rounded-lg px-2 py-1.5 text-[13px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-[#D9B55C]"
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
                            <span className="text-xs text-slate-300/80">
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

                      {openMenu === tab.hasDropdown && tab.hasDropdown === "services" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute top-full left-1/2 mt-4 w-[440px] -translate-x-1/2 rounded-2xl border border-white/15 bg-[#07111A]/94 p-4 text-white shadow-[0_28px_68px_-20px_rgba(3,10,24,0.75)] backdrop-blur-2xl"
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
                                  <span className="block text-[12px] text-slate-300/80">
                                    {item.sub}
                                  </span>
                                </div>
                                <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#D9B55C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                );
              }

              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-label={tab.label}
                  onMouseEnter={() => {
                    setHoveredTab(tab.id);
                    setOpenMenu(null);
                  }}
                  onFocus={() => {
                    setHoveredTab(tab.id);
                    setOpenMenu(null);
                  }}
                  className="relative flex h-[40px] items-center rounded-full px-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#D9B55C]"
                >
                  {innerContent}
                </Link>
              );
            })}
          </nav>

          {/* Right Anchor: Warm Gold CTA Pill + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/contact#consultation-form"
              className="hidden h-[54px] items-center gap-2 whitespace-nowrap rounded-full border border-[#E8CA7A]/60 bg-gradient-to-b from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] px-6 font-sans text-[13.5px] font-bold text-[#08142E] shadow-[0_10px_28px_-10px_rgba(217,181,92,0.6),inset_0_1px_0_rgba(255,255,255,0.45)] transition-all hover:brightness-105 sm:inline-flex"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-[48px] w-[48px] items-center justify-center rounded-full border border-white/20 bg-[#08142E]/88 text-white shadow-lg backdrop-blur-xl transition-colors hover:border-[#D9B55C] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile Drawer */}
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
              className="absolute inset-0 bg-[#040A18]/65 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-3 top-[78px] max-h-[calc(100svh-96px)] overflow-y-auto rounded-3xl border border-white/15 bg-[#08142E]/96 p-5 text-white shadow-[0_28px_68px_-20px_rgba(3,10,24,0.8)] backdrop-blur-2xl"
            >
              <div className="flex flex-col divide-y divide-white/10">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3.5 font-sans text-base font-semibold text-white hover:text-[#D9B55C]"
                >
                  <Home className="h-4 w-4 text-[#D9B55C]" />
                  <span>Home</span>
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
                    className="flex w-full items-center justify-between font-sans text-base font-semibold text-white"
                  >
                    <span className="flex items-center gap-3">
                      <Briefcase className="h-4 w-4 text-[#D9B55C]" />
                      <span>Services</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#D9B55C] transition-transform",
                        mobileExpanded === "services" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileExpanded === "services" && (
                    <ul className="mt-2.5 space-y-1 pl-7">
                      {SERVICE_MENU.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-2 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-[#D9B55C]"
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
                    className="flex w-full items-center justify-between font-sans text-base font-semibold text-white"
                  >
                    <span className="flex items-center gap-3">
                      <Globe className="h-4 w-4 text-[#D9B55C]" />
                      <span>Destinations</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 text-[#D9B55C] transition-transform",
                        mobileExpanded === "destinations" && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileExpanded === "destinations" && (
                    <div className="mt-2.5 space-y-3 pl-7">
                      <Link
                        href="/destinations"
                        onClick={() => setMobileOpen(false)}
                        className="block text-xs font-bold tracking-wider text-[#D9B55C] uppercase"
                      >
                        View all 21 countries →
                      </Link>
                      {DESTINATION_MENU.map((group) => (
                        <div key={group.group}>
                          <p className="mb-1 text-[11px] font-semibold text-slate-400 uppercase">
                            {group.group}
                          </p>
                          <div className="grid grid-cols-2 gap-1">
                            {group.items.map((item) => (
                              <Link
                                key={`${group.group}-${item.label}`}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="rounded px-2 py-1 text-sm text-slate-200 hover:bg-white/10 hover:text-[#D9B55C]"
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
                  className="flex items-center gap-3 py-3.5 font-sans text-base font-semibold text-white hover:text-[#D9B55C]"
                >
                  <FileSearch className="h-4 w-4 text-[#D9B55C]" />
                  <span>Track Status</span>
                </Link>

                {SITE.navLinks
                  .filter((l) => l.href === "/about" || l.href === "/contact")
                  .map((item) => {
                    const Icon = item.href === "/about" ? ShieldCheck : Mail;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 py-3.5 font-sans text-base font-semibold text-white hover:text-[#D9B55C]"
                      >
                        <Icon className="h-4 w-4 text-[#D9B55C]" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
              </div>

              <div className="mt-5">
                <Link
                  href="/contact#consultation-form"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#E8CA7A] via-[#D9B55C] to-[#C49A3E] px-6 py-3.5 font-sans text-sm font-bold text-[#08142E]"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

/**
 * Centralized brand & verified company configuration for Eurovian Migration.
 *
 * No fabricated phone numbers, street addresses, or emails are hardcoded here.
 * Populate the NEXT_PUBLIC_* variables in `.env.local` (see `.env.example`)
 * with verified company information before deploying to production.
 */
export const SITE = {
  name: "Eurovian Migration",
  tagline: "The Art of Going Beyond",
  description:
    "Direct employer-tied European work permits across ten focus countries, skilled worker & EU Blue Card programmes, Schengen visas, and university admissions guidance from the UAE.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://eurovianmigration.com"),
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "",
    address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS?.trim() || "",
    hours: process.env.NEXT_PUBLIC_OFFICE_HOURS?.trim() || "",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Destinations", href: "/destinations" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  disclaimer:
    "Eurovian Migration is an independent private consultancy and is not affiliated with any government, embassy, consulate, or official visa application centre. We do not issue visas, work permits, or residence documents, and all immigration decisions rest solely with the relevant authorities.",
} as const;

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function assetPath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

export function hasAnyVerifiedContact(): boolean {
  const { email, phone, whatsapp, address } = SITE.contact;
  return Boolean(email || phone || whatsapp || address);
}

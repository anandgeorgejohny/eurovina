import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { assetPath, SITE } from "@/lib/site";
import { FEATURED_DESTINATIONS } from "@/data/destinations";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-midnight-navy text-white">
      {/* Subtle champagne hairline */}
      <div className="ev-gold-rule w-full opacity-75" aria-hidden="true" />

      <div className="ev-container py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1fr] lg:gap-10">
          {/* Brand Column — Original White & Gold Logo on Deep Navy */}
          <div className="max-w-sm">
            <Link href="/" className="inline-block" aria-label="Eurovian Migration">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("/images/brand/logo-horizontal.png")}
                srcSet={`${assetPath("/images/brand/logo-horizontal.png")} 1x, ${assetPath("/images/brand/logo-horizontal-2x.png")} 2x`}
                alt="Eurovian Migration"
                className="h-10 w-auto object-contain sm:h-11"
              />
            </Link>
            <p className="mt-5 font-serif text-[1.2rem] italic text-soft-gold/90">
              {SITE.tagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Personalised European work permit and visa guidance for UAE residents,
              built on verified routes and clear, human-centred advice.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-soft-gold uppercase">
              Consultancy
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li>
                <Link href="/" className="transition-colors hover:text-soft-gold">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-soft-gold"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/services/schengen-visa"
                  className="transition-colors hover:text-soft-gold"
                >
                  Schengen Visas
                </Link>
              </li>
              <li>
                <Link
                  href="/destinations"
                  className="transition-colors hover:text-soft-gold"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-soft-gold"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-soft-gold"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Destinations */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-soft-gold uppercase">
              Key Routes
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {FEATURED_DESTINATIONS.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="transition-colors hover:text-soft-gold"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/destinations"
                  className="inline-flex items-center gap-1 text-soft-gold/90 transition-colors hover:text-soft-gold"
                >
                  <span>All 21 supported destinations</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact Details (renders only configured fields) */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-soft-gold uppercase">
              Enquiries
            </h3>
            <div className="mt-5 space-y-3 text-sm text-white/75">
              {SITE.contact.email && (
                <p>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="transition-colors hover:text-soft-gold"
                  >
                    {SITE.contact.email}
                  </a>
                </p>
              )}
              {SITE.contact.phone && (
                <p>
                  <a
                    href={`tel:${SITE.contact.phone.replace(/\s+/g, "")}`}
                    className="transition-colors hover:text-soft-gold"
                  >
                    {SITE.contact.phone}
                  </a>
                </p>
              )}
              {SITE.contact.address && (
                <p className="leading-relaxed text-white/65">
                  {SITE.contact.address}
                </p>
              )}
              {SITE.contact.hours && (
                <p className="text-white/55">{SITE.contact.hours}</p>
              )}
              <div className="pt-2">
                <Link
                  href="/contact#consultation-form"
                  className="inline-flex items-center gap-2 border-b border-champagne-gold/60 pb-1 text-sm font-medium text-soft-gold transition-colors hover:border-soft-gold hover:text-white"
                >
                  <span>Book a consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-4 text-xs text-white/55 sm:flex-row sm:items-center">
            <p>© {year} {SITE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-soft-gold"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="transition-colors hover:text-soft-gold"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <p className="mt-5 max-w-4xl text-[11.5px] leading-relaxed text-white/45">
            {SITE.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}

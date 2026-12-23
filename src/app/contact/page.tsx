import type { Metadata } from "next";
import { ConsultationForm } from "@/components/ConsultationForm";
import { assetPath, SITE, hasAnyVerifiedContact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Consultation",
  description:
    "Request a private consultation with Eurovian Migration to discuss European work permit and visa pathways.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const hasContact = hasAnyVerifiedContact();

  return (
    <>
      <section className="relative overflow-hidden border-b border-soft-silver bg-white pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="ev-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-3 text-[12px] font-semibold tracking-[0.16em] text-[#7A5B20] uppercase">
              <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
              Contact
            </span>
            <h1 className="mt-4 max-w-3xl font-sans text-[clamp(2.4rem,4.6vw,4.1rem)] font-bold leading-[1.04] text-royal-navy">
              Book a consultation.
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.7] text-slate-grey">
              Tell us about your intended destination and timeline. Our advisory
              desk reviews each enquiry individually and follows up with clear
              next steps.
            </p>
          </div>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-soft-silver bg-ivory shadow-[0_24px_56px_-30px_rgba(6,23,71,0.2)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/imported/dubai-skyline-dusk.jpg")}
              alt="Dubai skyline at dusk representing UAE residents planning European migration"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-navy/35 via-transparent to-transparent"
            />
            <span className="absolute bottom-3.5 left-3.5 rounded-full border border-white/30 bg-midnight-navy/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              UAE Residents → Europe
            </span>
          </div>
        </div>
      </section>

      <section
        id="consultation-form"
        className="scroll-mt-24 bg-pearl py-20 sm:py-28"
      >
        <div className="ev-container">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div className="space-y-8">
              <div className="border border-soft-silver bg-white p-8">
                <h2 className="font-sans text-lg font-semibold text-royal-navy">
                  Direct office details
                </h2>
                {hasContact ? (
                  <div className="mt-5 space-y-4 text-sm">
                    {SITE.contact.email && (
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#7A5B20] uppercase">
                          Email
                        </span>
                        <a
                          href={`mailto:${SITE.contact.email}`}
                          className="mt-1 inline-block text-royal-navy hover:text-champagne-gold"
                        >
                          {SITE.contact.email}
                        </a>
                      </div>
                    )}
                    {SITE.contact.phone && (
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#7A5B20] uppercase">
                          Phone
                        </span>
                        <a
                          href={`tel:${SITE.contact.phone.replace(/\s+/g, "")}`}
                          className="mt-1 inline-block text-royal-navy hover:text-champagne-gold"
                        >
                          {SITE.contact.phone}
                        </a>
                      </div>
                    )}
                    {SITE.contact.whatsapp && (
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#7A5B20] uppercase">
                          WhatsApp
                        </span>
                        <a
                          href={`https://wa.me/${SITE.contact.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-block text-royal-navy hover:text-champagne-gold"
                        >
                          Message via WhatsApp
                        </a>
                      </div>
                    )}
                    {SITE.contact.address && (
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#7A5B20] uppercase">
                          Office
                        </span>
                        <p className="mt-1 leading-relaxed text-charcoal-navy/85">
                          {SITE.contact.address}
                        </p>
                      </div>
                    )}
                    {SITE.contact.hours && (
                      <div>
                        <span className="block text-[11px] font-semibold tracking-[0.12em] text-[#7A5B20] uppercase">
                          Hours
                        </span>
                        <p className="mt-1 text-slate-grey">
                          {SITE.contact.hours}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-slate-grey">
                    <p>
                      Our advisory desk handles initial enquiries in writing so
                      every applicant receives a clear, documented response
                      before any engagement begins.
                    </p>
                    <p>
                      Submit the enquiry form on this page with your preferred
                      destination and pathway. We review enquiries individually
                      and reply with realistic next steps and eligibility
                      questions.
                    </p>
                    <p className="text-sm font-medium text-royal-navy">
                      Focus: UAE residents · Other nationalities and locations
                      are assessed case by case.
                    </p>
                  </div>
                )}
              </div>

              <div className="border border-soft-silver bg-ivory p-7">
                <h3 className="font-sans text-base font-semibold text-royal-navy">
                  Document privacy notice
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-navy/85">
                  Please do not share passport scans, identity documents, or
                  sensitive financial records through this initial form. If your
                  enquiry progresses, an advisor will confirm the next step and
                  provide a secure channel for any required documents.
                </p>
              </div>
            </div>

            <div className="border border-soft-silver bg-white p-7 sm:p-12">
              <h2 className="font-sans text-2xl font-semibold text-royal-navy">
                Enquiry form
              </h2>
              <p className="mt-2 text-base text-slate-grey">
                Fields marked with * are required. Please include a short
                non-sensitive summary — do not send passport or ID numbers.
              </p>
              <div className="mt-8">
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

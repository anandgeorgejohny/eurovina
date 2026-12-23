import { ConsultationForm } from "@/components/ConsultationForm";
import { SITE } from "@/lib/site";

export function ConsultationSection() {
  return (
    <section
      id="consultation"
      className="ev-ambient-section-mist relative scroll-mt-24 overflow-hidden border-t border-soft-silver/70 py-24 sm:py-32"
    >
      <div aria-hidden="true" className="ev-grid-wash pointer-events-none absolute inset-0 opacity-60" />
      <div className="ev-container relative z-10">
        <div className="ev-glass-card grid gap-12 rounded-3xl p-7 hover:translate-y-0 sm:p-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:p-16">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
                <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
                Consultation
              </span>
              <h2 className="mt-4 font-sans text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.1] text-royal-navy">
                Begin with an honest assessment.
              </h2>
              <p className="mt-5 max-w-md text-[15.5px] leading-[1.72] text-slate-grey">
                Share the destination and pathway you are considering. Our team
                reviews every enquiry individually and responds with clear next
                steps.
              </p>
            </div>

            <div className="mt-10 space-y-3 border-t border-soft-silver pt-7 text-sm text-slate-grey">
              {SITE.contact.email && (
                <p>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-royal-navy/70 uppercase">
                    Email
                  </span>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="mt-0.5 inline-block text-royal-navy hover:text-champagne-gold"
                  >
                    {SITE.contact.email}
                  </a>
                </p>
              )}
              {SITE.contact.phone && (
                <p>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-royal-navy/70 uppercase">
                    Phone
                  </span>
                  <a
                    href={`tel:${SITE.contact.phone.replace(/\s+/g, "")}`}
                    className="mt-0.5 inline-block text-royal-navy hover:text-champagne-gold"
                  >
                    {SITE.contact.phone}
                  </a>
                </p>
              )}
              {SITE.contact.address && (
                <p>
                  <span className="block text-[11px] font-semibold tracking-[0.12em] text-royal-navy/70 uppercase">
                    Office
                  </span>
                  <span className="mt-0.5 block text-charcoal-navy">
                    {SITE.contact.address}
                  </span>
                </p>
              )}
              <p className="text-xs leading-relaxed text-slate-grey">
                Private consultancy. Initial enquiries are handled securely via
                this form—please withhold passport scans until a dedicated
                advisor opens a secure channel.
              </p>
            </div>
          </div>

          <div>
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  );
}

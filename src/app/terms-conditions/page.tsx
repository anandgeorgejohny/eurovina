import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of the Eurovian Migration website and private consultancy services.",
};

const SECTIONS = [
  {
    title: "1. Nature of services",
    body: "Eurovian Migration provides independent private consultancy services including eligibility assessments, document preparation support, official appointment guidance, and advisory services relating to European pathways. We are not a government authority, embassy, consulate, or visa application centre.",
  },
  {
    title: "2. No guarantee of outcomes",
    body: "All decisions regarding visas, work permits, and residence authorisations rest exclusively with the competent authorities. Eurovian Migration does not guarantee approvals, processing times, or specific appointment availability.",
  },
  {
    title: "3. Genuine-routes standard",
    body: "We accept engagements strictly where pathways are lawful, declarations are truthful, and sponsoring employers are verifiable. Requests involving paid job offers, fabricated employment, or misrepresentation are declined.",
  },
  {
    title: "4. Client responsibilities",
    body: "Clients agree to provide accurate information and authentic documentation, respond to reasonable requests on schedule, and pay official government or visa-centre charges directly where applicable.",
  },
  {
    title: "5. Professional fees",
    body: "Consultancy fees are stated in writing before engagement and remain separate from government, embassy, attestation, translation, and courier costs.",
  },
  {
    title: "6. Limitation of liability",
    body: "To the maximum extent permitted by law, liability arising from consultancy services is limited to the professional fees paid for the engagement in question. We are not responsible for sovereign immigration decisions or third-party processing delays.",
  },
  {
    title: "7. Contact",
    body: SITE.contact.email
      ? `Questions regarding these terms may be sent to ${SITE.contact.email}.`
      : "Questions regarding these terms may be submitted via our Contact page.",
  },
];

export default function TermsPage() {
  return (
    <section className="bg-white pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="ev-container max-w-3xl">
        <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
          <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
          Legal
        </span>
        <h1 className="mt-4 font-sans text-[clamp(2.2rem,4vw,3.4rem)] font-bold text-royal-navy">
          Terms &amp; Conditions
        </h1>
        <p className="mt-4 text-sm text-slate-grey">Effective December 2026</p>

        <div className="mt-12 space-y-10 border-t border-soft-silver pt-10">
          {SECTIONS.map((s) => (
            <div key={s.title}>
              <h2 className="font-sans text-lg font-semibold text-royal-navy">
                {s.title}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.75] text-slate-grey">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

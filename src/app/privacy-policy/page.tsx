import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Eurovian Migration collects, uses, and safeguards personal information submitted through this website.",
};

const SECTIONS = [
  {
    title: "1. Who we are",
    body: "Eurovian Migration is an independent private migration consultancy providing Europe-focused advisory, document preparation, and appointment guidance services. This policy describes how we handle personal information submitted through this website and during engagements.",
  },
  {
    title: "2. Information we collect",
    body: "When you submit a consultation enquiry, we collect your name, email address, phone or WhatsApp number, current country of residence, selected service and destination interest, and the brief message you choose to provide. Please avoid sending sensitive identity documents through initial enquiry forms.",
  },
  {
    title: "3. How we use your information",
    body: "Information is used strictly to evaluate your enquiry, respond to consultation requests, prepare applications when formally engaged, and maintain accurate case records. We never sell personal information or share it for unrelated marketing.",
  },
  {
    title: "4. Disclosure and sharing",
    body: "During a formal engagement, records are shared only with parties necessary to your authorised filing—such as embassies, consulates, government agencies, or contracted certified translators bound by confidentiality.",
  },
  {
    title: "5. Retention and security",
    body: "We apply reasonable technical and organisational safeguards to protect enquiries and case files. Initial enquiries that do not proceed to a formal engagement are retained only as long as necessary to respond and follow up, after which they are deleted. Active case records are kept for the duration of the engagement and any applicable legal obligation.",
  },
  {
    title: "6. Your rights",
    body: "You may request access to, correction of, or deletion of personal data we hold about you where retention is not required by law.",
  },
  {
    title: "7. Cookies and analytics",
    body: "This website does not deploy advertising trackers. If aggregate, privacy-respecting analytics are enabled later, this policy will be updated accordingly.",
  },
  {
    title: "8. Privacy enquiries & contact",
    body: SITE.contact.email
      ? `Privacy enquiries, access requests, or deletion requests may be sent to ${SITE.contact.email} or submitted through our Contact page enquiry form (select "Advisory & Refusal Consultation" and start your message with "Privacy Enquiry").`
      : `Privacy enquiries, access requests, or deletion requests may be submitted through our Contact page enquiry form at ${SITE.url}/contact#consultation-form — please start your message with "Privacy Enquiry" and do not attach identity scans.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="ev-container max-w-3xl">
        <span className="inline-flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A5B20] uppercase">
          <span className="h-px w-6 bg-champagne-gold" aria-hidden="true" />
          Legal
        </span>
        <h1 className="mt-4 font-sans text-[clamp(2.2rem,4vw,3.4rem)] font-bold text-royal-navy">
          Privacy Policy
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

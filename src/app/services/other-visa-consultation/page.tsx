import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Advisory & Refusal Consultation",
  description:
    "Independent European migration advisory covering refusal diagnostics, document attestation planning, family accompaniment, and alternative lawful pathways.",
  alternates: { canonical: "/services/other-visa-consultation" },
};

export default function OtherVisaConsultationPage() {
  const service = SERVICES.find((s) => s.id === "other-visa-consultation")!;

  return (
    <ServicePageTemplate
      service={service}
      eyebrowOverride="Refusal Review · Complex Cases · Route Comparison"
      headlineOverride="Get a clear review before deciding what to do next."
      introOverride="If you have received a refusal or are unsure which route fits, we can review the information you choose to share, explain the questions to resolve and outline realistic next steps."
      primaryCtaLabel="Request a review"
      faqs={[
        {
          q: "Can you review a previous Schengen or national visa refusal letter?",
          a: "Yes. We examine the refusal clauses cited by the embassy, identify weak or inconsistent documentation, and advise realistically on whether to re-apply or pursue a stronger alternative pathway.",
        },
        {
          q: "Do you advise on family reunification alongside work permits?",
          a: "Yes. We outline spouse and dependent eligibility criteria, legalised civil record requirements, and recommended filing sequences.",
        },
      ]}
    />
  );
}

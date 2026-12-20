import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Employment Visa & Post-Permit Process",
  description:
    "National D-visa filing, apostille and translation planning, official embassy appointment scheduling, and post-arrival residence registration.",
  alternates: { canonical: "/services/employment-visa-assistance" },
};

export default function EmploymentVisaPage() {
  const service = SERVICES.find((s) => s.id === "employment-visa-assistance")!;

  return (
    <ServicePageTemplate
      service={service}
      faqs={[
        {
          q: "I already have a European work permit or contract. Can you handle just the visa stage?",
          a: "Yes. We review your issued permit, coordinate attestations and certified translations, prepare your national D-visa dossier, and guide official appointment scheduling.",
        },
        {
          q: "Do you book appointments through official channels?",
          a: "Always. All appointments are scheduled strictly through authorised embassy, consulate, or official visa application centre portals in the applicant's name.",
        },
      ]}
    />
  );
}

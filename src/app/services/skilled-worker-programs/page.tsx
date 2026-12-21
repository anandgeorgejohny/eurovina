import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { SKILLED_DESTINATIONS } from "@/data/destinations";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Skilled Worker & EU Blue Card Programs",
  description:
    "Structured advisory for EU Blue Cards, Germany Opportunity Cards, Netherlands HSM, Denmark Pay Limit, Austria Red-White-Red Cards, France Talent Passport, and skilled routes across 12 European countries.",
  alternates: { canonical: "/services/skilled-worker-programs" },
};

export default function SkilledWorkerProgramsPage() {
  const service = SERVICES.find((s) => s.id === "skilled-worker-programs")!;

  return (
    <ServicePageTemplate
      service={service}
      eyebrowOverride="Skilled Worker · EU Blue Card · Country-Specific Routes"
      headlineOverride="Match your qualifications to a skilled route in Europe."
      introOverride="Compare pathways based on your occupation, qualifications, work experience, job offer and destination. We help you identify the documents and official requirements to review before preparing an application."
      primaryCtaLabel="Compare my route options"
      extraSections={[
        {
          heading: "Supported Skilled & Job-Seeker Pathways (12 Countries)",
          items: SKILLED_DESTINATIONS.map((dest) => ({
            title: dest.name,
            subtitle: dest.cityRef,
            points: dest.skilledPrograms ?? dest.pathways,
          })),
        },
      ]}
      relatedCountries={SKILLED_DESTINATIONS.map((d) => ({
        name: d.name,
        slug: d.slug,
        tag: "Skilled Hub",
      }))}
      faqs={[
        {
          q: "Can I apply for Germany's Opportunity Card or Austria's Job-Seeker Visa without an employer offer?",
          a: "Yes. Both pathways are points- or criteria-based routes designed for eligible qualified professionals to enter and seek employment in line with official rules.",
        },
        {
          q: "Do you handle degree recognition (such as ZAB/Anabin) before filing?",
          a: "Yes. We assess academic equivalency and credential recognition requirements at the start so your dossier aligns with embassy and labour-authority thresholds.",
        },
        {
          q: "Can families accompany skilled worker or EU Blue Card holders?",
          a: "Many European skilled pathways allow dependent spouse and child residence applications alongside or following principal approval, subject to national income and housing criteria.",
        },
      ]}
    />
  );
}

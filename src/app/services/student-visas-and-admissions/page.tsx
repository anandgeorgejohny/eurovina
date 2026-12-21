import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Student Visas & European University Admissions",
  description:
    "End-to-end European university admissions, offer-letter coordination, financial proof guidance, and national student visa preparation.",
  alternates: { canonical: "/services/student-visas-and-admissions" },
};

export default function StudentVisasPage() {
  const service = SERVICES.find((s) => s.id === "student-visas-and-admissions")!;

  return (
    <ServicePageTemplate
      service={service}
      eyebrowOverride="European University Admissions · Student Visa Preparation"
      headlineOverride="Plan your European study application from course choice to visa file."
      introOverride="Compare suitable programmes, understand application requirements and organise your student-visa documents. The right process depends on the institution, course, intake and destination."
      primaryCtaLabel="Discuss my study plan"
      extraSections={[
        {
          heading: "Admissions & Student Visa Roadmap",
          items: [
            {
              title: "Course & University Shortlisting",
              subtitle: "Stage 01",
              points: [
                "Accredited Bachelor's, Master's & foundation options",
                "Tuition budget and English-taught programme matching",
                "Intake calendar planning",
              ],
            },
            {
              title: "Offer Letter & Academic File",
              subtitle: "Stage 02",
              points: [
                "Statement of Purpose (SOP) & academic CV structuring",
                "Transcript, certificate & English proficiency check",
                "Conditional & unconditional offer coordination",
              ],
            },
            {
              title: "Student D-Visa & Financial Proof",
              subtitle: "Stage 03",
              points: [
                "Blocked account / sponsorship & bank statement review",
                "Health insurance, accommodation & embassy booking",
                "Biometric & visa interview preparation",
              ],
            },
          ],
        },
      ]}
      faqs={[
        {
          q: "Do you assist students from India, Pakistan, Bangladesh, Nepal, and Sri Lanka?",
          a: "Yes. We assist both UAE-resident students and international applicants from across South Asia with European admissions and student visa documentation.",
        },
        {
          q: "Can students work part-time while studying in Europe?",
          a: "Most European student residence permits allow limited part-time work hours during academic terms, subject to the exact rules of the destination country.",
        },
        {
          q: "Do you help prepare Statements of Purpose and financial documentation?",
          a: "Yes. We guide SOP structure, academic document readiness, blocked accounts, and sponsorship records to meet university and embassy expectations cleanly.",
        },
      ]}
    />
  );
}

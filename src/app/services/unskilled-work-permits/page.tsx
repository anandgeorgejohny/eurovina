import type { Metadata } from "next";
import { SERVICES } from "@/data/services";
import { UNSKILLED_DESTINATIONS } from "@/data/destinations";
import { ServicePageTemplate } from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Unskilled & Operational Work Permits",
  description:
    "Direct employer-backed European work permits across Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, and Lithuania with full visa filing support.",
  alternates: { canonical: "/services/unskilled-work-permits" },
};

export default function UnskilledWorkPermitsPage() {
  const service = SERVICES.find((s) => s.id === "unskilled-work-permits")!;

  return (
    <ServicePageTemplate
      service={service}
      eyebrowOverride="Employer-Backed Work Routes"
      headlineOverride="Explore work-permit routes linked to real employer roles."
      introOverride="For UAE residents considering operational work in Europe. Review the role, employer conditions and permit sequence before you decide whether to enquire."
      primaryCtaLabel="Check my fit for a role"
      extraSections={[
        {
          heading: "High-Demand Employer Tie-Up Sectors",
          items: [
            {
              title: "Transport & Heavy Driving",
              subtitle: "Poland · Lithuania · Hungary · Slovakia",
              points: [
                "Heavy Truck Drivers (CE / Long-Haul)",
                "Commercial Van & Last-Mile Courier Drivers",
                "Route & licence verification briefing",
              ],
            },
            {
              title: "Construction & Building Trades",
              subtitle: "Croatia · Serbia · Bulgaria · Romania",
              points: [
                "General Site Labour & Civil Works",
                "Masonry, Steel Fixing & Formwork Support",
                "Contractor contract & permit preparation",
              ],
            },
            {
              title: "Hospitality & Food Service",
              subtitle: "Malta · Portugal · Croatia",
              points: [
                "Housekeeping & Public Area Attendants",
                "Kitchen Helpers, Stewarding & Service Staff",
                "Accommodation & Single Permit alignment",
              ],
            },
            {
              title: "Warehousing & Logistics",
              subtitle: "Poland · Romania · Slovakia · Hungary",
              points: [
                "Order Pickers & Fulfilment Operatives",
                "Forklift & Dispatch Support Roles",
                "Employer dossier & D-visa preparation",
              ],
            },
            {
              title: "Facilities & Maintenance",
              subtitle: "Malta · Slovakia · Croatia · Serbia",
              points: [
                "Electrical & Building Maintenance Helpers",
                "Commercial Cleaning & Custodial Staff",
                "Tools & workplace compliance briefing",
              ],
            },
            {
              title: "Manufacturing & Agriculture",
              subtitle: "Hungary · Portugal · Bulgaria · Poland",
              points: [
                "Factory & Assembly Line Operators",
                "Greenhouse, Sorting & Packing Workers",
                "Year-round employer contract coordination",
              ],
            },
          ],
        },
      ]}
      relatedCountries={UNSKILLED_DESTINATIONS.map((d) => ({
        name: d.name,
        slug: d.slug,
        tag: "Employer Tie-Up",
      }))}
      faqs={[
        {
          q: "Do you handle both the work permit and the visa process?",
          a: "Yes. Through our direct tie-ups with European employers across our 10 focus countries, we assist with work permit preparation, attestations, national D-visa dossier assembly, embassy appointment scheduling, and post-arrival onboarding.",
        },
        {
          q: "Which nationalities can apply?",
          a: "We regularly assist candidates from India, Pakistan, Bangladesh, Nepal, Sri Lanka, and other nationalities residing in the UAE or abroad, subject to destination country regulations.",
        },
        {
          q: "Are approvals guaranteed?",
          a: "No. All work permit and visa decisions rest exclusively with the respective government authorities and embassies. We focus strictly on verified employers and complete, lawful documentation.",
        },
      ]}
    />
  );
}

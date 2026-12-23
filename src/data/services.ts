import type { ImageBrief } from "./destinations";

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  whoItServes: string;
  enquiryValue: string;
  layoutVariant: "split-left" | "panoramic" | "split-right" | "index-row";
  imageBrief: ImageBrief;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "unskilled-work-permits",
    slug: "unskilled-work-permits",
    number: "01",
    title: "Unskilled & Operational Work Permits",
    shortDescription:
      "Work permit facilitation through direct European employer tie-ups across 10 focus countries, paired with full visa and post-arrival process assistance.",
    description:
      "Our primary operational focus connects qualified candidates with verified European employers across Malta, Portugal, Poland, Hungary, Serbia, Croatia, Romania, Bulgaria, Slovakia, and Lithuania. We assist with work permit preparation, national D-visa filing, embassy scheduling, and post-arrival residence registration.",
    highlights: [
      "Direct employer tie-ups across 10 European focus countries",
      "Heavy driving, warehousing, construction, hospitality, production & agro roles",
      "Work permit preparation, national visa dossier & appointment readiness",
      "Post-arrival residence card and municipal registration guidance",
    ],
    whoItServes:
      "Operational, logistics, driving, hospitality, construction, and manufacturing candidates seeking verified employer-backed European work permits.",
    enquiryValue: "Unskilled Work Permits (Employer Tie-Ups)",
    layoutVariant: "split-left",
    imageBrief: {
      slot: "Service Visual — Employer-Backed Work Permits",
      description:
        "European technical and logistics operations professionals working with verified employer contracts.",
      lighting: "Bright natural European morning daylight",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/sa-warehouse.webp",
      imageSrc: "/images/generated/sa-warehouse.webp",
      imageAlt: "South Asian logistics operative checking digital dispatch schedule in Europe",
      tone: "ivory",
    },
  },
  {
    id: "skilled-worker-programs",
    slug: "skilled-worker-programs",
    number: "02",
    title: "Skilled Worker & EU Blue Card Programs",
    shortDescription:
      "Dedicated advisory across 12 European skilled hubs—covering EU Blue Cards, Opportunity Cards, Talent Passports, Red-White-Red Cards, and Specialist permits.",
    description:
      "We guide degree-qualified professionals, engineers, IT specialists, and executives through Europe's flagship skilled migration frameworks across Germany, Netherlands, Denmark, Austria, France, Spain, Portugal, Estonia, Czech Republic, Belgium, Finland, and Sweden.",
    highlights: [
      "Germany EU Blue Card, Skilled Worker Visa & Opportunity Card",
      "Netherlands Highly Skilled Migrant, Denmark Pay Limit & Positive List",
      "Austria Red-White-Red & Job-Seeker, France Talent Passport, Spain HQP",
      "Portugal D3 Tech, Estonia Top Specialist, Czech Employee Card, Belgium, Finland & Sweden",
    ],
    whoItServes:
      "University graduates, technology specialists, engineers, and senior professionals pursuing skilled residence or job-seeker pathways.",
    enquiryValue: "Skilled Worker & EU Blue Card Programs",
    layoutVariant: "panoramic",
    imageBrief: {
      slot: "Service Visual — Skilled Worker & Blue Card",
      description:
        "Skilled European professionals and engineers reviewing project plans inside a sunlit contemporary European studio.",
      lighting: "Golden morning side-light",
      aspect: "16:9 panoramic",
      filename: "/public/images/generated/sa-skilled-engineers.webp",
      imageSrc: "/images/generated/sa-skilled-engineers.webp",
      imageAlt: "South Asian and European skilled professionals collaborating in a bright European studio",
      tone: "pearl",
    },
  },
  {
    id: "visit-tourist",
    slug: "visit-and-tourist-visas",
    number: "03",
    title: "Schengen Visit & Tourist Visas",
    shortDescription:
      "Thoughtfully prepared Schengen short-stay applications built to present travel intent, accommodation, and home ties with clarity.",
    description:
      "Short-stay Schengen visas for tourism, family visits, or executive business travel require cohesive documentation—itineraries, financial evidence, UAE residency ties, and accurate cover letters prepared without inflated templates.",
    highlights: [
      "Schengen tourism, family-visit, and business travel dossiers",
      "Cohesive itinerary, accommodation, and travel-medical alignment",
      "Honest financial and home-tie documentation review",
      "Structured re-application analysis following prior refusals",
    ],
    whoItServes:
      "UAE residents travelling across the Schengen zone for leisure, family visits, conferences, or executive meetings.",
    enquiryValue: "Schengen Visit & Tourist Visas",
    layoutVariant: "split-right",
    imageBrief: {
      slot: "Service Visual — Schengen Visit & Tourist Visas",
      description:
        "Professionals and visitors walking calmly along a sunlit classical European boulevard.",
      lighting: "Warm ivory daylight, serene contrast",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/schengen-europe.webp",
      imageSrc: "/images/generated/schengen-europe.webp",
      imageAlt: "Travellers walking along a sunlit classical European boulevard",
      tone: "pearl",
    },
  },
  {
    id: "student-visas-and-admissions",
    slug: "student-visas-and-admissions",
    number: "04",
    title: "Student Visas & University Admissions",
    shortDescription:
      "Guided European university admissions, offer-letter coordination, financial proof preparation, and national student visa filing.",
    description:
      "From selecting accredited European Bachelor's, Master's, or foundation programmes to securing conditional/unconditional offers and preparing student residence visas, we support international students every step of the way.",
    highlights: [
      "European university course shortlisting & admission applications",
      "SOP, CV, and academic transcript readiness review",
      "Blocked account, sponsorship & financial proof guidance",
      "Student D-visa filing, accommodation & pre-departure briefing",
    ],
    whoItServes:
      "Prospective undergraduate and postgraduate students applying to European universities and requiring end-to-end student visa guidance.",
    enquiryValue: "Student Visas & University Admissions",
    layoutVariant: "split-left",
    imageBrief: {
      slot: "Service Visual — Student Visas & Admissions",
      description:
        "International students walking across a sunlit classical European university courtyard.",
      lighting: "Bright natural morning daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/generated/student-admissions.webp",
      imageSrc: "/images/generated/student-admissions.webp",
      imageAlt: "International students walking in a sunlit European university courtyard",
      tone: "ivory",
    },
  },
  {
    id: "employment-visa-assistance",
    slug: "employment-visa-assistance",
    number: "05",
    title: "Employment Visa & Post-Permit Process",
    shortDescription:
      "National D-visa filing, official appointment coordination, attestations, and consular readiness once a work permit is issued.",
    description:
      "Even with an approved permit or employer sponsorship, national visa filing demands precision. We prepare consular forms, coordinate apostilles and certified translations, assist with official booking channels, and guide post-arrival onboarding.",
    highlights: [
      "Long-stay national D-visa application assembly",
      "Official embassy and visa centre appointment guidance",
      "Apostille, police clearance, and certified translation planning",
      "Clear post-arrival residence card and registration overview",
    ],
    whoItServes:
      "Applicants who already hold a European work authorisation or confirmed sponsor offer and need meticulous consular filing support.",
    enquiryValue: "Employment Visa & Post-Permit Assistance",
    layoutVariant: "index-row",
    imageBrief: {
      slot: "Service Visual — Employment Visa Assistance",
      description:
        "Precision technical and engineering specialists preparing verified European employment dossiers.",
      lighting: "Directional soft studio daylight",
      aspect: "16:9 landscape",
      filename: "/public/images/generated/job-manufacturing.webp",
      imageSrc: "/images/imported/client-documents-review.jpg",
      imageAlt: "Advisor reviewing employment visa documents and attestation records",
      tone: "ivory",
    },
  },
  {
    id: "other-visa-consultation",
    slug: "other-visa-consultation",
    number: "06",
    title: "Advisory & Refusal Consultation",
    shortDescription:
      "Independent advisory sessions covering refusal diagnostics, family accompaniment, and alternative lawful European pathways.",
    description:
      "When your case sits outside standard templates—whether resolving a previous refusal, planning family reunification, or evaluating eligibility across multiple European options—we offer clear, plain-language consultation.",
    highlights: [
      "Prior refusal letter review and gap diagnosis",
      "Document readiness and attestation planning",
      "Family accompaniment pathway consultation",
      "Honest feasibility advice before any engagement begins",
    ],
    whoItServes:
      "Clients seeking tailored clarity on complex histories, timelines, or multi-country European migration questions.",
    enquiryValue: "Other Visa Consultation",
    layoutVariant: "index-row",
    imageBrief: {
      slot: "Service Visual — Advisory & Consultation",
      description:
        "European professionals consulting in bright sunlit European architectural surroundings.",
      lighting: "Soft morning daylight",
      aspect: "16:9 landscape",
      filename: "/public/images/generated/hero-south-asian-bg.webp",
      imageSrc: "/images/imported/home-adviser-reviewing-documents.jpg",
      imageAlt: "Migration advisor reviewing refusal details and supporting documents",
      tone: "pearl",
    },
  },
];

export const ADVANTAGES = [
  {
    number: "I",
    title: "Direct Employer Partnerships",
    description:
      "Our unskilled work permit practice is built on direct employer tie-ups across ten European hubs—ensuring genuine job roles, signed contracts, and coordinated visa follow-through.",
  },
  {
    number: "II",
    title: "Clarity Without Guarantees",
    description:
      "Immigration decisions rest exclusively with sovereign authorities. We replace sales promises with structured preparation, realistic timelines, and written scope.",
  },
  {
    number: "III",
    title: "Personalised Advisory",
    description:
      "Whether pursuing an operational permit, EU Blue Card, Schengen visit, or university admission, your documents are reviewed individually from first enquiry to arrival.",
  },
];

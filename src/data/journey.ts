import type { ImageBrief } from "./destinations";

export interface JourneyStage {
  step: string;
  title: string;
  subtitle: string;
  timeframe: string;
  description: string;
  deliverable: string;
  videoSrc: string;
  imageBrief: ImageBrief;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: "01",
    title: "Profile & Eligibility Review",
    subtitle: "Clarity before commitment",
    timeframe: "Initial Consultation",
    description:
      "We assess your work background, trade or degree credentials, language profile, and target EU corridor—recommending either direct employer tie-up roles or skilled visa pathways.",
    deliverable: "Written pathway & country recommendation",
    videoSrc: "/media/journey/01-profile-discovery.mp4",
    imageBrief: {
      slot: "How It Works 01 — Profile & Eligibility",
      description:
        "Skilled European professionals walking across a bright limestone European plaza.",
      lighting: "Morning golden hour sunlight",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/hero-south-asian-bg.webp",
      imageSrc: "/images/generated/hero-south-asian-bg.webp",
      imageAlt: "South Asian professionals planning European migration",
      tone: "ivory",
    },
  },
  {
    step: "02",
    title: "Employer Tie-Up & Work Permit",
    subtitle: "Verified contract & authorisation",
    timeframe: "Permit Filing Stage",
    description:
      "For employer-backed routes, we align your profile with verified European employer partners, coordinate signed employment contracts, and prepare the labour-authority permit submission.",
    deliverable: "Employer-backed work permit submission dossier",
    videoSrc: "/media/journey/02-strategic-assessment.mp4",
    imageBrief: {
      slot: "How It Works 02 — Work Permit Preparation",
      description:
        "European commercial heavy truck driver beside a fleet vehicle with route clipboard.",
      lighting: "Crisp morning daylight",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/sa-truck-driver.webp",
      imageSrc: "/images/generated/sa-truck-driver.webp",
      imageAlt: "South Asian commercial driver prepared for European work permit onboarding",
      tone: "pearl",
    },
  },
  {
    step: "03",
    title: "Documents & Embassy Filing",
    subtitle: "Precision in every attestation",
    timeframe: "Consular Appointment",
    description:
      "We manage translations, police clearances, attestations, travel medical insurance, and official embassy or visa-centre appointment scheduling—briefing you clearly ahead of submission.",
    deliverable: "Complete embassy dossier & submission briefing",
    videoSrc: "/media/journey/04-application-excellence.mp4",
    imageBrief: {
      slot: "How It Works 03 — Consular Preparation",
      description:
        "European technical specialists reviewing blueprints and documents in a sunlit studio.",
      lighting: "Bright architectural window light",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/sa-skilled-engineers.webp",
      imageSrc: "/images/generated/sa-skilled-engineers.webp",
      imageAlt: "South Asian and European technical specialists reviewing application documents",
      tone: "ivory",
    },
  },
  {
    step: "04",
    title: "Visa Issued & Arrival Process",
    subtitle: "Support beyond arrival",
    timeframe: "Post-Approval Onboarding",
    description:
      "Once your national D-visa or permit is issued, we guide travel readiness, municipal registration, residence card biometrics, and initial arrival formalities in your destination country.",
    deliverable: "Travel-ready checklist & arrival registration plan",
    videoSrc: "/media/journey/05-approval-relocation.mp4",
    imageBrief: {
      slot: "How It Works 04 — Arrival in Europe",
      description:
        "Professionals walking along a sunlit classical European boulevard at morning hour.",
      lighting: "Warm European morning light",
      aspect: "16:10 landscape",
      filename: "/public/images/generated/schengen-europe.webp",
      imageSrc: "/images/generated/schengen-europe.webp",
      imageAlt: "Professionals arriving along a sunlit European avenue",
      tone: "pearl",
    },
  },
];

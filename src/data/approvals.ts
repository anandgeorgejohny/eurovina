export interface RecentApprovalItem {
  id: string;
  initials: string;
  applicantLabel: string;
  destination: string;
  pathway: string;
  category: "Unskilled Permit" | "Skilled Program" | "Schengen Visa" | "Student Visa";
  statusLabel: string;
  periodLabel: string;
}

export interface SuccessStoryItem {
  id: string;
  initials: string;
  clientLabel: string;
  routeTitle: string;
  destination: string;
  category: string;
  summary: string;
  milestone: string;
  imageSrc: string;
  imageAlt: string;
}

/**
 * Representative, anonymised case milestones across Eurovian Migration's
 * core corridors (no fabricated statistical percentages or unverified client claims).
 */
export const RECENT_APPROVALS: RecentApprovalItem[] = [
  {
    id: "apr-1",
    initials: "R.M.",
    applicantLabel: "Heavy Truck Driver (CE)",
    destination: "Poland",
    pathway: "Work Permit Type A + National D-Visa",
    category: "Unskilled Permit",
    statusLabel: "Permit & Visa Issued",
    periodLabel: "Recent Filing · UAE Resident",
  },
  {
    id: "apr-2",
    initials: "A.K.",
    applicantLabel: "Senior Systems Engineer",
    destination: "Germany",
    pathway: "EU Blue Card",
    category: "Skilled Program",
    statusLabel: "Visa Stamped",
    periodLabel: "Recent Filing · Dubai Desk",
  },
  {
    id: "apr-3",
    initials: "S.N.",
    applicantLabel: "Hospitality & Kitchen Lead",
    destination: "Malta",
    pathway: "Single Work Permit + Entry Visa",
    category: "Unskilled Permit",
    statusLabel: "Permit Approved",
    periodLabel: "Recent Filing · Direct Employer Tie-Up",
  },
  {
    id: "apr-4",
    initials: "D.V.",
    applicantLabel: "Warehouse Logistics Operative",
    destination: "Slovakia",
    pathway: "Temporary Employment Residence",
    category: "Unskilled Permit",
    statusLabel: "Visa Collected",
    periodLabel: "Recent Filing · Central Europe Hub",
  },
  {
    id: "apr-5",
    initials: "F.A.",
    applicantLabel: "Postgraduate Applicant",
    destination: "France",
    pathway: "University Admission + Student Visa",
    category: "Student Visa",
    statusLabel: "Admission & Visa Cleared",
    periodLabel: "Recent Intake · Paris Campus",
  },
  {
    id: "apr-6",
    initials: "M.T.",
    applicantLabel: "Cloud Product Architect",
    destination: "Netherlands",
    pathway: "Highly Skilled Migrant (MVV)",
    category: "Skilled Program",
    statusLabel: "IND Approval Issued",
    periodLabel: "Recent Filing · Recognised Sponsor",
  },
  {
    id: "apr-7",
    initials: "J.P.",
    applicantLabel: "Civil Construction Specialist",
    destination: "Croatia",
    pathway: "Stay & Work Permit",
    category: "Unskilled Permit",
    statusLabel: "Authorisation Issued",
    periodLabel: "Recent Filing · Direct Contractor Tie-Up",
  },
  {
    id: "apr-8",
    initials: "L.H.",
    applicantLabel: "Executive Business Traveller",
    destination: "Schengen Area",
    pathway: "Multi-Entry Business Schengen Visa",
    category: "Schengen Visa",
    statusLabel: "Visa Issued",
    periodLabel: "Recent Filing · Short-Stay Desk",
  },
];

export const SUCCESS_STORIES: SuccessStoryItem[] = [
  {
    id: "story-poland-driver",
    initials: "R.M.",
    clientLabel: "UAE-Based Commercial Driver",
    routeTitle: "Direct Employer Tie-Up · Heavy Truck Driver (CE)",
    destination: "Warsaw, Poland",
    category: "Unskilled Work Permit",
    summary:
      "Placed through a verified Polish haulage partner, with full Type A permit preparation, document attestations, embassy appointment scheduling, and arrival onboarding.",
    milestone: "Work Permit -> National D-Visa -> Fleet Onboarding",
    imageSrc: "/images/generated/sa-truck-driver.webp",
    imageAlt: "South Asian heavy truck driver beside a clean European freight truck",
  },
  {
    id: "story-germany-bluecard",
    initials: "A.K.",
    clientLabel: "Engineering Specialist from Dubai",
    routeTitle: "Skilled Worker Pathway · Germany EU Blue Card",
    destination: "Munich, Germany",
    category: "Skilled Worker Program",
    summary:
      "Structured degree recognition review, employment contract alignment, and national visa dossier assembly leading to smooth consular submission.",
    milestone: "Anabin / ZAB Review -> Consular Filing -> Residence Card",
    imageSrc: "/images/generated/sa-skilled-engineers.webp",
    imageAlt: "South Asian and European engineering professionals collaborating in sunlit studio",
  },
  {
    id: "story-malta-hospitality",
    initials: "S.N.",
    clientLabel: "Hospitality Candidate",
    routeTitle: "Hospitality & Service Placement · Malta Single Permit",
    destination: "Sliema, Malta",
    category: "Unskilled Work Permit",
    summary:
      "Coordinated directly with a registered Maltese hospitality operator for Single Permit submission, accommodation confirmation, and post-arrival registration.",
    milestone: "Employer Contract -> Single Permit -> Arrival Registration",
    imageSrc: "/images/generated/sa-hospitality.webp",
    imageAlt: "Hospitality specialists preparing service in a bright European hotel",
  },
  {
    id: "story-student-admissions",
    initials: "F.A.",
    clientLabel: "Postgraduate Student Applicant",
    routeTitle: "European University Admission & National Student Visa",
    destination: "European University Corridor",
    category: "Student Visa & Admissions",
    summary:
      "Guided university shortlisting, academic statement preparation, financial proof structuring, and national student visa submission ahead of semester intake.",
    milestone: "University Offer -> Financial Proof -> Student D-Visa",
    imageSrc: "/images/generated/student-admissions.webp",
    imageAlt: "International students walking in a sunlit European university courtyard",
  },
];

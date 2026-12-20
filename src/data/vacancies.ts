export interface VacancyTile {
  id: string;
  role: string;
  sector: string;
  category:
    | "Transport & Driving"
    | "Construction"
    | "Hospitality"
    | "Logistics"
    | "Facilities"
    | "Manufacturing";
  city: string;
  country: string;
  countries: string[];
  salaryRange: string;
  schedule: string;
  experience: string;
  benefits: string[];
  badge: string;
  imageSrc: string;
  imageAlt: string;
  permitProcess: string;
  scopeSummary: string;
}

export const VACANCY_FOCUS_COUNTRIES = [
  "Malta",
  "Portugal",
  "Poland",
  "Hungary",
  "Serbia",
  "Croatia",
  "Romania",
  "Bulgaria",
  "Slovakia",
  "Lithuania",
] as const;

export const VACANCY_SECTORS = [
  "All Jobs",
  "Transport & Driving",
  "Construction",
  "Hospitality",
  "Logistics",
  "Facilities",
  "Manufacturing",
] as const;

export const VACANCY_TILES: VacancyTile[] = [
  {
    id: "heavy-truck-driver",
    role: "Heavy Truck Driver (CE)",
    sector: "TRANSPORT & DRIVING",
    category: "Transport & Driving",
    city: "Warsaw",
    country: "Poland",
    countries: ["Poland", "Lithuania", "Hungary", "Slovakia"],
    salaryRange: "EUR 1,800–2,600/mo",
    schedule: "Full-time",
    experience: "Licensed CE",
    benefits: ["Work Permit Included", "Visa Filing Support", "Fleet Tie-Up"],
    badge: "In Demand",
    imageSrc: "/images/generated/sa-truck-driver.webp",
    imageAlt: "South Asian commercial heavy truck driver standing beside a modern European freight truck",
    permitProcess: "Direct Employer Work Permit + National D-Visa",
    scopeSummary:
      "Long-haul and regional haulage contracts across Poland, Lithuania, Hungary, and Slovakia with full permit and visa guidance.",
  },
  {
    id: "general-labourer",
    role: "General Labourer",
    sector: "CONSTRUCTION",
    category: "Construction",
    city: "Belgrade",
    country: "Serbia",
    countries: ["Serbia", "Croatia", "Bulgaria", "Romania"],
    salaryRange: "EUR 900–1,800/mo",
    schedule: "Full-time",
    experience: "Entry / Experienced",
    benefits: ["Visa Sponsored", "Accommodation", "Employer Contract"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/sa-construction.webp",
    imageAlt: "South Asian construction specialists reviewing structural site plans in Europe",
    permitProcess: "Unified Work & Stay Permit + Visa Support",
    scopeSummary:
      "Civil building works, steel fixing, and site support roles placed directly with contracting firms across Southeastern Europe.",
  },
  {
    id: "housekeeper-hospitality",
    role: "Housekeeper & Kitchen Staff",
    sector: "HOSPITALITY",
    category: "Hospitality",
    city: "Sliema",
    country: "Malta",
    countries: ["Malta", "Portugal", "Croatia"],
    salaryRange: "EUR 950–1,400/mo",
    schedule: "Full-time",
    experience: "Entry level",
    benefits: ["Visa Sponsored", "Accommodation", "Meals Included"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/sa-hospitality.webp",
    imageAlt: "Sri Lankan and Nepali hospitality staff preparing dining service in a sunlit European boutique hotel",
    permitProcess: "Single Work Permit + Long-Stay Visa",
    scopeSummary:
      "Hotel housekeeping, stewarding, and kitchen support roles with verified hospitality operators in Malta, Portugal, and Croatia.",
  },
  {
    id: "warehouse-operative",
    role: "Warehouse Operative",
    sector: "LOGISTICS",
    category: "Logistics",
    city: "Bucharest",
    country: "Romania",
    countries: ["Romania", "Poland", "Slovakia", "Hungary"],
    salaryRange: "EUR 1,100–1,900/mo",
    schedule: "Full-time",
    experience: "No experience req.",
    benefits: ["Visa Sponsored", "Accommodation", "Relocation Support"],
    badge: "In Demand",
    imageSrc: "/images/generated/sa-warehouse.webp",
    imageAlt: "South Asian warehouse operative checking inventory inside a modern European logistics hub",
    permitProcess: "Work Authorisation + National D-Visa",
    scopeSummary:
      "Order picking, packing, and dispatch coordination inside modern distribution hubs backed by verified European employers.",
  },
  {
    id: "electrician-helper",
    role: "Electrical & Maintenance Helper",
    sector: "FACILITIES",
    category: "Facilities",
    city: "Bratislava",
    country: "Slovakia",
    countries: ["Slovakia", "Hungary", "Croatia", "Malta"],
    salaryRange: "EUR 1,200–2,100/mo",
    schedule: "Full-time",
    experience: "Entry / Trade",
    benefits: ["Work Permit Included", "Accommodation", "Tools Provided"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/sa-facilities.webp",
    imageAlt: "South Asian electrical and maintenance technician inspecting a European facility control panel",
    permitProcess: "Temporary Employment Residence + D-Visa",
    scopeSummary:
      "Building systems upkeep, electrical installation assistance, and facility maintenance with established commercial contractors.",
  },
  {
    id: "factory-assembly-operator",
    role: "Factory & Assembly Operator",
    sector: "MANUFACTURING",
    category: "Manufacturing",
    city: "Budapest",
    country: "Hungary",
    countries: ["Hungary", "Slovakia", "Poland", "Romania"],
    salaryRange: "EUR 1,050–1,750/mo",
    schedule: "Full-time",
    experience: "Entry level",
    benefits: ["Visa Sponsored", "Accommodation", "Shift Allowances"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/job-manufacturing.webp",
    imageAlt: "European manufacturing technician operating precision industrial assembly equipment",
    permitProcess: "Employment Residence Permit + D-Visa",
    scopeSummary:
      "Production line assembly, inspection, and machine tending positions with Central European light-manufacturing employers.",
  },
  {
    id: "commercial-van-driver",
    role: "Commercial Van & Courier Driver",
    sector: "TRANSPORT & DRIVING",
    category: "Transport & Driving",
    city: "Vilnius",
    country: "Lithuania",
    countries: ["Lithuania", "Malta", "Portugal", "Poland"],
    salaryRange: "EUR 1,250–1,950/mo",
    schedule: "Full-time",
    experience: "Valid Licence",
    benefits: ["Work Permit Included", "Visa Support", "Fleet Provided"],
    badge: "In Demand",
    imageSrc: "/images/generated/sa-truck-driver.webp",
    imageAlt: "South Asian commercial delivery driver preparing dispatch schedule in Europe",
    permitProcess: "Work Permit Package + National Visa",
    scopeSummary:
      "Urban fleet and parcel delivery roles with direct employer tie-ups, complete with permit preparation and consular scheduling.",
  },
  {
    id: "greenhouse-agro-worker",
    role: "Agriculture & Packing Worker",
    sector: "MANUFACTURING",
    category: "Manufacturing",
    city: "Lisbon Region",
    country: "Portugal",
    countries: ["Portugal", "Bulgaria", "Romania"],
    salaryRange: "EUR 900–1,400/mo",
    schedule: "Full-time",
    experience: "Entry level",
    benefits: ["Work Permit Included", "Accommodation", "Year-Round"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/sa-warehouse.webp",
    imageAlt: "South Asian sorting and packing specialist inside a European agricultural logistics hub",
    permitProcess: "Employer Work Permit + Residence Filing",
    scopeSummary:
      "Structured greenhouse cultivation, sorting, and cold-chain packing roles paired directly with licensed agricultural employers.",
  },
  {
    id: "commercial-cleaner",
    role: "Commercial Cleaner & Steward",
    sector: "FACILITIES",
    category: "Facilities",
    city: "Sofia",
    country: "Bulgaria",
    countries: ["Bulgaria", "Malta", "Croatia", "Lithuania"],
    salaryRange: "EUR 850–1,350/mo",
    schedule: "Full-time",
    experience: "No experience req.",
    benefits: ["Visa Sponsored", "Flexible Shifts", "Employer Tie-Up"],
    badge: "Direct Tie-Up",
    imageSrc: "/images/generated/sa-hospitality.webp",
    imageAlt: "Hospitality and commercial facility staff preparing clean modern European interiors",
    permitProcess: "Single Residence & Work Permit + Visa",
    scopeSummary:
      "Commercial building upkeep, hotel public-area care, and custodial operations with compliant service employers.",
  },
];

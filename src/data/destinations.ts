export interface ImageBrief {
  slot: string;
  description: string;
  lighting: string;
  aspect: string;
  filename: string;
  imageSrc?: string;
  imageAlt?: string;
  tone?: "ivory" | "pearl" | "dark";
}

export type DestinationTrack = "unskilled" | "skilled" | "both";

export interface Destination {
  slug: string;
  name: string;
  cityRef: string;
  region: string;
  track: DestinationTrack;
  featured: boolean;
  summary: string;
  editorialLine: string;
  pathways: string[];
  unskilledPathways?: string[];
  skilledPrograms?: string[];
  bestSuitedFor: string;
  keyDependency: string;
  overview: string[];
  typicalDocuments: string[];
  processSteps: { title: string; detail: string }[];
  imageBrief: ImageBrief;
}

/**
 * Supported European destinations across:
 * 1) Direct employer tie-up work permits (unskilled & operational roles)
 * 2) Skilled worker & EU Blue Card migration programs
 */
export const DESTINATIONS: Destination[] = [
  // =========================================================================
  // UNSKILLED WORK PERMIT HUBS (DIRECT EMPLOYER TIE-UPS) — 10 COUNTRIES
  // =========================================================================
  {
    slug: "malta",
    name: "Malta",
    cityRef: "Valletta & Sliema",
    region: "Southern Europe",
    track: "unskilled",
    featured: true,
    summary:
      "Direct employer-linked Single Work Permit pathways across hospitality, logistics, driving, and commercial operations, backed by full visa and onboarding support.",
    editorialLine: "English-speaking Mediterranean hub with steady operational demand.",
    pathways: [
      "Single Work Permit",
      "Direct Employer Tie-Up",
      "National D-Visa & Onboarding",
    ],
    unskilledPathways: [
      "Single Work Permit (Employer-Sponsored)",
      "Hospitality, Delivery & Facility Roles",
      "Post-Arrival Residence Card Process",
    ],
    bestSuitedFor:
      "Operational, hospitality, delivery, and maintenance candidates matched with Maltese employers",
    keyDependency:
      "Employer-filed Single Permit approval in principle and compliant consular submission",
    overview: [
      "Malta remains a high-demand Mediterranean hub for operational, hospitality, delivery driving, and facility services roles through verified Maltese employer tie-ups.",
      "Eurovian Migration coordinates employer permit readiness, prepares your personal dossier for Single Permit issuance, assists with national visa filing, and guides post-arrival residence registration.",
    ],
    typicalDocuments: [
      "Valid passport with sufficient validity and UAE residence proof",
      "Signed employment contract and employer Single Permit approval in principle",
      "Police clearance certificate properly attested",
      "Accommodation confirmation and comprehensive health coverage",
      "Relevant driving licence or trade experience evidence where applicable",
    ],
    processSteps: [
      {
        title: "Employer role matching & file check",
        detail: "Align candidate experience with an active Maltese employer requirement and verify passport/document readiness.",
      },
      {
        title: "Work permit filing support",
        detail: "Coordinate submission records required for Identità / employer Single Permit processing.",
      },
      {
        title: "Visa dossier & appointment",
        detail: "Prepare complete long-stay visa forms, insurance, and accommodation proof for consular submission.",
      },
      {
        title: "Arrival & residence process",
        detail: "Assist with post-arrival biometrics, residence card collection, and workplace onboarding steps.",
      },
    ],
    imageBrief: {
      slot: "Destination Plate — Malta",
      description:
        "Warm limestone arcades of Valletta in calm early morning light overlooking quiet harbour stone bastions. Clean editorial composition without flags or tourist crowds.",
      lighting: "Clear golden Mediterranean morning sun",
      aspect: "16:10 landscape",
      filename: "/public/images/destinations/malta.webp",
      imageSrc: "/images/destinations/malta.jpg",
      imageAlt: "Warm limestone arcades and harbour bastions of Valletta, Malta in morning light",
      tone: "ivory",
    },
  },
  {
    slug: "portugal",
    name: "Portugal",
    cityRef: "Lisbon & Porto",
    region: "Southern Europe",
    track: "both",
    featured: true,
    summary:
      "Dual-track European destination supporting employer-backed operational work permits as well as D3 Tech and EU Blue Card skilled pathways.",
    editorialLine: "Atlantic clarity bridging direct employer roles and high-tech residency.",
    pathways: [
      "Employer Work Permit",
      "D3 Tech Visa / Highly Qualified Activity Visa",
      "EU Blue Card",
    ],
    unskilledPathways: [
      "Direct Employer Work Permit (Logistics, Hospitality & Agriculture)",
      "Work Visa & Post-Arrival Residence Process",
    ],
    skilledPrograms: [
      "D3 Tech Visa / Highly Qualified Activity Visa",
      "EU Blue Card",
    ],
    bestSuitedFor:
      "Both operational workers placed via direct Portuguese employers and tech/highly qualified specialists",
    keyDependency:
      "Compliant Portuguese employment contract, NIF/social alignment, and consular filing accuracy",
    overview: [
      "Portugal supports both core pillars of Eurovian Migration: direct employer-tied work permits for operational and service sectors, and accelerated D3 Tech / EU Blue Card routes for highly qualified professionals.",
      "From employer contract verification and work visa filing to post-arrival residence permit conversion, we guide every document stage cleanly.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residency documentation",
      "Signed employment contract or formal promise of employment",
      "Attested police clearance certificate and certified translations",
      "Accommodation confirmation and travel medical coverage",
      "Degree/specialist credentials (for D3 Tech or EU Blue Card tracks)",
    ],
    processSteps: [
      {
        title: "Track & eligibility selection",
        detail: "Confirm whether your profile aligns with a direct employer operational permit, D3 Tech Visa, or EU Blue Card.",
      },
      {
        title: "Employer & document preparation",
        detail: "Verify employer documentation alongside attested certificates and translations.",
      },
      {
        title: "Consular visa filing",
        detail: "Submit a complete national visa dossier through official appointment centres.",
      },
      {
        title: "Post-arrival residence process",
        detail: "Guide residence permit conversion and registration milestones after arrival in Portugal.",
      },
    ],
    imageBrief: {
      slot: "Destination Plate — Portugal",
      description:
        "Sun-washed Lisbon limestone colonnades and pale terracotta facades seen in clean architectural composition with minimal visual clutter.",
      lighting: "Warm Atlantic afternoon light, champagne shadows",
      aspect: "4:5 portrait",
      filename: "/public/images/destinations/portugal.webp",
      imageSrc: "/images/destinations/portugal.jpg",
      imageAlt: "Sunlit terracotta rooftops and Tagus riverfront in Lisbon, Portugal",
      tone: "pearl",
    },
  },
  {
    slug: "poland",
    name: "Poland",
    cityRef: "Warsaw & Kraków",
    region: "Central Europe",
    track: "unskilled",
    featured: true,
    summary:
      "Direct employer-tied Work Permit Type A pathways for logistics, heavy driving, warehousing, and manufacturing, paired with full D-visa and residence guidance.",
    editorialLine: "Central Europe's logistics backbone backed by structured employer permits.",
    pathways: [
      "Work Permit Type A",
      "National D-Visa",
      "Temporary Residence Card",
    ],
    unskilledPathways: [
      "Work Permit Type A (Direct Employer Tie-Up)",
      "Heavy Truck Driving, Warehousing & Production",
      "National D-Visa & Temporary Residence Process",
    ],
    bestSuitedFor:
      "Drivers, warehouse operatives, factory staff, and operational personnel backed by Polish employers",
    keyDependency:
      "Voivodeship labour-authority work permit issuance and compliant D-visa dossier",
    overview: [
      "Poland is a premier European gateway for logistics, freight transport, warehousing, and manufacturing employment through established Polish employer partnerships.",
      "We coordinate the work permit stage with employer records, assemble your National D-Visa file for consular filing, and outline post-arrival Temporary Residence Card steps.",
    ],
    typicalDocuments: [
      "Valid passport meeting Polish long-stay validity requirements",
      "Issued regional Work Permit Type A and supporting employer contract",
      "UAE residence visa and Emirates ID evidence",
      "Proof of accommodation and travel/health coverage",
      "Driving licences (such as CE/Code 95) or trade records where relevant",
    ],
    processSteps: [
      {
        title: "Employer & permit verification",
        detail: "Align role details with a Polish employer partner and verify issued regional work permit terms.",
      },
      {
        title: "Consular dossier assembly",
        detail: "Prepare visa forms, insurance, accommodation evidence, and translated records to specification.",
      },
      {
        title: "Official appointment & filing",
        detail: "Support submission scheduling and briefing through authorised consular channels.",
      },
      {
        title: "Post-arrival residence guidance",
        detail: "Outline PESEL registration, workplace onboarding, and Temporary Residence Card timelines.",
      },
    ],
    imageBrief: {
      slot: "Destination Plate — Poland",
      description:
        "Refined architectural frame of Warsaw's sunlit modernist boulevards and pale sandstone facades in quiet early morning light.",
      lighting: "Crisp low golden sunlight across pale stone masonry",
      aspect: "16:10 landscape",
      filename: "/public/images/destinations/poland.webp",
      imageSrc: "/images/destinations/poland.jpg",
      imageAlt: "Modern sunlit Warsaw skyline with glass corporate towers and boulevard greenery",
      tone: "ivory",
    },
  },
  {
    slug: "hungary",
    name: "Hungary",
    cityRef: "Budapest & Győr",
    region: "Central Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Employer-sponsored residence and work permits across automotive assembly, logistics, warehousing, and industrial facilities.",
    editorialLine: "Industrial precision along Central Europe's Danube manufacturing corridor.",
    pathways: [
      "Employment Residence Permit",
      "Direct Employer Tie-Up",
      "D-Visa & Arrival Registration",
    ],
    unskilledPathways: [
      "Employment Residence Permit (Factory, Logistics & Driving)",
      "Embassy Visa Filing & Onboarding Support",
    ],
    bestSuitedFor:
      "Manufacturing operators, warehouse staff, and drivers matched with Hungarian corporate employers",
    keyDependency:
      "Employer preliminary agreement, accommodation proof, and biometric consular filing",
    overview: [
      "Hungary's expanding industrial and logistics corridor creates consistent demand for dependable production, warehouse, and transport workers through verified employer partnerships.",
      "Eurovian Migration assists from preliminary employer documentation through consular filing and post-arrival residence card collection.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit copy",
      "Preliminary employment agreement with Hungarian employer",
      "Employer-confirmed accommodation and subsistence documentation",
      "Travel health insurance and completed official forms",
    ],
    processSteps: [
      { title: "Role & employer alignment", detail: "Confirm job category, employer documentation, and candidate readiness." },
      { title: "Dossier compilation", detail: "Organise translated records, accommodation confirmation, and visa forms." },
      { title: "Consular submission", detail: "Guide biometric submission and interview readiness at the designated mission." },
      { title: "Arrival & residence card", detail: "Outline post-arrival address registration and residence permit pickup." },
    ],
    imageBrief: {
      slot: "Destination Plate — Hungary",
      description:
        "Neo-classical pale limestone facades in central Budapest framed cleanly along quiet morning boulevards with soft river mist.",
      lighting: "Diffused ivory morning daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/hungary.webp",
      imageSrc: "/images/imported/download-extra.jpg",
      imageAlt: "Modern industrial manufacturing line representing Hungary employer-backed work permits",
      tone: "pearl",
    },
  },
  {
    slug: "serbia",
    name: "Serbia",
    cityRef: "Belgrade & Novi Sad",
    region: "Southeastern Europe (Non-EU)",
    track: "unskilled",
    featured: false,
    summary:
      "Unified Work & Residence Permit routes supported by direct employer tie-ups in construction, logistics, and industrial services.",
    editorialLine: "Streamlined unified permit procedures across a fast-growing Balkan hub.",
    pathways: [
      "Unified Work & Residence Permit",
      "Long-Stay Visa D",
      "Direct Employer Tie-Up",
    ],
    unskilledPathways: [
      "Unified Work & Residence Permit (Construction, Logistics & Operations)",
      "Long-Stay D-Visa & Post-Arrival Process",
    ],
    bestSuitedFor:
      "Construction, civil trades, logistics, and operational candidates placed with Serbian employers",
    keyDependency:
      "Employer labour-market check, unified permit filing, and Visa D consistency",
    overview: [
      "Serbia offers a unified single-procedure permit combining temporary residence and work authorisation, supporting major infrastructure, construction, and logistics employers.",
      "Note: Serbia is outside the EU and Schengen area; we clarify exact regional scope upfront and handle Visa D and unified permit steps transparently.",
    ],
    typicalDocuments: [
      "Valid passport and legal UAE residence proof",
      "Signed Serbian employment offer and employer registration extracts",
      "Accommodation confirmation and medical insurance",
      "Background clearance and trade records where requested",
    ],
    processSteps: [
      { title: "Employer & vacancy check", detail: "Validate employer documentation and role specifications." },
      { title: "Unified permit coordination", detail: "Prepare personal and translated records for unified permit processing." },
      { title: "Visa D preparation", detail: "Assemble consular documents where entry visa D is required prior to travel." },
      { title: "Post-arrival registration", detail: "Guide police address registration and permit card issuance." },
    ],
    imageBrief: {
      slot: "Destination Plate — Serbia",
      description:
        "Clean daylight architectural photograph of Belgrade's pale stone neoclassical buildings and broad tree-lined avenues.",
      lighting: "Bright clear late-morning daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/serbia.webp",
      tone: "ivory",
    },
  },
  {
    slug: "croatia",
    name: "Croatia",
    cityRef: "Zagreb & Rijeka",
    region: "Southeastern Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Direct employer-backed Stay & Work Permits for construction, hospitality, coastal services, and transport roles inside the Schengen area.",
    editorialLine: "Adriatic hospitality and infrastructure routes within the Schengen zone.",
    pathways: [
      "Stay & Work Permit",
      "Seasonal Employment Permit",
      "Long-Stay Visa",
    ],
    unskilledPathways: [
      "Stay & Work Permit (Construction, Hospitality & Transport)",
      "Seasonal & Full-Year Employer Tie-Ups",
    ],
    bestSuitedFor:
      "Hospitality staff, construction workers, and drivers matched with Croatian employer demand",
    keyDependency:
      "Employer Stay & Work Permit approval and official consular visa issuance",
    overview: [
      "Croatia combines strong year-round construction demand with seasonal and full-year hospitality and logistics roles backed by Croatian employer partnerships.",
      "We manage document consistency between the employer's Stay & Work Permit approval and your consular national visa submission.",
    ],
    typicalDocuments: [
      "Valid passport and current UAE residency evidence",
      "Employer-initiated Stay & Work Permit approval decision",
      "Signed employment contract, accommodation proof, and medical coverage",
      "Attested police clearance and occupational records",
    ],
    processSteps: [
      { title: "Employer match & readiness", detail: "Confirm candidate suitability for active construction, hospitality, or fleet roles." },
      { title: "Permit coordination", detail: "Organise translated and attested personal records for employer submission." },
      { title: "National visa filing", detail: "Assemble visa submission documents for official appointment centres." },
      { title: "Arrival preparation", detail: "Briefing on OIB tax number registration and biometric residence card collection." },
    ],
    imageBrief: {
      slot: "Destination Plate — Croatia",
      description:
        "Pale Adriatic limestone architecture in Zagreb and coastal stone facades—clean sunlit lines against muted sky, no tourist crowds.",
      lighting: "Clear bright Mediterranean daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/croatia.webp",
      imageSrc: "/images/destinations/croatia.jpg",
      imageAlt: "Sunlit limestone waterfront promenade and terracotta harbour buildings in Croatia",
      tone: "pearl",
    },
  },
  {
    slug: "romania",
    name: "Romania",
    cityRef: "Bucharest & Cluj",
    region: "Eastern Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Employer-obtained Work Authorisation pathways for construction, warehousing, production, and hospitality, paired with D/AM visa and residence support.",
    editorialLine: "Consistent Eastern European industrial and infrastructure hiring.",
    pathways: [
      "Work Authorisation (IGI)",
      "Long-Stay Employment Visa (D/AM)",
      "Residence Permit",
    ],
    unskilledPathways: [
      "IGI Work Authorisation (Direct Employer Tie-Up)",
      "Long-Stay D/AM Visa & Residence Extension",
    ],
    bestSuitedFor:
      "Construction, warehouse, agriculture, and factory workers backed by compliant Romanian firms",
    keyDependency:
      "Issued Romanian work authorisation (IGI) and punctual D/AM visa submission",
    overview: [
      "Romania relies on employer-obtained work authorisation (IGI) prior to long-stay employment visa (D/AM) filing. Keeping employer and applicant records aligned prevents costly embassy delays.",
      "Eurovian Migration coordinates permit preparation, visa filing, and post-arrival residence permit guidance.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residency documentation",
      "Issued Romanian IGI Work Authorisation",
      "Signed employment agreement and employer compliance pack",
      "Attested police clearance, accommodation proof, and travel insurance",
    ],
    processSteps: [
      { title: "Pre-filing review", detail: "Verify role alignment and employer work authorisation readiness." },
      { title: "Authorisation dossier", detail: "Organise applicant credentials and attestations for employer submission." },
      { title: "Long-stay D/AM visa filing", detail: "Compile complete consular dossier and appointment briefing." },
      { title: "Arrival transition", detail: "Outline post-arrival residence permit issuance and renewal milestones." },
    ],
    imageBrief: {
      slot: "Destination Plate — Romania",
      description:
        "Neoclassical limestone facade in central Bucharest photographed cleanly with balanced daylight, symmetry, and refined architectural texture.",
      lighting: "Warm balanced late-morning light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/romania.webp",
      tone: "ivory",
    },
  },
  {
    slug: "bulgaria",
    name: "Bulgaria",
    cityRef: "Sofia & Plovdiv",
    region: "Southeastern Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Single Residence & Work Permit and seasonal work pathways for manufacturing, agriculture, hospitality, and logistics via Bulgarian employer partners.",
    editorialLine: "Accessible Schengen-area work permits across manufacturing and services.",
    pathways: [
      "Single Residence & Work Permit",
      "Type D Long-Stay Visa",
      "Direct Employer Tie-Up",
    ],
    unskilledPathways: [
      "Single Residence & Work Permit (Production, Agriculture & Logistics)",
      "Type D Visa & Post-Arrival Registration",
    ],
    bestSuitedFor:
      "Production operators, agricultural workers, hospitality staff, and drivers placed with Bulgarian employers",
    keyDependency:
      "Bulgarian Employment Agency clearance, Type D visa issuance, and residence registration",
    overview: [
      "Bulgaria offers clear Single Residence and Work Permit routes for full-time operational roles alongside structured seasonal programmes.",
      "We guide the complete cycle from employer contract verification and permit filing through Type D visa submission and arrival onboarding.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Employer-obtained Single Permit approval and signed contract",
      "Attested criminal record certificate and medical insurance",
      "Proof of housing arranged in Bulgaria",
    ],
    processSteps: [
      { title: "Eligibility & employer pairing", detail: "Verify job scope and employer labour-market clearance." },
      { title: "Document legalisation", detail: "Coordinate apostilles/attestations and certified Bulgarian translations." },
      { title: "Type D visa submission", detail: "Prepare consular application and interview readiness." },
      { title: "Arrival & ID issuance", detail: "Outline post-arrival Migration Directorate registration." },
    ],
    imageBrief: {
      slot: "Destination Plate — Bulgaria",
      description:
        "Quiet sunlit boulevard in Sofia showing warm ochre and ivory classical facades framed beneath clear mountain-horizon light.",
      lighting: "Crisp sunlit morning contrast",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/bulgaria.webp",
      tone: "pearl",
    },
  },
  {
    slug: "slovakia",
    name: "Slovakia",
    cityRef: "Bratislava & Košice",
    region: "Central Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Temporary Residence for Employment pathways driven by Slovakia's automotive, manufacturing, warehousing, and freight transport sectors.",
    editorialLine: "High-precision industrial employment in the heart of Central Europe.",
    pathways: [
      "Temporary Residence for Employment",
      "National Visa",
      "Direct Employer Tie-Up",
    ],
    unskilledPathways: [
      "Employment Residence Permit (Automotive, Logistics & Truck Driving)",
      "National Visa & Foreign Police Onboarding",
    ],
    bestSuitedFor:
      "Factory operators, warehouse personnel, and commercial drivers matched with Slovak employers",
    keyDependency:
      "Labour office vacancy confirmation, apostilled police record, and consular booking",
    overview: [
      "Slovakia sits at the centre of European automotive manufacturing and freight logistics, offering structured Temporary Residence for Employment routes through partner employers.",
      "Our team coordinates apostilles, certified Slovak translations, national visa filing, and post-arrival Foreign Police registration guidance.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence documentation",
      "Signed Slovak employment contract / promise of employment",
      "Apostilled police clearance certificate from relevant jurisdictions",
      "Accommodation confirmation and medical fitness / travel insurance",
    ],
    processSteps: [
      { title: "Employer & vacancy check", detail: "Confirm employer registration and role eligibility with Labour Office timelines." },
      { title: "Apostille & translation plan", detail: "Complete mandatory legalisations and certified Slovak translations early." },
      { title: "Visa & residence filing", detail: "Submit national visa or residence application through official consular channels." },
      { title: "Post-arrival registration", detail: "Guide Foreign Police biometrics, medical check, and residence card issuance." },
    ],
    imageBrief: {
      slot: "Destination Plate — Slovakia",
      description:
        "Calm architectural view of Bratislava's restored pale stone old-town facades and modern Danube steel bridge geometry in morning light.",
      lighting: "Clean bright Central European daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/slovakia.webp",
      imageSrc: "/images/imported/europe-feature-1.jpg",
      imageAlt: "Operational workforce team silhouette at sunrise representing Slovakia work routes",
      tone: "ivory",
    },
  },
  {
    slug: "lithuania",
    name: "Lithuania",
    cityRef: "Vilnius & Kaunas",
    region: "Northern Europe",
    track: "unskilled",
    featured: false,
    summary:
      "Digital MIGRIS work permit and residence workflows strongly suited to international truck drivers, fleet logistics, and technical operations.",
    editorialLine: "Europe's premier Baltic transport & digital administration hub.",
    pathways: [
      "Work Permit Package",
      "National D-Visa",
      "Temporary Residence (MIGRIS)",
    ],
    unskilledPathways: [
      "Heavy Truck Driver & Fleet Work Permits",
      "MIGRIS Temporary Residence & D-Visa Process",
    ],
    bestSuitedFor:
      "Heavy truck drivers, logistics specialists, and operational staff placed with Lithuanian employers",
    keyDependency:
      "Employer mediation letter on MIGRIS and accurate electronic filing before biometrics",
    overview: [
      "Lithuania is one of Europe's largest international road-freight hubs, pairing digital MIGRIS immigration workflows with clear employer mediation requirements.",
      "We help verify employer mediation numbers, align driving or trade credentials, complete MIGRIS filings, and guide biometric submission.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Employer mediation reference (MIGRIS) and signed contract",
      "Heavy driving licence / CPC / experience certificates where relevant",
      "Health insurance and attested background documentation",
    ],
    processSteps: [
      { title: "Eligibility & employer check", detail: "Validate employer registration and MIGRIS mediation number." },
      { title: "Digital MIGRIS filing", detail: "Prepare electronic records aligned with Migration Department standards." },
      { title: "Biometric submission", detail: "Coordinate official external service provider / embassy appointment steps." },
      { title: "Residence card transition", detail: "Clarify post-arrival card pickup and municipal registration." },
    ],
    imageBrief: {
      slot: "Destination Plate — Lithuania",
      description:
        "Elegant Nordic-Baltic architectural photograph of Vilnius Old Town ivory stucco facades and clean modern glass atrium lines.",
      lighting: "High-key crisp northern morning light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/lithuania.webp",
      imageSrc: "/images/imported/eu-mica.jpg",
      imageAlt: "European Union flag at sunrise representing Lithuania work permit routes",
      tone: "pearl",
    },
  },

  // =========================================================================
  // SKILLED WORKER & EU BLUE CARD PROGRAMS — 11 ADDITIONAL COUNTRIES (+ PORTUGAL)
  // =========================================================================
  {
    slug: "germany",
    name: "Germany",
    cityRef: "Munich & Frankfurt",
    region: "Western Europe",
    track: "skilled",
    featured: true,
    summary:
      "Flagship skilled migration hub covering the EU Blue Card, Germany Skilled Worker Visa, and points-based Germany Opportunity Card.",
    editorialLine: "Precision in qualification recognition for Europe's largest economy.",
    pathways: [
      "EU Blue Card",
      "Germany Skilled Worker Visa",
      "Germany Opportunity Card",
    ],
    skilledPrograms: [
      "EU Blue Card",
      "Germany Skilled Worker Visa",
      "Germany Opportunity Card",
    ],
    bestSuitedFor:
      "University graduates, IT/engineering specialists, and skilled tradespeople seeking Blue Card, Skilled Worker, or Opportunity Card entry",
    keyDependency:
      "Qualification recognition (Anabin/ZAB), salary thresholds, or Opportunity Card points eligibility",
    overview: [
      "Germany provides three major skilled migration pathways: the EU Blue Card for high-earning graduates and IT specialists, the Germany Skilled Worker Visa for recognised academic or vocational professionals, and the Germany Opportunity Card (Chancenkarte) for qualified candidates entering Germany to secure employment.",
      "Every file depends on matching degree/trade equivalency, points or salary thresholds, and verified employment or financial blocking documentation before consular filing.",
    ],
    typicalDocuments: [
      "Valid passport with blank pages and UAE residence evidence",
      "University degree or vocational certificate with Anabin/ZAB recognition",
      "Signed German employment contract (Blue Card / Skilled Worker) or Blocked Account (Opportunity Card)",
      "Comprehensive CV, reference letters, and health insurance confirmation",
    ],
    processSteps: [
      {
        title: "Pathway & recognition audit",
        detail: "Evaluate EU Blue Card, Skilled Worker Visa, or Opportunity Card eligibility and check Anabin/ZAB status.",
      },
      {
        title: "Contract or points verification",
        detail: "Confirm salary threshold alignment or Opportunity Card points and financial proof.",
      },
      {
        title: "National visa file assembly",
        detail: "Organise attested records, translations, and application forms for consular submission.",
      },
      {
        title: "Arrival & residence transition",
        detail: "Outline Anmeldung municipal registration and Ausländerbehörde residence card steps.",
      },
    ],
    imageBrief: {
      slot: "Destination Plate — Germany",
      description:
        "Contemporary daylight photograph of limestone and glass architecture in Munich or Frankfurt financial district, framed cleanly with calm sky and geometric lines. No flags or crowds.",
      lighting: "Bright morning daylight, soft warm stone reflections",
      aspect: "16:10 landscape",
      filename: "/public/images/destinations/germany.webp",
      imageSrc: "/images/imported/europe-berlin-brandenburg-gate.jpg",
      imageAlt: "Brandenburg Gate in Berlin, Germany beneath crisp European sky",
      tone: "ivory",
    },
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    cityRef: "Amsterdam & Rotterdam",
    region: "Western Europe",
    track: "skilled",
    featured: true,
    summary:
      "Sponsor-linked Highly Skilled Migrant pathway structured around IND-recognised Dutch employers.",
    editorialLine: "Clarity and pace when a recognised Dutch sponsor backs the role.",
    pathways: ["Netherlands Highly Skilled Migrant", "Employer Sponsor Route", "Long-Stay MVV"],
    skilledPrograms: ["Netherlands Highly Skilled Migrant"],
    bestSuitedFor:
      "Experienced specialists hired by IND-recognised Dutch sponsor organisations",
    keyDependency:
      "Employer inclusion on the IND recognised sponsor register and age-tiered salary compliance",
    overview: [
      "The Netherlands centres its skilled migration system on the Highly Skilled Migrant (Kennismigrant) scheme, partnering with employers pre-vetted as IND-recognised sponsors.",
      "Our role focuses on preparing accurate personal and family legalisations, aligning timelines with the sponsor's IND filing, and guiding consular MVV collection.",
    ],
    typicalDocuments: [
      "Valid passport and copy of current UAE residency permit",
      "Employment agreement issued by an IND-recognised Dutch sponsor",
      "Legalised/apostilled civil records where family accompaniment applies",
      "Qualification transcripts and employment history summary",
    ],
    processSteps: [
      {
        title: "Sponsor & salary check",
        detail: "Confirm the employer's IND recognised sponsor status and monthly salary threshold fit.",
      },
      {
        title: "Document legalisation plan",
        detail: "Map required apostilles, attestations, and certified translations early.",
      },
      {
        title: "MVV & IND coordination",
        detail: "Align embassy MVV sticker collection with the sponsor's IND approval timeline.",
      },
      {
        title: "Arrival orientation",
        detail: "Outline BSN registration, IND residence card pickup, and municipal steps.",
      },
    ],
    imageBrief: {
      slot: "Destination Plate — Netherlands",
      description:
        "Minimal editorial photograph of historic Amsterdam canal facades paired with calm reflective water and crisp morning light, or modern architectural concrete in Rotterdam.",
      lighting: "Soft overcast northern daylight, cool ivory and slate tones",
      aspect: "4:5 portrait",
      filename: "/public/images/destinations/netherlands.webp",
      imageSrc: "/images/destinations/netherlands.jpg",
      imageAlt: "Dutch brick canal houses leading toward a modern cable-stayed bridge in morning light",
      tone: "pearl",
    },
  },
  {
    slug: "denmark",
    name: "Denmark",
    cityRef: "Copenhagen & Aarhus",
    region: "Northern Europe",
    track: "skilled",
    featured: false,
    summary:
      "Structured Nordic skilled pathways via the Positive List for Skilled Work / Higher Education and the Denmark Pay Limit Scheme.",
    editorialLine: "Nordic transparency governed by clear occupational lists and salary benchmarks.",
    pathways: [
      "Positive List for Skilled Work / Higher Education",
      "Denmark Pay Limit Scheme",
    ],
    skilledPrograms: [
      "Positive List for Skilled Work / Higher Education",
      "Denmark Pay Limit Scheme",
    ],
    bestSuitedFor:
      "Engineers, healthcare, IT, and high-earning professionals with Danish job offers",
    keyDependency:
      "Occupation inclusion on SIRI's Positive List or meeting the annual Pay Limit Scheme threshold",
    overview: [
      "Denmark offers transparent SIRI work-residence pathways for qualified international talent through the Positive List (for both Skilled Work and Higher Education shortage roles) and the Pay Limit Scheme for high-salaried appointments.",
      "We verify contract terms, Danish bank-account/salary clauses, and qualification alignment prior to SIRI submission and biometric capture.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Signed Danish employment contract specifying salary and terms",
      "University diploma or trade authorisation (for Positive List roles)",
      "SIRI application power-of-attorney and biometric appointment confirmation",
    ],
    processSteps: [
      { title: "SIRI scheme selection", detail: "Confirm fit under the Positive List or Pay Limit Scheme." },
      { title: "Contract & credential check", detail: "Verify Danish standard working conditions and salary thresholds." },
      { title: "SIRI filing & biometrics", detail: "Coordinate online SIRI submission and VFS biometric capture." },
      { title: "CPR & arrival onboarding", detail: "Outline CPR registration, NemKonto banking, and residence card steps." },
    ],
    imageBrief: {
      slot: "Destination Plate — Denmark",
      description:
        "Clean Nordic contemporary brick and glass architecture along a serene Copenhagen harbourfront in pale morning light.",
      lighting: "Crisp diffused Scandinavian daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/denmark.webp",
      imageSrc: "/images/imported/eu-climate-2040.jpg",
      imageAlt: "European Union flag before sunlit classical architecture representing Denmark skilled pathways",
      tone: "pearl",
    },
  },
  {
    slug: "austria",
    name: "Austria",
    cityRef: "Vienna & Graz",
    region: "Central Europe",
    track: "skilled",
    featured: false,
    summary:
      "Points-based skilled immigration through Austria's Red-White-Red Card and the dedicated Austria Job-Seeker Visa for top graduates.",
    editorialLine: "Imperial stability paired with structured points-based talent entry.",
    pathways: ["Austria Red-White-Red Card", "Austria Job-Seeker Visa"],
    skilledPrograms: ["Austria Red-White-Red Card", "Austria Job-Seeker Visa"],
    bestSuitedFor:
      "Very highly qualified graduates, shortage-occupation specialists, and skilled workers with Austrian employers",
    keyDependency:
      "Points qualification on Austria's official scoring matrix and verified employer or financial records",
    overview: [
      "Austria's Red-White-Red Card connects qualified specialists directly with Austrian employers under a transparent points framework, while the 6-month Job-Seeker Visa allows Very Highly Qualified Workers to search for employment in Austria.",
      "We prepare exact points documentation, degree legalisations, and consular filings without guesswork.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence documentation",
      "University degree, transcripts, and employer reference letters for points scoring",
      "Austrian Employer Declaration (Arbeitgebererklärung) for Red-White-Red Card",
      "Apostilled police clearance, accommodation proof, and health coverage",
    ],
    processSteps: [
      { title: "Points matrix evaluation", detail: "Score age, education, experience, and language criteria accurately." },
      { title: "Legalisation & translation", detail: "Arrange apostilles and certified German translations for all civil/academic files." },
      { title: "Consular or authority filing", detail: "Coordinate embassy Visa D or municipal authority submission steps." },
      { title: "Card collection", detail: "Outline Meldezettel registration and Red-White-Red Card issuance." },
    ],
    imageBrief: {
      slot: "Destination Plate — Austria",
      description:
        "Sunlit limestone colonnades and classical facades of Vienna's Ringstraße framed cleanly in quiet morning light.",
      lighting: "Warm golden morning light across pale stone",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/austria.webp",
      imageSrc: "/images/destinations/austria.jpg",
      imageAlt: "Classical Viennese limestone boulevard and modern architectural facade in morning light",
      tone: "ivory",
    },
  },
  {
    slug: "france",
    name: "France",
    cityRef: "Paris & Lyon",
    region: "Western Europe",
    track: "skilled",
    featured: false,
    summary:
      "Multi-year Talent Passport (Passeport Talent) and EU Blue Card routes tailored for qualified specialists, founders, and executives.",
    editorialLine: "Multi-year residence security for qualified talent and global leaders.",
    pathways: ["Talent Passport (Passeport Talent)", "EU Blue Card"],
    skilledPrograms: ["Talent Passport (Passeport Talent)", "EU Blue Card"],
    bestSuitedFor:
      "Qualified professionals, innovative founders, researchers, and corporate transferees",
    keyDependency:
      "Meeting Talent Passport category thresholds or French EU Blue Card salary criteria",
    overview: [
      "France's Talent Passport (Passeport Talent) and EU Blue Card provide multi-year residence privileges and streamlined family accompaniment for qualified specialists, engineers, executives, and founders.",
      "We organise France-Visas dossiers, certified French translations, and OFII/prefecture post-arrival steps.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence card",
      "French employment contract or Talent Passport category dossier",
      "Master's / Bachelor's degree and professional track-record evidence",
      "CERFA work authorisation / employer confirmation where applicable",
    ],
    processSteps: [
      { title: "Category & threshold review", detail: "Select the exact Passeport Talent sub-category or EU Blue Card route." },
      { title: "France-Visas dossier", detail: "Prepare online France-Visas registration and supporting translations." },
      { title: "Consular appointment", detail: "Guide TLS/VFS biometric submission in the UAE." },
      { title: "Prefecture transition", detail: "Outline post-arrival ANEF residence card validation." },
    ],
    imageBrief: {
      slot: "Destination Plate — France",
      description:
        "Haussmannian cream limestone facades along a serene Parisian avenue bathed in soft morning daylight.",
      lighting: "Soft champagne morning light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/france.webp",
      imageSrc: "/images/imported/europe.jpg",
      imageAlt: "Sunlit Parisian street leading toward the Eiffel Tower at golden hour",
      tone: "ivory",
    },
  },
  {
    slug: "spain",
    name: "Spain",
    cityRef: "Madrid & Barcelona",
    region: "Southern Europe",
    track: "skilled",
    featured: false,
    summary:
      "Fast-track Highly Qualified Professional (HQP) Visa under Spain's Entrepreneurs Law alongside the Job Search Visa.",
    editorialLine: "Mediterranean dynamism backed by fast-track UGE skilled authorisations.",
    pathways: ["Highly Qualified Professional (HQP) Visa", "Job Search Visa"],
    skilledPrograms: [
      "Highly Qualified Professional (HQP) Visa",
      "Job Search Visa",
    ],
    bestSuitedFor:
      "Managers, technical specialists, and graduates targeting Spain's HQP or Job Search tracks",
    keyDependency:
      "UGE-CE Large Companies Unit authorisation (HQP) or eligible degree/financial readiness",
    overview: [
      "Spain's Highly Qualified Professional (HQP) framework allows sponsoring firms to secure rapid UGE work-residence authorisation prior to consular visa issuance, while the Job Search Visa supports eligible graduates seeking skilled roles in Spain.",
      "We coordinate apostilled criminal clearances, sworn Spanish translations, and BLS/consular filings.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "UGE-CE HQP resolution or Job Search eligibility evidence",
      "Sworn-translated & apostilled police clearance and degree certificates",
      "Private medical insurance and financial means documentation",
    ],
    processSteps: [
      { title: "HQP or Job Search review", detail: "Confirm UGE authorisation criteria or Job Search eligibility." },
      { title: "Sworn translation & apostille", detail: "Prepare UAE/home-country police clearances and diplomas." },
      { title: "Consular visa filing", detail: "Coordinate official Spanish visa submission." },
      { title: "TIE & NIE onboarding", detail: "Outline post-arrival fingerprint appointment and TIE card pickup." },
    ],
    imageBrief: {
      slot: "Destination Plate — Spain",
      description:
        "Warm limestone neoclassical colonnades in central Madrid illuminated by clear morning sunlight, calm architectural symmetry.",
      lighting: "Bright Mediterranean morning sunlight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/spain.webp",
      tone: "ivory",
    },
  },
  {
    slug: "estonia",
    name: "Estonia",
    cityRef: "Tallinn & Tartu",
    region: "Northern Europe",
    track: "skilled",
    featured: false,
    summary:
      "Digital-first Temporary Residence Permit for Employment and Startup / Top Specialist Visa routes in Europe's premier e-governance hub.",
    editorialLine: "Digital administration built for founders, engineers, and top specialists.",
    pathways: [
      "Temporary Residence Permit for Employment",
      "Startup / Top Specialist Visa",
    ],
    skilledPrograms: [
      "Temporary Residence Permit for Employment",
      "Startup / Top Specialist Visa",
    ],
    bestSuitedFor:
      "Software engineers, startup employees, and top specialists relocating to Tallinn or Tartu",
    keyDependency:
      "Estonian Startup Committee approval (for Startup route) or PBGB Top Specialist salary threshold",
    overview: [
      "Estonia combines streamlined digital state services with dedicated routes for Temporary Residence Permit for Employment and Startup / Top Specialist professionals.",
      "We guide short-term employment registration, PBGB residence permit filings, and consular submission steps.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Estonian employer contract and Startup Committee / salary threshold proof",
      "Educational/qualification records and CV",
      "Official PBGB forms and insurance confirmation",
    ],
    processSteps: [
      { title: "Route & threshold check", detail: "Verify Top Specialist salary multiplier, Startup status, or standard TRP." },
      { title: "Employer & PBGB prep", detail: "Align employer invitations and personal documents cleanly." },
      { title: "Embassy submission", detail: "Coordinate official biometric filing at the designated mission." },
      { title: "e-Residency / ID pickup", detail: "Outline Estonian ID card collection and local registration." },
    ],
    imageBrief: {
      slot: "Destination Plate — Estonia",
      description:
        "Crisp contemporary glass and limestone facade in Tallinn paired with Nordic morning sky and clean minimal lines.",
      lighting: "Clear Baltic daylight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/estonia.webp",
      tone: "pearl",
    },
  },
  {
    slug: "czechia",
    name: "Czech Republic",
    cityRef: "Prague & Brno",
    region: "Central Europe",
    track: "skilled",
    featured: false,
    summary:
      "Single Employee Card and EU Blue Card frameworks uniting work authorisation and long-term residence in Central Europe.",
    editorialLine: "Architectural heritage meeting Central Europe's engineering and tech hubs.",
    pathways: ["Employee Card", "EU Blue Card"],
    skilledPrograms: ["Employee Card", "EU Blue Card"],
    bestSuitedFor:
      "Engineers, IT specialists, and corporate professionals with registered Czech vacancies",
    keyDependency:
      "MPSV central vacancy registration reference and embassy filing window",
    overview: [
      "The Czech Republic's Employee Card and EU Blue Card combine employment and long-term residence into a unified decision when backed by an eligible registered vacancy.",
      "We coordinate certified Czech translations, legalisations, and embassy appointment readiness.",
    ],
    typicalDocuments: [
      "Valid passport and proof of UAE legal residence",
      "Employment contract citing registered MPSV vacancy number",
      "Nostrified/recognised degree (for Blue Card) and attested criminal extract",
      "Proof of accommodation arranged in the Czech Republic",
    ],
    processSteps: [
      { title: "Vacancy & card check", detail: "Confirm whether the registered role fits Employee Card or EU Blue Card criteria." },
      { title: "Attestation & translation", detail: "Prepare certified Czech translations and apostilles/legalisations." },
      { title: "Embassy submission", detail: "Coordinate official booking windows and submission readiness." },
      { title: "Biometrics & card issue", detail: "Outline post-arrival MOI biometric steps for residence card collection." },
    ],
    imageBrief: {
      slot: "Destination Plate — Czech Republic",
      description:
        "Calm wide shot of classical Prague riverfront architecture in soft mist or bright pale stone courtyard arches—quiet, dignified, uncrowded.",
      lighting: "Diffused ivory morning light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/czechia.webp",
      tone: "pearl",
    },
  },
  {
    slug: "belgium",
    name: "Belgium",
    cityRef: "Brussels & Antwerp",
    region: "Western Europe",
    track: "skilled",
    featured: false,
    summary:
      "Regional Single Permit (Highly Qualified Worker) and EU Blue Card pathways across Brussels, Flanders, and Wallonia.",
    editorialLine: "At the institutional crossroads of Western Europe.",
    pathways: ["Single Permit (Highly Qualified Worker)", "EU Blue Card"],
    skilledPrograms: ["Single Permit (Highly Qualified Worker)", "EU Blue Card"],
    bestSuitedFor:
      "Highly qualified specialists, EU-institution contractors, and multinational corporate hires",
    keyDependency:
      "Regional labour approval + Federal Immigration Office Single Permit decision prior to Type D visa",
    overview: [
      "Belgium manages skilled immigration through a coordinated regional-federal Single Permit (Highly Qualified Worker) and the EU Blue Card, requiring clean alignment of medical certificates, police records, and degree recognition.",
      "We prepare personal documentation, attestations, and Type D visa steps once the Single Permit decision issues.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Belgian employment contract and Single Permit / Blue Card approval",
      "Recognised higher-education diploma and attested police clearance",
      "Official medical certificate and administrative fee receipt",
    ],
    processSteps: [
      { title: "Regional eligibility review", detail: "Verify Brussels, Flanders, or Wallonia salary threshold alignment." },
      { title: "Single Permit dossier", detail: "Compile medical, police, and academic attestations for employer filing." },
      { title: "Type D visa issuance", detail: "Guide embassy visa stamping once Annex 46/47 is granted." },
      { title: "Commune registration", detail: "Outline post-arrival municipal registration and A-card issuance." },
    ],
    imageBrief: {
      slot: "Destination Plate — Belgium",
      description:
        "Refined Brussels limestone neoclassical architecture and calm sunlit square geometry without crowds.",
      lighting: "Soft Western European morning light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/belgium.webp",
      imageSrc: "/images/imported/H_D_EU.png",
      imageAlt: "European Union flag flying before the European Parliament building",
      tone: "ivory",
    },
  },
  {
    slug: "finland",
    name: "Finland",
    cityRef: "Helsinki & Espoo",
    region: "Northern Europe",
    track: "skilled",
    featured: false,
    summary:
      "Fast-track Specialist Residence Permit and EU Blue Card routes via Enter Finland for engineering, research, and technology talent.",
    editorialLine: "Nordic engineering clarity with streamlined Enter Finland digital filings.",
    pathways: ["Specialist Residence Permit", "EU Blue Card"],
    skilledPrograms: ["Specialist Residence Permit", "EU Blue Card"],
    bestSuitedFor:
      "Tech specialists, researchers, and senior professionals hired by Finnish companies",
    keyDependency:
      "Enter Finland electronic submission, degree verification, and fast-track salary threshold",
    overview: [
      "Finland's Specialist Residence Permit and EU Blue Card offer clean digital workflows via Enter Finland, enabling skilled professionals and their families to relocate smoothly.",
      "We handle Enter Finland application accuracy, document legalisations, and VFS identification readiness.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Signed Finnish employment contract and employer Enter Finland terms",
      "University degree certificate and relevant specialist CV",
      "Legalised family civil documents where accompanying dependants apply",
    ],
    processSteps: [
      { title: "Specialist vs Blue Card check", detail: "Verify salary benchmark and fast-track eligibility." },
      { title: "Enter Finland filing", detail: "Prepare and verify online application and employer attachments." },
      { title: "Embassy identification", detail: "Coordinate biometric identification and original document verification." },
      { title: "Arrival & DVV registration", detail: "Outline residence card pickup and Finnish personal identity code registration." },
    ],
    imageBrief: {
      slot: "Destination Plate — Finland",
      description:
        "Minimalist white stone and timber architectural detail in Helsinki waterfront daylight, quiet and serene.",
      lighting: "Cool crisp Nordic sunlight",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/finland.webp",
      tone: "pearl",
    },
  },
  {
    slug: "sweden",
    name: "Sweden",
    cityRef: "Stockholm & Gothenburg",
    region: "Northern Europe",
    track: "skilled",
    featured: false,
    summary:
      "Skilled Swedish migration encompassing the Standard Work Permit, EU Blue Card, and advanced-degree Job-Seeker Permit.",
    editorialLine: "Nordic innovation ecosystems backed by structured Migrationsverket pathways.",
    pathways: [
      "Standard Work Permit",
      "EU Blue Card",
      "Job-Seeker Permit",
    ],
    skilledPrograms: [
      "Standard Work Permit",
      "EU Blue Card",
      "Job-Seeker Permit",
    ],
    bestSuitedFor:
      "Skilled professionals with Swedish job offers or advanced-degree holders applying under the Job-Seeker Permit",
    keyDependency:
      "Migrationsverket collective-agreement salary compliance or verified advanced degree + maintenance funds",
    overview: [
      "Sweden offers three core skilled pathways: the Standard Work Permit (grounded in Swedish collective-agreement conditions), the EU Blue Card, and the Job-Seeker Permit for holders of eligible advanced degrees seeking employment or business creation in Sweden.",
      "We verify salary benchmarks, insurance requirements, UHR degree recognition (where needed), and Migrationsverket digital submissions.",
    ],
    typicalDocuments: [
      "Valid passport and UAE residence permit",
      "Swedish offer of employment (Work Permit / Blue Card) or advanced degree + maintenance proof (Job-Seeker)",
      "Comprehensive health insurance confirmation",
      "Verified qualification transcripts and passport identity verification",
    ],
    processSteps: [
      { title: "Pathway eligibility audit", detail: "Assess Standard Work Permit, EU Blue Card, or Job-Seeker Permit fit." },
      { title: "Employer or financial prep", detail: "Verify Swedish contract/union alignment or Job-Seeker fund thresholds." },
      { title: "Migrationsverket filing", detail: "Submit digital dossier and guide embassy passport check." },
      { title: "UT-kort & arrival", detail: "Outline residence card collection and Skatteverket tax registration." },
    ],
    imageBrief: {
      slot: "Destination Plate — Sweden",
      description:
        "Calm editorial architectural frame of Stockholm's pale ochre waterfront buildings reflecting on still Baltic water.",
      lighting: "Clear northern afternoon light",
      aspect: "4:3 landscape",
      filename: "/public/images/destinations/sweden.webp",
      tone: "ivory",
    },
  },
];

export const UNSKILLED_DESTINATIONS = DESTINATIONS.filter(
  (d) => d.track === "unskilled" || d.track === "both"
);

export const SKILLED_DESTINATIONS = DESTINATIONS.filter(
  (d) => d.track === "skilled" || d.track === "both"
);

export const FEATURED_DESTINATIONS = DESTINATIONS.filter((d) => d.featured);

export function getDestinationBySlug(slug: string): Destination | undefined {
  if (slug === "czech-republic") {
    return DESTINATIONS.find((d) => d.slug === "czechia");
  }
  return DESTINATIONS.find((d) => d.slug === slug);
}

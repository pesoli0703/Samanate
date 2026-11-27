export const COMPANY = {
  name: "SAMANATE CONSTRUCTION LIMITED",
  shortName: "SAMANATE",
  tagline: "We Build Dreams Into Reality.",
  heroHeadline: "BUILDING THE FUTURE. ENGINEERING EXCELLENCE. DELIVERING DREAMS.",
  heroSubheadline:
    "From architectural design and building construction to civil engineering and infrastructure development, SAMANATE CONSTRUCTION LIMITED delivers professional solutions that transform ideas into lasting realities.",
  heroTrust: "Building & Civil Engineering | Project Management | Consultancy",
  overview:
    "SAMANATE CONSTRUCTION LIMITED is an indigenous Building and Civil Engineering company headquartered in Lagos, Nigeria. We are capable of executing the design and construction of virtually any conceivable project in the construction industry.",
  mission:
    "Our mission is to transform ideas, plans and architectural concepts into quality structures and functional infrastructure through professional expertise, innovative engineering and reliable project execution.",
  address:
    "Plot 11 Adigun Avenue, Ayodele Ipaye Street, Magodo Phase 1, Lagos 105102, Nigeria.",
  shortAddress: "Magodo Phase 1, Lagos 105102, Nigeria",
  phoneDisplay: "0802 752 8211",
  phoneHref: "tel:+2348027528211",
  whatsappNumber: "2348027528211",
  whatsappDefaultMessage:
    "Hello SAMANATE CONSTRUCTION LIMITED. I visited your website and would like to make an enquiry about your construction services.",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Plot+11+Adigun+Avenue,+Ayodele+Ipaye+Street,+Magodo+Phase+1,+Lagos+105102,+Nigeria",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Plot%2011%20Adigun%20Avenue,%20Magodo%20Phase%201,%20Lagos%20105102,%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=SAMANATE+CONSTRUCTION+LIMITED+Plot+11+Adigun+Avenue+Magodo+Phase+1+Lagos",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || COMPANY.whatsappDefaultMessage);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  code: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: "building-construction",
    code: "A",
    title: "Building & Construction",
    summary:
      "End-to-end delivery of residential, commercial, and institutional structures built to rigorous structural standards.",
    image: "/images/projects/site-concrete-slab-works.jpeg",
    imageAlt:
      "SAMANATE CONSTRUCTION LIMITED site team executing concrete mixing, timber formwork, and reinforced slab construction",
    services: [
      {
        name: "Building Construction",
        description:
          "Full-scope structural and general contracting executed with disciplined site supervision, quality concrete works, and verified materials.",
      },
      {
        name: "Building Development",
        description:
          "Strategic delivery of multi-unit and standalone developments designed for long-term structural integrity and market value.",
      },
      {
        name: "Residential Developments",
        description:
          "Bespoke family residences, contemporary duplexes, and residential estates crafted with precision across Lagos and beyond.",
      },
      {
        name: "Commercial Developments",
        description:
          "Purpose-built commercial complexes, offices, retail spaces, and mixed-use facilities engineered for operational efficiency.",
      },
      {
        name: "Design and Build",
        description:
          "Single-point accountability uniting architectural design, structural engineering, and site construction under one coordinated team.",
      },
      {
        name: "Design and Construction",
        description:
          "Seamless translation of architectural concepts into buildable technical documentation and completed physical structures.",
      },
      {
        name: "Architectural Design",
        description:
          "Contemporary architectural concept design, spatial planning, 3D visualization, and working construction drawings.",
      },
      {
        name: "Remodelling",
        description:
          "Thoughtful structural and spatial reconfigurations that adapt existing buildings to modern residential or commercial needs.",
      },
      {
        name: "Refurbishment",
        description:
          "Comprehensive restoration, facade upgrading, and building systems renewal to extend asset lifespan and performance.",
      },
      {
        name: "Demolition",
        description:
          "Controlled, safety-first site clearance and structural dismantling preparing plots cleanly for new construction.",
      },
    ],
  },
  {
    id: "civil-engineering",
    code: "B",
    title: "Civil Engineering",
    summary:
      "Resilient substructure, reinforced concrete, roadworks, drainage, and technical planning built for demanding environments.",
    image: "/images/projects/structural-slab-rebar-mat.jpeg",
    imageAlt:
      "Dual-layer structural steel reinforcement mat and foundation starter columns inspected on site",
    services: [
      {
        name: "Civil Engineering Projects",
        description:
          "Execution of civil infrastructure including substructures, retaining walls, access roads, culverts, and stormwater drainage systems.",
      },
      {
        name: "Civil Engineering Consultancy",
        description:
          "Technical advisory, feasibility evaluations, structural assessments, and engineering supervision across complex site conditions.",
      },
      {
        name: "Structural and Infrastructure Development",
        description:
          "Heavy reinforced concrete frames, raft and pile-cap foundations, and estate-wide engineering infrastructure.",
      },
      {
        name: "Quantity Surveying",
        description:
          "Accurate bills of quantities, cost estimation, tender documentation, and ongoing project cost control.",
      },
      {
        name: "Construction Planning",
        description:
          "Detailed programme scheduling, resource sequencing, and critical-path coordination to keep delivery predictable.",
      },
    ],
  },
  {
    id: "project-management-consultancy",
    code: "C",
    title: "Project Management & Consultancy",
    summary:
      "Structured governance, procurement discipline, and technical oversight protecting timelines, cost, and build quality.",
    image: "/images/disciplines/engineering-planning.jpg",
    imageAlt:
      "Architectural and structural blueprints with scale ruler and safety helmet overlooking a construction site",
    services: [
      {
        name: "Project Management",
        description:
          "Dedicated coordination of contractors, schedules, site quality assurance, and stakeholder reporting from inception to handover.",
      },
      {
        name: "Consultancy Services",
        description:
          "Expert pre-construction, design review, and buildability guidance empowering clients to make informed capital decisions.",
      },
      {
        name: "Construction Consultancy",
        description:
          "Independent technical oversight covering contractor coordination, milestone verification, and construction quality compliance.",
      },
      {
        name: "Procurement Services",
        description:
          "Transparent sourcing, specification verification, and supply chain logistics for structural materials, equipment, and finishes.",
      },
      {
        name: "Technical Services",
        description:
          "Multidisciplinary engineering support, site inspections, and diagnostic troubleshooting across active building works.",
      },
    ],
  },
  {
    id: "public-health-engineering",
    code: "D",
    title: "Public Health Engineering",
    summary:
      "Sustainable water supply, treatment plants, and sewage management systems engineered for regulatory reliability.",
    image: "/images/disciplines/water-engineering.jpg",
    imageAlt:
      "Modern water treatment and public health engineering infrastructure with filtration vessels and industrial piping",
    services: [
      {
        name: "Public Health Engineering",
        description:
          "Integrated environmental and sanitary engineering systems supporting safe, hygienic residential and commercial developments.",
      },
      {
        name: "Water Facility Design",
        description:
          "Hydraulic sizing and engineering design of storage reservoirs, booster stations, and site reticulation networks.",
      },
      {
        name: "Water Treatment Solutions",
        description:
          "Design and installation of multi-stage filtration and purification plants delivering clean, potable water supply.",
      },
      {
        name: "Sewage Treatment Solutions",
        description:
          "Engineered wastewater and sewage treatment units designed for reliable effluent management and environmental care.",
      },
      {
        name: "Water and Sewage Infrastructure",
        description:
          "Complete underground piping, manholes, drainage channels, and pumping infrastructure for buildings and estates.",
      },
    ],
  },
  {
    id: "interior-finishing-works",
    code: "E",
    title: "Interior & Finishing Works",
    summary:
      "Refined interior architecture, precision surface trades, and durable MEP fixture installations that complete every space.",
    image: "/images/disciplines/interior-finishing.jpg",
    imageAlt:
      "Refined contemporary interior living space with polished porcelain flooring, recessed ceiling lighting, and custom joinery",
    services: [
      {
        name: "Interior Design",
        description:
          "Cohesive interior layouts, lighting concepts, material palettes, and bespoke joinery tailored to modern living and work.",
      },
      {
        name: "Interior Decorating",
        description:
          "Curated surface finishes, wall treatments, and spatial styling that elevate architectural interiors.",
      },
      {
        name: "Flooring Installation and Repair",
        description:
          "Precision laying, levelling, and restoration of porcelain, granite, hardwood, and engineered flooring systems.",
      },
      {
        name: "Tile Installation and Replacement",
        description:
          "Accurate wall and floor tiling with clean grout lines, waterproofing membranes, and durable adhesives.",
      },
      {
        name: "Drywall Installation and Repair",
        description:
          "Smooth partition walls, acoustic linings, and flush-finished gypsum ceilings prepared for clean architectural lighting.",
      },
      {
        name: "Exterior Painting",
        description:
          "Weather-resistant surface preparation, priming, and protective exterior coatings built for coastal Lagos conditions.",
      },
      {
        name: "Plumbing Fixture Installation",
        description:
          "Clean installation and pressure-tested commissioning of sanitary wares, concealed cisterns, mixers, and kitchen fittings.",
      },
      {
        name: "Water Fixture Repairs",
        description:
          "Prompt diagnostic repair and component replacement for valves, taps, supply lines, and domestic water fittings.",
      },
    ],
  },
];

export const ALL_SERVICE_NAMES = SERVICE_CATEGORIES.flatMap((c) =>
  c.services.map((s) => s.name)
);

export type PortfolioCategory =
  | "All"
  | "Building Construction"
  | "Residential Developments"
  | "Commercial Developments"
  | "Civil Engineering"
  | "Architectural Designs"
  | "Interior Designs"
  | "Water and Sewage Engineering";

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All",
  "Building Construction",
  "Residential Developments",
  "Commercial Developments",
  "Civil Engineering",
  "Architectural Designs",
  "Interior Designs",
  "Water and Sewage Engineering",
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  tags: Exclude<PortfolioCategory, "All">[];
  visualType: string;
  description: string;
  image: string;
  width: number;
  height: number;
  featuredOnHome?: boolean;
  isAuthenticUpload: boolean;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "twin-three-storey-duplexes",
    title: "Twin Multi-Storey Residential Duplex Design",
    category: "Residential Developments",
    tags: ["Residential Developments", "Architectural Designs", "Building Construction"],
    visualType: "Architectural Visualization",
    description:
      "Contemporary multi-level twin duplex architectural concept featuring vertical shading louvres, stone-clad piers, recessed balconies, and gated perimeter frontage.",
    image: "/images/projects/twin-three-storey-duplexes.jpeg",
    width: 1289,
    height: 956,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "podium-x-commercial",
    title: "Podium X Commercial Complex Concept",
    category: "Commercial Developments",
    tags: ["Commercial Developments", "Architectural Designs", "Building Construction"],
    visualType: "Commercial 3D Design",
    description:
      "Modern commercial facility architectural visualization combining a swept metallic porte-cochere canopy, geometric structural lattice screen, and expansive paved forecourt.",
    image: "/images/projects/podium-x-commercial-complex.jpeg",
    width: 1289,
    height: 687,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "site-concrete-slab-works",
    title: "Active Concrete Batching & Suspended Slab Works",
    category: "Building Construction",
    tags: ["Building Construction", "Civil Engineering"],
    visualType: "Site Construction Photography",
    description:
      "On-site structural concreting operations showcasing coordinated site personnel, timber slab formwork, concrete mixing equipment, and suspended deck reinforcement.",
    image: "/images/projects/site-concrete-slab-works.jpeg",
    width: 1289,
    height: 702,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "structural-slab-rebar",
    title: "Reinforced Structural Slab Steel Mat",
    category: "Civil Engineering",
    tags: ["Civil Engineering", "Building Construction"],
    visualType: "Structural Engineering Site Photo",
    description:
      "Double-layer structural steel reinforcement mat and starter column cages laid out and inspected across the full building footprint prior to concrete placement.",
    image: "/images/projects/structural-slab-rebar-mat.jpeg",
    width: 1289,
    height: 930,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "contemporary-semi-detached-duplex",
    title: "Contemporary Semi-Detached Duplex Elevation",
    category: "Architectural Designs",
    tags: ["Architectural Designs", "Residential Developments"],
    visualType: "Architectural Visualization",
    description:
      "Balanced semi-detached residential architecture pairing crisp horizontal slabs, frameless glass balustrades, vertical screening fins, and warm timber cladding.",
    image: "/images/projects/contemporary-semi-detached-duplex.jpeg",
    width: 1289,
    height: 711,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "foundation-beam-formwork",
    title: "Deep Foundation Beam Formwork & Bracing",
    category: "Civil Engineering",
    tags: ["Civil Engineering", "Building Construction"],
    visualType: "Substructure Engineering Site Photo",
    description:
      "Precision-aligned substructure beam shuttering with diagonal timber raking shores and reinforced concrete starter columns prepared for foundation casting.",
    image: "/images/projects/foundation-beam-formwork.jpeg",
    width: 1289,
    height: 838,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "superstructure-beam-shoring",
    title: "Superstructure Roof Beam Formwork & Shoring",
    category: "Building Construction",
    tags: ["Building Construction", "Civil Engineering"],
    visualType: "Site Execution Photography",
    description:
      "Elevated reinforced concrete fascia and roof-beam formwork supported by multi-tier structural props and temporary site access stairways.",
    image: "/images/projects/superstructure-beam-shoring.jpeg",
    width: 1289,
    height: 726,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "two-storey-brick-residence",
    title: "Two-Storey Brick & Stucco Residence Design",
    category: "Residential Developments",
    tags: ["Residential Developments", "Architectural Designs"],
    visualType: "Architectural Visualization",
    description:
      "Detached two-storey residence visualization combining warm cream render, terracotta brick facade accents, recessed window surrounds, and a cantilevered upper terrace.",
    image: "/images/projects/two-storey-brick-residence.jpeg",
    width: 1289,
    height: 660,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "executive-contemporary-bungalow",
    title: "Executive Contemporary Bungalow Concept",
    category: "Architectural Designs",
    tags: ["Architectural Designs", "Residential Developments"],
    visualType: "Architectural Visualization",
    description:
      "Single-storey residential concept crowned with a steep stone-coated shingle hipped roof, recessed arched entry porch, and interlocking paved forecourt.",
    image: "/images/projects/executive-contemporary-bungalow.jpeg",
    width: 1289,
    height: 951,
    featuredOnHome: true,
    isAuthenticUpload: true,
  },
  {
    id: "interior-finishing-concept",
    title: "Contemporary Residential Interior & Finishing Scope",
    category: "Interior Designs",
    tags: ["Interior Designs"],
    visualType: "Representative Discipline Visual",
    description:
      "Illustrative showcase of interior finishing standards encompassing large-format porcelain flooring, flush drywall ceilings, ambient lighting, and custom joinery.",
    image: "/images/disciplines/interior-finishing.jpg",
    width: 1408,
    height: 768,
    featuredOnHome: false,
    isAuthenticUpload: false,
  },
  {
    id: "water-sewage-treatment-scope",
    title: "Water & Sewage Treatment Infrastructure Scope",
    category: "Water and Sewage Engineering",
    tags: ["Water and Sewage Engineering", "Civil Engineering"],
    visualType: "Representative Discipline Visual",
    description:
      "Illustrative representation of public health engineering capabilities covering concrete treatment basins, pressure filtration vessels, and piped reticulation.",
    image: "/images/disciplines/water-engineering.jpg",
    width: 1408,
    height: 768,
    featuredOnHome: false,
    isAuthenticUpload: false,
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: "Integrated Construction Solutions",
    description:
      "We bring design, engineering, procurement and construction services together to provide coordinated project delivery.",
  },
  {
    title: "Professional Expertise",
    description:
      "Our multidisciplinary approach covers building construction, civil engineering and technical consultancy.",
  },
  {
    title: "Project-Focused Approach",
    description:
      "We understand that every project has different requirements and work towards solutions that meet its objectives.",
  },
  {
    title: "Quality and Reliability",
    description:
      "We are committed to professional workmanship, attention to detail and dependable project execution.",
  },
  {
    title: "Comprehensive Technical Services",
    description:
      "From architectural design to public health engineering, we provide a broad range of construction-related services.",
  },
] as const;

export const CONSTRUCTION_PROCESS = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We understand your vision, requirements and project objectives.",
  },
  {
    step: "02",
    title: "Planning & Design",
    description:
      "We develop the appropriate design, technical plans and project strategy.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "We coordinate the necessary resources and execute the project professionally.",
  },
  {
    step: "04",
    title: "Project Delivery",
    description:
      "We work towards delivering a completed project that meets the agreed requirements.",
  },
] as const;

export interface GoogleReview {
  reviewer: string;
  rating: number;
  quote?: string;
  positiveFeedback?: string[];
  servicesMentioned?: string[];
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    reviewer: "Olugbenga Ajayi",
    rating: 5,
    quote:
      "“I will recommend Samanate Construction any day, anytime. A dynamic entity you can rely on when it comes to construction, consultation and other facet of…”",
  },
  {
    reviewer: "Grace Oyetunde",
    rating: 2,
    positiveFeedback: [
      "Responsiveness",
      "Punctuality",
      "Quality",
      "Professionalism",
      "Value",
    ],
  },
  {
    reviewer: "A. Adagbon Kingsley",
    rating: 5,
    positiveFeedback: [
      "Responsiveness",
      "Punctuality",
      "Quality",
      "Professionalism",
      "Value",
    ],
    servicesMentioned: ["Remodelling", "Drywall Installation", "Flooring"],
  },
];

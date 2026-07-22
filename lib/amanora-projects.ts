import type { Property } from "@/types";

export type AmanoraProject = {
  slug: string;
  name: string;
  type: string;
  status: string;
  completionYear: number | null;
  expectedPossession?: string;
  floorCount?: number | null | Record<string, number> | { min: number; max: number };
  towerCount?: number;
  unitCount?: number;
  towerNumbers?: number[];
  heightMeters?: number;
  configurations: string[];
  sizeRangeSqFt?: {
    min: number;
    max: number;
    basis: string;
  };
  amenities: string[];
  highlights?: string[];
  rera?: string[];
  verification?: string;
  sources: string[];
};

export const amanoraTownship = {
  location: "Amanora Park Town, Hadapsar-Kharadi Bypass, Pune 411028",
  lastVerified: "2026-07-19",
  sharedFeatures: [
    "400+ acre integrated township",
    "Smart access cards",
    "Assured electricity infrastructure",
    "24x7 township security and CCTV coverage",
    "Schools, shopping, healthcare and fire-station infrastructure",
    "Amanora Mall and township open spaces"
  ]
};

export const amanoraProjects: AmanoraProject[] = [
  {
    slug: "future-towers",
    name: "Future Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: 2016,
    floorCount: null,
    configurations: ["Studio", "1 BHK", "2 BHK", "3 BHK", "4 BHK"],
    sizeRangeSqFt: { min: 527, max: 2372, basis: "saleable/super built-up" },
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Landscaped open spaces",
      "Power backup",
      "Security"
    ],
    highlights: ["Iconic MVRDV-designed megastructure", "Occupation certificate received"],
    verification: "Floor count and exact wing count require society/developer confirmation.",
    sources: [
      "https://amanora.com/residential-projects/",
      "https://www.magicbricks.com/amanora-future-towers-floor-plan-amanora-park-town-pune-pdpid-4d4235303833363736"
    ]
  },
  {
    slug: "trendy-towers",
    name: "Trendy Towers / Trendy Homes",
    type: "Apartments",
    status: "Ready to move",
    completionYear: null,
    floorCount: 20,
    towerCount: 6,
    configurations: ["2 BHK", "2.5 BHK", "3 BHK"],
    sizeRangeSqFt: {
      min: 650,
      max: 1070,
      basis: "reported saleable/built-up; verify per unit"
    },
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "24x7 water",
      "24x7 security",
      "CCTV surveillance",
      "Lifts"
    ],
    verification:
      "Original brochure reports six 20-storey towers; completion year needs society records.",
    sources: [
      "https://housing-is-01.s3.amazonaws.com/6a32315a/9168e017dee4177f634ed2d1c8d1bb69/original.pdf",
      "https://housing.com/in/buy/projects/page/220076-amanora-trendy-homes-by-amanora-group-in-hadapsar"
    ]
  },
  {
    slug: "desire-towers",
    name: "Desire Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: null,
    floorCount: null,
    configurations: ["1 BHK", "2 BHK"],
    sizeRangeSqFt: { min: 560, max: 1093, basis: "saleable" },
    amenities: [
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Clubhouse",
      "Power backup",
      "Covered parking",
      "Security",
      "Lifts"
    ],
    verification:
      "Exact number of towers, floors and completion year require society/developer confirmation.",
    sources: [
      "https://www.commonfloor.com/amanora-desire-tower-pune/povp-w89pvs",
      "https://www.nobroker.in/amanora-desire-tower-hadapsar_pune-prjt-5e972ea4a5a1662dac0a94cd"
    ]
  },
  {
    slug: "aspire-towers",
    name: "Aspire Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: null,
    floorCount: null,
    configurations: ["2 BHK", "3 BHK", "4 BHK"],
    sizeRangeSqFt: { min: 1093, max: 3315, basis: "saleable" },
    amenities: [
      "Swimming pool",
      "Gymnasium",
      "Clubhouse",
      "Children's play area",
      "Landscaped areas",
      "Security",
      "Power backup"
    ],
    verification:
      "Public listings describe the project as more than 10 years old in 2026; exact completion and floors require confirmation.",
    sources: [
      "https://www.squareyards.com/projects-by-amanora-group-in-pune",
      "https://www.99acres.com/amanora-aspire-towers-hadapsar-pune-npxid-r30686"
    ]
  },
  {
    slug: "sterling-towers",
    name: "Sterling Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: 2020,
    floorCount: null,
    configurations: ["1 BHK", "2 BHK", "3 BHK", "4 BHK"],
    sizeRangeSqFt: {
      min: 550,
      max: 1420,
      basis: "reported saleable; phase-specific"
    },
    amenities: [
      "Gymnasium",
      "Children's play area",
      "Community hall",
      "Sports facilities",
      "Landscaping",
      "CCTV",
      "24x7 security",
      "Power backup",
      "Lifts"
    ],
    verification:
      "2020 date applies to the R4 listing; older Sterling phases may have earlier completion dates.",
    sources: [
      "https://housing.com/in/buy/projects/page/55576-amanora-sterling-towers-r4-by-amanora-group-in-hadapsar",
      "https://www.aurumproptech.in/pulse/properties/pune/hadapsar/amanora-group-sterling-towers-r4-670119"
    ]
  },
  {
    slug: "adreno-towers",
    name: "Adreno Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: 2022,
    floorCount: null,
    towerCount: 5,
    configurations: ["1 BHK", "2 BHK", "3 BHK", "4 BHK"],
    sizeRangeSqFt: {
      min: 808,
      max: 1178,
      basis: "reported; larger configurations need verification"
    },
    amenities: [
      "Eight activity arenas",
      "Swimming pool",
      "Gymnasium",
      "Tennis court",
      "Jogging track",
      "Clubhouse",
      "Indoor games",
      "Children's play area",
      "Landscaped park"
    ],
    highlights: ["Active-lifestyle concept", "Three-side-open tower design"],
    rera: ["P52100001822"],
    verification:
      "Sources differ between March 2021 and March 2022 possession; 2022 is the conservative project completion value.",
    sources: [
      "https://amanora.com/blog/amanora-s-active-lifestyle-homes-are-nearing-possession/",
      "https://www.magicbricks.com/amanora-adreno-towers-amenities-amanora-park-town-pune-pdpid-4d4235303833363734"
    ]
  },
  {
    slug: "neo-towers",
    name: "Neo Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: 2019,
    floorCount: { min: 28, max: 32 },
    towerCount: 4,
    unitCount: 574,
    configurations: ["1 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK"],
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Multipurpose room",
      "Sports facilities",
      "Jogging track",
      "Landscaping",
      "Power backup"
    ],
    highlights: ["Designed by P&T Singapore", "Modern architecture near Amanora Town Centre"],
    rera: ["P52100000447"],
    sources: [
      "https://web.p-t-group.com/en/project-detail.php?projects_category_id=&projects_id=254&projects_name=Amanora-Park-Town%2C-Pune%2C-India",
      "https://housing.com/in/buy/projects/page/42689-amanora-neo-towers-by-amanora-group-in-hadapsar"
    ]
  },
  {
    slug: "gold-towers",
    name: "Gold Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: 2024,
    floorCount: 32,
    towerCount: 2,
    configurations: ["1 BHK", "1.5 BHK", "2 BHK", "3 BHK", "4 BHK"],
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Landscaped areas",
      "Security",
      "Power backup"
    ],
    rera: ["P52100017612"],
    verification: "Configuration mix varies by phase/inventory; verify individual listing carpet area.",
    sources: [
      "https://amanora.com/",
      "https://www.magicbricks.com/amanora-gold-towers-amanora-park-town-pune-pdpid-4d4235313137323435"
    ]
  },
  {
    slug: "ascent-towers",
    name: "Ascent Towers",
    type: "Apartments",
    status: "Ready to move / phased completion",
    completionYear: null,
    floorCount: null,
    configurations: ["2 BHK", "3 BHK", "4 BHK"],
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Landscaped podium",
      "Security",
      "Power backup"
    ],
    rera: ["P52100030032"],
    verification:
      "RERA number is confirmed for Towers 48-49; floors and completion date should be taken from the latest OC/RERA record.",
    sources: ["https://amanora.com/residential-projects/"]
  },
  {
    slug: "crown-towers",
    name: "Crown Towers",
    type: "Apartments and duplexes",
    status: "Under construction",
    completionYear: null,
    expectedPossession: "2026-12",
    floorCount: null,
    towerCount: 2,
    unitCount: 304,
    configurations: ["2 BHK", "2.5 BHK", "3 BHK", "4 BHK", "Duplex"],
    sizeRangeSqFt: { min: 775, max: 1753, basis: "carpet" },
    amenities: [
      "250 m jogging park",
      "Outdoor fitness area",
      "Indoor gymnasium",
      "Jacuzzi",
      "Swimming pool",
      "Kids' pool",
      "Multipurpose hall",
      "Play court",
      "Barbecue pits",
      "Games room",
      "Children's play area",
      "Two-level podium"
    ],
    rera: ["P52100047454"],
    sources: [
      "https://amanora.com/blog/living-royal-life-crown-towers/",
      "https://www.magicbricks.com/amanora-crown-towers-amenities-hadapsar-pune-pdpid-4d4235333537353935"
    ]
  },
  {
    slug: "gateway-towers-i",
    name: "Gateway Towers I",
    type: "Luxury apartments",
    status: "Ready to move / some phase records vary",
    completionYear: 2018,
    floorCount: 45,
    heightMeters: 150,
    configurations: ["1.5 BHK", "2 BHK", "2.5 BHK", "3 BHK", "3.5 BHK", "4 BHK"],
    amenities: [
      "White Lotus clubs",
      "Three swimming pools",
      "Sky lounge on 35th floor",
      "Private pools in select residences",
      "Green terraces",
      "Sky bridges",
      "Home automation",
      "Digital locks",
      "Piped gas with leak detection"
    ],
    highlights: ["150 m landmark towers", "High-rise architecture award"],
    verification:
      "2018 corresponds to Towers 98-99 listing; other Gateway towers/phases may have different completion dates.",
    sources: [
      "https://amanora.com/blog/5-projects-in-pune-by-amanora-to-look-out-for-in-2020/",
      "https://amanora.com/blog/make-way-for-gateway-s-new-towers/"
    ]
  },
  {
    slug: "gateway-towers-ii",
    name: "Gateway Towers II",
    type: "Luxury apartments and duplexes",
    status: "Under construction",
    completionYear: null,
    expectedPossession: "2030-04",
    towerNumbers: [101, 102, 103],
    floorCount: { tower101: 50, tower102: 30, tower103: 30 },
    configurations: ["2 BHK", "2.5 BHK", "3.5 BHK", "4 BHK", "5 BHK", "Duplex"],
    amenities: [
      "Business lounge",
      "Pickleball court",
      "Half basketball court",
      "Cricket net",
      "Pet park",
      "Playground",
      "Large swimming pool",
      "Whirlpool",
      "Tropical pool",
      "Kids' pool",
      "Senior citizens' zone",
      "Hammock garden",
      "Family pavilion",
      "Rooftop privileges"
    ],
    rera: ["P52100079477"],
    verification:
      "RERA shown by developer for Towers 102-103; Tower 101 phase registration should be verified separately.",
    sources: [
      "https://amanora.com/residential-project/gateway-towers-2/",
      "https://www.magicbricks.com/amanora-gateway-towers-2-amanora-park-town-pune-pdpid-4d4235343331323737"
    ]
  },
  {
    slug: "metro-towers",
    name: "Metro Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: null,
    floorCount: null,
    unitCount: 422,
    configurations: ["Studio", "1 RK", "1 BHK"],
    sizeRangeSqFt: { min: 320, max: 646, basis: "reported; verify unit document" },
    amenities: [
      "Gymnasium",
      "Swimming pool",
      "Children's pool",
      "Badminton court",
      "Tennis court",
      "Children's play areas",
      "Security",
      "Power backup"
    ],
    highlights: ["CNBC Awaaz city-level Best Affordable Housing award"],
    verification:
      "Listings conflict between 12 and 21 floors; do not publish a floor count until tower-wise confirmation.",
    sources: [
      "https://www.squareyards.com/projects-by-amanora-group-in-pune",
      "https://en.wikipedia.org/wiki/Amanora_Park_Town"
    ]
  },
  {
    slug: "elevate-towers",
    name: "Elevate Towers",
    type: "Apartments / two-key residences",
    status: "Ready to move / phase-specific",
    completionYear: null,
    floorCount: 23,
    towerCount: 2,
    configurations: [],
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Landscaped areas",
      "Children's play area",
      "Security",
      "Power backup"
    ],
    highlights: [
      "India's first two-key concept apartments, as marketed by developer",
      "Two basement parking levels"
    ],
    verification: "Configuration, possession and RERA phase need confirmation before publication.",
    sources: [
      "https://amanora.com/",
      "https://www.magicbricks.com/Amanora-Park-Town-in-Pune-Overview"
    ]
  },
  {
    slug: "victory-towers",
    name: "Victory Towers",
    type: "Apartments",
    status: "Ready to move",
    completionYear: null,
    floorCount: null,
    configurations: ["2 BHK", "3 BHK"],
    sizeRangeSqFt: { min: 788, max: 950, basis: "reported saleable" },
    amenities: [
      "Clubhouse",
      "Swimming pool",
      "Gymnasium",
      "Children's play area",
      "Landscaped areas",
      "Security",
      "Power backup"
    ],
    verification:
      "Developer lists the project but public sources do not reliably establish floors or completion year.",
    sources: [
      "https://amanora.com/residential-projects/",
      "https://www.squareyards.com/projects-by-amanora-group-in-pune"
    ]
  },
  {
    slug: "sweet-water-villas",
    name: "Sweet Water Villas",
    type: "Villas",
    status: "Ready to move / phase-specific",
    completionYear: null,
    floorCount: null,
    configurations: ["4 BHK", "5 BHK", "7 BHK"],
    amenities: [
      "26-acre garden access",
      "Customisable villa options",
      "Township clubhouse and sports amenities",
      "Security",
      "Power and water infrastructure"
    ],
    highlights: ["Designed by P&T Singapore", "Eco-housing design criteria"],
    rera: ["P52100004890"],
    verification: "Included for completeness although it is not a tower community.",
    sources: [
      "https://amanora.com/blog/5-projects-in-pune-by-amanora-to-look-out-for-in-2020/",
      "https://amanora.com/residential-projects/"
    ]
  },
  {
    slug: "arbano-towers",
    name: "Arbano Towers",
    type: "Apartments",
    status: "Under construction",
    completionYear: null,
    floorCount: null,
    configurations: [],
    amenities: [],
    rera: ["P52100052019"],
    verification:
      "Official developer listing confirms the project and RERA number; verify whether every phase lies inside Amanora Park Town before publishing under this locality.",
    sources: ["https://amanora.com/residential-projects/"]
  }
];

const currentYear = 2026;

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function projectTokens(project: AmanoraProject) {
  const names = [project.name, project.slug.replace(/-/g, " ")];

  if (project.slug === "neo-towers") names.push("amanora neo towers");
  if (project.slug === "future-towers") names.push("amanora future towers");
  if (project.slug === "gold-towers") names.push("amanora gold towers");
  if (project.slug === "ascent-towers") names.push("amanora ascent towers", "ascent avenue");
  if (project.slug === "adreno-towers") names.push("amanora adreno towers");
  if (project.slug === "crown-towers") names.push("amanora crown towers");
  if (project.slug === "gateway-towers-i") names.push("gateway towers 1", "gateway towers i");
  if (project.slug === "gateway-towers-ii") names.push("gateway towers 2", "gateway towers ii");
  if (project.slug === "arbano-towers") names.push("amanora arbano towers");

  return names.map(normalize);
}

export function getAmanoraProjectForProperty(property: Property) {
  const haystack = normalize(
    [
      property.title,
      property.location,
      property.microLocation,
      property.description,
      ...property.landmarks
    ].join(" ")
  );

  return (
    amanoraProjects.find((project) =>
      projectTokens(project).some((token) => token && haystack.includes(token))
    ) ?? null
  );
}

export function getProjectAgeLabel(project: AmanoraProject) {
  if (!project.completionYear) return "Under construction / phase-wise";
  const age = Math.max(0, currentYear - project.completionYear);
  return `${age} years old`;
}

export function getPossessionLabel(project: AmanoraProject) {
  if (project.expectedPossession) {
    const [year, month] = project.expectedPossession.split("-");
    return `${month}/${year}`;
  }

  return project.status;
}

export function formatFloorCount(project: AmanoraProject) {
  const { floorCount } = project;

  if (typeof floorCount === "number") return `${floorCount} floors`;
  if (!floorCount) return "To be verified";
  if ("min" in floorCount && "max" in floorCount) {
    return `${floorCount.min}-${floorCount.max} floors`;
  }

  return Object.entries(floorCount)
    .map(([tower, floors]) => `${tower.replace("tower", "T")} ${floors} floors`)
    .join(", ");
}

export function formatSizeRange(project: AmanoraProject) {
  if (!project.sizeRangeSqFt) return "Unit-wise";
  return `${project.sizeRangeSqFt.min}-${project.sizeRangeSqFt.max} sq.ft.`;
}

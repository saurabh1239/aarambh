import type {
  Property,
  PropertyCategory,
  Service,
  Testimonial,
  WorkItem
} from "@/types";

export const siteConfig = {
  name: "Aarambh Realty",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  whatsappNumber: "919876543210",
  email: "hello@aarambhrealty.in",
  address:
    "Office 204, Business Avenue, Near Kharadi Bypass, Pune, Maharashtra",
  hours: "Monday to Saturday, 10:00 AM - 7:00 PM"
};

export const areasServed = [
  "Kharadi",
  "Hadapsar",
  "Baner",
  "Wakad",
  "Hinjawadi",
  "Viman Nagar",
  "Magarpatta",
  "NIBM",
  "Koregaon Park",
  "Amanora Park Town",
  "Sade Satra Nali",
  "Eon Free Zone",
  "Keshav Nagar",
  "Kalyani Nagar",
  "Amanora Park Town Sector R3",
  "Koregaon Park Annexe",
  "Mundhwa"
];

const apartmentImage =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85";
const livingImage =
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85";
const officeImage =
  "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85";
const shopImage =
  "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1400&q=85";
const commercialImage =
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85";
const premiumHomeImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85";
const showroomImage =
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86?auto=format&fit=crop&w=1400&q=85";
const constructionImage =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=85";

const baseProperties: Property[] = [
  {
    id: "ar-001",
    slug: "3-bhk-luxury-flat-kharadi",
    title: "3 BHK luxury flat in Kharadi",
    location: "Kharadi",
    microLocation: "EON IT Park belt",
    price: "₹1.68 Cr",
    budgetBand: "₹1 Cr - ₹2 Cr",
    category: "Residential Sale",
    intent: "Buy",
    propertyType: "Apartment",
    configuration: "3 BHK",
    carpetArea: "1,245 sq.ft.",
    status: "Available",
    image: apartmentImage,
    gallery: [apartmentImage, livingImage, premiumHomeImage],
    furnishing: "Semi-furnished",
    parking: "2 covered parkings",
    possession: "Ready to move",
    amenities: ["Clubhouse", "Gymnasium", "Swimming pool", "Power backup"],
    description:
      "A well-planned premium residence close to the Kharadi business district, suited for end-use buyers who want a stronger location profile and modern amenities.",
    landmarks: ["EON IT Park", "World Trade Center", "Kharadi Bypass"],
    featured: true,
    template: "residential"
  },
  {
    id: "ar-002",
    slug: "2-bhk-rental-flat-hadapsar",
    title: "2 BHK rental flat in Hadapsar",
    location: "Hadapsar",
    microLocation: "Amanora-Magarpatta corridor",
    price: "₹36,000 / month",
    budgetBand: "Rent under ₹50K",
    category: "Residential Rent",
    intent: "Rent",
    propertyType: "Apartment",
    configuration: "2 BHK",
    carpetArea: "830 sq.ft.",
    status: "Available",
    image: livingImage,
    gallery: [livingImage, apartmentImage, premiumHomeImage],
    furnishing: "Fully furnished",
    parking: "1 covered parking",
    possession: "Immediate",
    amenities: ["Modular kitchen", "Lift", "Security", "Children's play area"],
    description:
      "A ready-to-shift furnished flat with practical access to Hadapsar, Magarpatta, and major office hubs, ideal for working professionals and families.",
    landmarks: ["Amanora Mall", "Magarpatta City", "Seasons Mall"],
    featured: true,
    template: "residential"
  },
  {
    id: "ar-003",
    slug: "office-space-lease-viman-nagar",
    title: "Office space for lease in Viman Nagar",
    location: "Viman Nagar",
    microLocation: "Airport road commercial belt",
    price: "₹1.45 L / month",
    budgetBand: "₹1 L - ₹2 L",
    category: "Commercial Lease",
    intent: "Commercial",
    propertyType: "Office",
    configuration: "Warm shell",
    carpetArea: "1,850 sq.ft.",
    status: "Available",
    image: officeImage,
    gallery: [officeImage, commercialImage, showroomImage],
    furnishing: "Warm shell",
    parking: "3 dedicated parkings",
    possession: "30 days",
    amenities: ["Grade A building", "High-speed lifts", "Power backup", "Security"],
    description:
      "Efficient office plate in a strong commercial catchment with convenient access for employees, clients, and airport-linked business travel.",
    landmarks: ["Pune Airport", "Phoenix Marketcity", "Symbiosis Road"],
    featured: true,
    template: "commercial"
  },
  {
    id: "ar-004",
    slug: "shop-for-sale-baner",
    title: "Shop for sale in Baner",
    location: "Baner",
    microLocation: "High street frontage",
    price: "₹2.35 Cr",
    budgetBand: "₹2 Cr+",
    category: "Shops",
    intent: "Commercial",
    propertyType: "Shop",
    configuration: "Ground floor retail",
    carpetArea: "520 sq.ft.",
    status: "Available",
    image: shopImage,
    gallery: [shopImage, showroomImage, commercialImage],
    furnishing: "Bare shell",
    parking: "Common customer parking",
    possession: "Ready to move",
    amenities: ["Road frontage", "Signage visibility", "Washroom provision"],
    description:
      "Compact retail space in a strong Baner catchment, suitable for boutique retail, services, food concepts, or investor-led leasing.",
    landmarks: ["Baner High Street", "Balewadi Phata", "Pashan-Baner Link Road"],
    featured: true,
    template: "commercial"
  },
  {
    id: "ar-005",
    slug: "pre-leased-commercial-property-magarpatta",
    title: "Pre-leased commercial property in Magarpatta",
    location: "Magarpatta",
    microLocation: "IT and corporate hub",
    price: "₹3.1 Cr",
    budgetBand: "₹2 Cr+",
    category: "Pre-leased Properties",
    intent: "Commercial",
    propertyType: "Office",
    configuration: "Pre-leased asset",
    carpetArea: "1,420 sq.ft.",
    status: "Available",
    image: commercialImage,
    gallery: [commercialImage, officeImage, showroomImage],
    furnishing: "Tenant fit-out",
    parking: "2 reserved parkings",
    possession: "Tenant occupied",
    amenities: ["Lease in place", "Corporate tenant", "Maintenance managed"],
    description:
      "Income-generating commercial asset in Magarpatta with an active lease profile for investors seeking rental yield and a mature location.",
    landmarks: ["Magarpatta City", "Amanora Park Town", "Hadapsar Industrial Estate"],
    featured: true,
    template: "pre-leased"
  },
  {
    id: "ar-006",
    slug: "4-bhk-premium-home-koregaon-park",
    title: "4 BHK premium home in Koregaon Park",
    location: "Koregaon Park",
    microLocation: "Lane 5 residential pocket",
    price: "₹4.75 Cr",
    budgetBand: "₹2 Cr+",
    category: "Residential Sale",
    intent: "Buy",
    propertyType: "Apartment",
    configuration: "4 BHK",
    carpetArea: "2,350 sq.ft.",
    status: "Available",
    image: premiumHomeImage,
    gallery: [premiumHomeImage, livingImage, apartmentImage],
    furnishing: "Unfurnished",
    parking: "3 covered parkings",
    possession: "Ready to move",
    amenities: ["Private deck", "Low-density tower", "Concierge", "Gymnasium"],
    description:
      "Large-format residence in a premium Pune neighbourhood for buyers who value privacy, central access, and a calmer residential setting.",
    landmarks: ["Osho Garden", "North Main Road", "Kalyani Nagar bridge"],
    featured: false,
    template: "residential"
  },
  {
    id: "ar-007",
    slug: "showroom-lease-wakad",
    title: "Showroom space for lease in Wakad",
    location: "Wakad",
    microLocation: "Mumbai-Pune highway access",
    price: "₹2.1 L / month",
    budgetBand: "₹2 L+",
    category: "Showrooms",
    intent: "Commercial",
    propertyType: "Showroom",
    configuration: "Double-height frontage",
    carpetArea: "2,100 sq.ft.",
    status: "Available",
    image: showroomImage,
    gallery: [showroomImage, shopImage, commercialImage],
    furnishing: "Bare shell",
    parking: "Customer parking available",
    possession: "45 days",
    amenities: ["Main road frontage", "High visibility", "Large glass facade"],
    description:
      "Prominent showroom space for brands needing visibility and access to the Wakad, Hinjawadi, and PCMC customer base.",
    landmarks: ["Bhumkar Chowk", "Hinjawadi Road", "Mumbai-Pune Highway"],
    featured: false,
    template: "commercial"
  },
  {
    id: "ar-008",
    slug: "under-construction-office-hinjawadi",
    title: "Under-construction office in Hinjawadi",
    location: "Hinjawadi",
    microLocation: "Phase 1 business district",
    price: "₹94 L onwards",
    budgetBand: "₹50 L - ₹1 Cr",
    category: "Offices",
    intent: "Commercial",
    propertyType: "Office",
    configuration: "Custom office units",
    carpetArea: "610 sq.ft. onwards",
    status: "Available",
    image: constructionImage,
    gallery: [constructionImage, officeImage, commercialImage],
    furnishing: "Bare shell",
    parking: "Available by unit size",
    possession: "Under construction",
    amenities: ["Business lobby", "EV provision", "Flexible units", "Food court"],
    description:
      "Future-ready commercial office inventory for growing firms and investors seeking under-construction options in Hinjawadi.",
    landmarks: ["Rajiv Gandhi Infotech Park", "Hinjawadi Phase 1", "Metro corridor"],
    featured: false,
    template: "under-construction"
  }
];

type ResaleListingSeed = {
  listingId: string;
  postedOn: string;
  expiryOn: string;
  category: PropertyCategory;
  propertyType: string;
  locality: string;
  society: string;
  city: string;
  size: string;
  price: string;
  configuration: string;
  verificationDone: boolean;
  photoCount: number;
  videoCount: number;
  voiceoverAvailable: boolean;
  currentCredits: number;
  totalCreditsApplied: number;
  localityPercentile: string;
  responses: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getBudgetBand(price: string) {
  const value = Number.parseFloat(price.match(/Rs\s*([\d.]+)/i)?.[1] ?? "0");
  const lowerPrice = price.toLowerCase();

  if (lowerPrice.includes("/ month") || (lowerPrice.includes("lac") && value < 10)) {
    return "Rent under Rs2 L";
  }

  if (lowerPrice.includes("crore")) {
    if (value < 2) return "Rs1 Cr - Rs2 Cr";
    if (value < 3) return "Rs2 Cr - Rs3 Cr";
    return "Rs3 Cr+";
  }

  if (lowerPrice.includes("lac")) {
    if (value < 50) return "Under Rs50 L";
    if (value <= 100) return "Rs50 L - Rs1 Cr";
    return "Rs1 Cr - Rs2 Cr";
  }

  return "On request";
}

function isCommercialCategory(category: PropertyCategory) {
  return [
    "Commercial Sale",
    "Commercial Lease",
    "Pre-leased Properties",
    "Shops",
    "Offices",
    "Showrooms"
  ].includes(category);
}

function listingTitle(listing: ResaleListingSeed) {
  if (listing.propertyType === "Studio Apartment") {
    return `Studio apartment resale in ${listing.society}`;
  }

  if (listing.propertyType === "Commercial Shop") {
    return `Commercial shop in ${listing.society}`;
  }

  if (listing.propertyType === "Commercial Showroom") {
    return `Commercial showroom in ${listing.society}`;
  }

  return `Residential apartment resale in ${listing.society}`;
}

const resaleListingSeeds: ResaleListingSeed[] = [
  {
    listingId: "M92247772",
    postedOn: "28-Jun-26",
    expiryOn: "27-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Amanora Park Town",
    society: "Amanora Neo Towers",
    city: "Pune East",
    size: "1900 sqft",
    price: "Rs2.5 Crore",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 37,
    videoCount: 0,
    voiceoverAvailable: false,
    currentCredits: 660,
    totalCreditsApplied: 444,
    localityPercentile: "96.30%",
    responses: "NA"
  },
  {
    listingId: "B92081376",
    postedOn: "22-Jun-26",
    expiryOn: "20-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Sade Satra Nali",
    society: "Amanora Future Towers",
    city: "Pune East",
    size: "2372 sqft",
    price: "Rs2.69 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 12,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 572,
    totalCreditsApplied: 356,
    localityPercentile: "50%",
    responses: "2"
  },
  {
    listingId: "Y92095830",
    postedOn: "22-Jun-26",
    expiryOn: "21-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Eon Free Zone",
    society: "Gera World of Joy",
    city: "Pune East",
    size: "2200 sqft",
    price: "Rs2.69 Crore",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 6,
    videoCount: 0,
    voiceoverAvailable: false,
    currentCredits: 432,
    totalCreditsApplied: 216,
    localityPercentile: "82.48%",
    responses: "2"
  },
  {
    listingId: "L92056160",
    postedOn: "20-Jun-26",
    expiryOn: "19-Aug-26",
    category: "Shops",
    propertyType: "Commercial Shop",
    locality: "Keshav Nagar",
    society: "Godrej Rejuve",
    city: "Pune East",
    size: "1080 sqft",
    price: "Rs2.95 Crore",
    configuration: "Retail shop resale",
    verificationDone: false,
    photoCount: 11,
    videoCount: 0,
    voiceoverAvailable: false,
    currentCredits: 790,
    totalCreditsApplied: 574,
    localityPercentile: "66.67%",
    responses: "1"
  },
  {
    listingId: "Y92030308",
    postedOn: "19-Jun-26",
    expiryOn: "18-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Kalyani Nagar",
    society: "Kalpataru Regency",
    city: "Pune East",
    size: "1600 sqft",
    price: "Rs3.25 Crore",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 24,
    videoCount: 0,
    voiceoverAvailable: false,
    currentCredits: 516,
    totalCreditsApplied: 300,
    localityPercentile: "94.74%",
    responses: "1"
  },
  {
    listingId: "G91982848",
    postedOn: "17-Jun-26",
    expiryOn: "16-Aug-26",
    category: "Shops",
    propertyType: "Commercial Shop",
    locality: "Hadapsar",
    society: "Amanora Chambers",
    city: "Pune East",
    size: "800 sqft",
    price: "Rs3.35 Crore",
    configuration: "Retail shop resale",
    verificationDone: false,
    photoCount: 11,
    videoCount: 1,
    voiceoverAvailable: false,
    currentCredits: 648,
    totalCreditsApplied: 432,
    localityPercentile: "66.67%",
    responses: "NA"
  },
  {
    listingId: "A91921108",
    postedOn: "16-Jun-26",
    expiryOn: "14-Aug-26",
    category: "Commercial Lease",
    propertyType: "Commercial Shop",
    locality: "Amanora Park Town Sector R3",
    society: "Amanora Apex",
    city: "Pune East",
    size: "912 sqft",
    price: "Rs1.7 Lac / month",
    configuration: "Retail shop lease",
    verificationDone: true,
    photoCount: 5,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 388,
    totalCreditsApplied: 280,
    localityPercentile: "100%",
    responses: "9"
  },
  {
    listingId: "H91893202",
    postedOn: "16-Jun-26",
    expiryOn: "13-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Amanora Gold Towers",
    city: "Pune East",
    size: "650 sqft",
    price: "Rs82 Lac",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 9,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 732,
    totalCreditsApplied: 516,
    localityPercentile: "96.16%",
    responses: "2"
  },
  {
    listingId: "O91647166",
    postedOn: "04-Jun-26",
    expiryOn: "03-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Amanora Park Town",
    society: "Amanora Ascent Towers",
    city: "Pune East",
    size: "1012 sqft",
    price: "Rs1.36 Crore",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 14,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 981,
    totalCreditsApplied: 765,
    localityPercentile: "98.15%",
    responses: "7"
  },
  {
    listingId: "Y90087856",
    postedOn: "04-Jun-26",
    expiryOn: "03-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Amanora Gold Towers",
    city: "Pune East",
    size: "920 sqft",
    price: "Rs1.3 Crore",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 12,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 0,
    localityPercentile: "60.30%",
    responses: "1"
  },
  {
    listingId: "C90064440",
    postedOn: "03-Jun-26",
    expiryOn: "02-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Dosti Greenscape",
    city: "Pune East",
    size: "1200 sqft",
    price: "Rs90 Lac",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 18,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 432,
    totalCreditsApplied: 216,
    localityPercentile: "88.69%",
    responses: "5"
  },
  {
    listingId: "Z91234828",
    postedOn: "19-May-26",
    expiryOn: "18-Jul-26",
    category: "Showrooms",
    propertyType: "Commercial Showroom",
    locality: "Amanora Park Town",
    society: "Amanora Mall",
    city: "Pune East",
    size: "900 sqft",
    price: "Rs2.1 Crore",
    configuration: "Showroom resale",
    verificationDone: false,
    photoCount: 7,
    videoCount: 0,
    voiceoverAvailable: false,
    currentCredits: 648,
    totalCreditsApplied: 432,
    localityPercentile: "100%",
    responses: "1"
  },
  {
    listingId: "M90935592",
    postedOn: "07-May-26",
    expiryOn: "06-Jul-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Magarpatta",
    society: "Kumar Placida",
    city: "Pune East",
    size: "1003 sqft",
    price: "Rs80 Lac",
    configuration: "Resale apartment",
    verificationDone: false,
    photoCount: 19,
    videoCount: 1,
    voiceoverAvailable: false,
    currentCredits: 660,
    totalCreditsApplied: 444,
    localityPercentile: "10.73%",
    responses: "28"
  },
  {
    listingId: "N90629504",
    postedOn: "25-Apr-26",
    expiryOn: "21-Aug-26",
    category: "Residential Sale",
    propertyType: "Studio Apartment",
    locality: "Koregaon Park Annexe",
    society: "Goel Ganga Orchard",
    city: "Pune East",
    size: "650 sqft",
    price: "Rs45.9 Lac",
    configuration: "Studio",
    verificationDone: true,
    photoCount: 8,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 108,
    totalCreditsApplied: 0,
    localityPercentile: "5.83%",
    responses: "18"
  },
  {
    listingId: "R90281576",
    postedOn: "11-Apr-26",
    expiryOn: "08-Aug-26",
    category: "Shops",
    propertyType: "Commercial Shop",
    locality: "Amanora Park Town",
    society: "Amanora Future Towers",
    city: "Pune East",
    size: "250 sqft",
    price: "Rs2.4 Crore",
    configuration: "Retail shop resale",
    verificationDone: true,
    photoCount: 4,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 444,
    localityPercentile: "50%",
    responses: "20"
  },
  {
    listingId: "T90262648",
    postedOn: "10-Apr-26",
    expiryOn: "04-Aug-26",
    category: "Shops",
    propertyType: "Commercial Shop",
    locality: "Amanora Park Town Sector R3",
    society: "Amanora Apex",
    city: "Pune East",
    size: "600 sqft",
    price: "Rs1.8 Crore",
    configuration: "Retail shop resale",
    verificationDone: false,
    photoCount: 8,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 432,
    localityPercentile: "50%",
    responses: "10"
  },
  {
    listingId: "P90191748",
    postedOn: "09-Apr-26",
    expiryOn: "04-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Mundhwa",
    society: "Engage",
    city: "Pune East",
    size: "2077 sqft",
    price: "Rs2.18 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 12,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 216,
    localityPercentile: "2.70%",
    responses: "3"
  },
  {
    listingId: "Z90188910",
    postedOn: "08-Apr-26",
    expiryOn: "04-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Mundhwa",
    society: "Horizon Highgroves",
    city: "Pune East",
    size: "2350 sqft",
    price: "Rs2.5 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 13,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 432,
    localityPercentile: "59.46%",
    responses: "1"
  },
  {
    listingId: "S90192334",
    postedOn: "08-Apr-26",
    expiryOn: "04-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Mundhwa",
    society: "Engage",
    city: "Pune East",
    size: "2880 sqft",
    price: "Rs3.3 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 15,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 1096,
    totalCreditsApplied: 1096,
    localityPercentile: "97.64%",
    responses: "NA"
  },
  {
    listingId: "W90161962",
    postedOn: "08-Apr-26",
    expiryOn: "04-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Koregaon Park Annexe",
    society: "Breeza",
    city: "Pune East",
    size: "2500 sqft",
    price: "Rs2.65 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 11,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 216,
    localityPercentile: "3.33%",
    responses: "3"
  },
  {
    listingId: "Y90129892",
    postedOn: "07-Apr-26",
    expiryOn: "02-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Amanora Gold Towers",
    city: "Pune East",
    size: "1050 sqft",
    price: "Rs1.3 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 8,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 216,
    totalCreditsApplied: 300,
    localityPercentile: "86.06%",
    responses: "4"
  },
  {
    listingId: "V90074872",
    postedOn: "07-Apr-26",
    expiryOn: "02-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Amanora Neo Towers",
    city: "Pune East",
    size: "751 sqft",
    price: "Rs87 Lac",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 7,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 432,
    totalCreditsApplied: 432,
    localityPercentile: "88.48%",
    responses: "8"
  },
  {
    listingId: "Q90082356",
    postedOn: "06-Apr-26",
    expiryOn: "02-Aug-26",
    category: "Residential Sale",
    propertyType: "Apartment",
    locality: "Hadapsar",
    society: "Codename Bigsize",
    city: "Pune East",
    size: "946 sqft",
    price: "Rs1.25 Crore",
    configuration: "Resale apartment",
    verificationDone: true,
    photoCount: 10,
    videoCount: 1,
    voiceoverAvailable: true,
    currentCredits: 666,
    totalCreditsApplied: 900,
    localityPercentile: "92.32%",
    responses: "7"
  }
];

const resaleProperties: Property[] = resaleListingSeeds.map((listing) => {
  const commercial = isCommercialCategory(listing.category);
  const title = listingTitle(listing);
  const image = commercial
    ? listing.propertyType === "Commercial Showroom"
      ? showroomImage
      : shopImage
    : listing.propertyType === "Studio Apartment"
      ? livingImage
      : apartmentImage;

  return {
    id: `resale-${listing.listingId.toLowerCase()}`,
    slug: `${slugify(title)}-${listing.listingId.toLowerCase()}`,
    title,
    location: listing.locality,
    microLocation: listing.society,
    price: listing.price,
    budgetBand: getBudgetBand(listing.price),
    category: listing.category,
    intent: commercial ? "Commercial" : "Buy",
    propertyType: listing.propertyType,
    configuration: listing.configuration,
    carpetArea: listing.size,
    status: "Available",
    image,
    gallery: commercial
      ? [image, commercialImage, showroomImage]
      : [image, livingImage, premiumHomeImage],
    furnishing: "To be confirmed",
    parking: commercial ? "As per building allocation" : "As per society rules",
    possession: "Resale / ready to inspect",
    amenities: commercial
      ? ["Business catchment", "Road access", "Retail visibility", "Active resale listing"]
      : ["Gated society", "Lift access", "Security", "Active resale listing"],
    description: `${title} at ${listing.society}, ${listing.locality}. Active resale posting with ${listing.size} area and asking price ${listing.price}. Listing ID ${listing.listingId}.`,
    landmarks: [listing.society, listing.locality, listing.city],
    featured: false,
    template: commercial ? "commercial" : "residential",
    listingMeta: {
      subscriptionId: "84469284",
      listingPack: "AI",
      listingId: listing.listingId,
      postedOn: listing.postedOn,
      expiryOn: listing.expiryOn,
      verificationDone: listing.verificationDone,
      photoCount: listing.photoCount,
      videoCount: listing.videoCount,
      voiceoverAvailable: listing.voiceoverAvailable,
      currentCredits: listing.currentCredits,
      totalCreditsApplied: listing.totalCreditsApplied,
      localityPercentile: listing.localityPercentile,
      views: "NA",
      responses: listing.responses
    }
  };
});

export const properties: Property[] = [...resaleProperties, ...baseProperties];

export const services: Service[] = [
  {
    title: "Buy Property",
    description:
      "Shortlisted residential and commercial options matched to your budget, location, and end-use or investment goals.",
    points: ["Requirement mapping", "Site visits", "Negotiation support"]
  },
  {
    title: "Sell Property",
    description:
      "Position your property with clear pricing, buyer qualification, and coordinated visits for serious prospects.",
    points: ["Pricing guidance", "Buyer screening", "Deal coordination"]
  },
  {
    title: "Rent Property",
    description:
      "Rental assistance for owners and tenants across apartments, offices, shops, and showrooms.",
    points: ["Tenant matching", "Agreement support", "Move-in coordination"]
  },
  {
    title: "Commercial Real Estate",
    description:
      "Commercial leasing and sale support for offices, shops, showrooms, and income-generating assets.",
    points: ["Frontage assessment", "Lease terms", "Business suitability"]
  },
  {
    title: "Investment Advisory",
    description:
      "Practical guidance on location strength, rent potential, pre-leased assets, and long-term exit options.",
    points: ["Yield review", "Risk checks", "Portfolio planning"]
  },
  {
    title: "Property Consultation",
    description:
      "Transparent market inputs for buyers, sellers, landlords, tenants, and businesses before they commit.",
    points: ["Market context", "Document checklist", "Decision support"]
  }
];

export const testimonials: Testimonial[] = [
  {
    clientName: "Rohan Deshmukh",
    location: "Kharadi",
    feedback:
      "Aarambh Realty understood our requirements clearly and showed only relevant homes. The documentation and negotiation support made the purchase smoother.",
    propertyType: "Residential purchase",
    rating: 5
  },
  {
    clientName: "Neha Kulkarni",
    location: "Hadapsar",
    feedback:
      "We needed a furnished rental near Magarpatta on a tight timeline. The team coordinated visits quickly and helped close a practical option.",
    propertyType: "Residential rent",
    rating: 5
  },
  {
    clientName: "Amit Shah",
    location: "Viman Nagar",
    feedback:
      "For our office lease, they explained the commercial terms with clarity and helped compare buildings beyond just rent.",
    propertyType: "Commercial lease",
    rating: 5
  },
  {
    clientName: "Priya Jain",
    location: "Baner",
    feedback:
      "The team helped us evaluate shop frontage, footfall, and future leasing potential before we made the investment decision.",
    propertyType: "Retail investment",
    rating: 5
  }
];

export const workItems: WorkItem[] = [
  {
    title: "Closed premium family apartment",
    location: "Kharadi",
    description:
      "Matched a 3 BHK requirement near EON IT Park with verified inventory and coordinated repeat family visits.",
    outcome: "Residential sale closed",
    category: "Closed deal"
  },
  {
    title: "Commercial leasing for growing firm",
    location: "Viman Nagar",
    description:
      "Compared warm shell and furnished office options, aligned parking needs, and supported lease term discussions.",
    outcome: "Office lease completed",
    category: "Commercial leasing"
  },
  {
    title: "Investor shortlist for pre-leased asset",
    location: "Magarpatta",
    description:
      "Evaluated tenant profile, lock-in period, rent yield, and resale strength for a commercial investor.",
    outcome: "Investment deal assisted",
    category: "Investment"
  },
  {
    title: "Retail requirement matching",
    location: "Baner",
    description:
      "Shortlisted compact high-street shops based on frontage, visibility, access, and brand suitability.",
    outcome: "Site visits completed",
    category: "Retail"
  },
  {
    title: "Rental placement for owner",
    location: "Hadapsar",
    description:
      "Screened tenant enquiries, arranged visits, and coordinated move-in documentation for a furnished apartment.",
    outcome: "Property rented",
    category: "Rental"
  },
  {
    title: "Under-construction office advisory",
    location: "Hinjawadi",
    description:
      "Helped compare unit sizes, possession timelines, and business district demand for future commercial inventory.",
    outcome: "Consultation delivered",
    category: "Advisory"
  }
];

export const whyChoose = [
  {
    title: "Transparent guidance",
    description:
      "Clear pros, cons, costs, and practical market context before you take the next step."
  },
  {
    title: "Residential and commercial focus",
    description:
      "Support for homes, rental needs, offices, shops, showrooms, and investor-grade assets."
  },
  {
    title: "End-to-end support",
    description:
      "From requirement mapping and visits to negotiation, paperwork coordination, and handover."
  },
  {
    title: "Pune micro-market knowledge",
    description:
      "Location-led advice across Kharadi, Baner, Hadapsar, Viman Nagar, NIBM, and more."
  }
];

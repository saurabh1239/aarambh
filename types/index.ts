export type PropertyCategory =
  | "Residential Sale"
  | "Residential Rent"
  | "Commercial Sale"
  | "Commercial Lease"
  | "Pre-leased Properties"
  | "Shops"
  | "Offices"
  | "Showrooms";

export type PropertyStatus = "Available" | "Sold" | "Rented";

export type PropertyIntent = "Buy" | "Rent" | "Commercial";

export type PropertyTemplate =
  | "residential"
  | "commercial"
  | "pre-leased"
  | "under-construction";

export type Property = {
  id: string;
  slug: string;
  title: string;
  location: string;
  microLocation: string;
  price: string;
  budgetBand: string;
  category: PropertyCategory;
  intent: PropertyIntent;
  propertyType: string;
  configuration: string;
  carpetArea: string;
  status: PropertyStatus;
  image: string;
  gallery: string[];
  furnishing: string;
  parking: string;
  possession: string;
  amenities: string[];
  description: string;
  landmarks: string[];
  featured: boolean;
  template: PropertyTemplate;
  listingMeta?: {
    subscriptionId: string;
    listingPack: string;
    listingId: string;
    postedOn: string;
    expiryOn: string;
    verificationDone: boolean;
    photoCount: number;
    videoCount: number;
    voiceoverAvailable: boolean;
    currentCredits: number;
    totalCreditsApplied: number;
    localityPercentile: string;
    views: string;
    responses: string;
  };
};

export type ProjectPreset = {
  id: string;
  name: string;
  locality: string;
  city: string;
  defaultCategory: PropertyCategory;
  defaultPropertyType: string;
  defaultConfiguration: string;
  amenities: string[];
  landmarks: string[];
  description: string;
  notes: string;
};

export type AdminPropertyStore = {
  created: Property[];
  overrides: Record<string, Property>;
  deletedIds: string[];
};

export type Service = {
  title: string;
  description: string;
  points: string[];
};

export type Testimonial = {
  clientName: string;
  location: string;
  feedback: string;
  propertyType: string;
  rating: number;
};

export type WorkItem = {
  title: string;
  location: string;
  description: string;
  outcome: string;
  category: string;
};

export type EnquiryPayload = {
  name: string;
  phone: string;
  email?: string;
  requirement?: string;
  message?: string;
  propertyTitle?: string;
  propertySlug?: string;
  source: "website-form" | "property-detail" | "contact-page";
};

export type EnquiryRecord = EnquiryPayload & {
  id: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};

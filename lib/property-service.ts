import { randomUUID } from "node:crypto";

import { properties as baseProperties } from "@/lib/data";
import { readAdminStore } from "@/lib/admin-storage";
import { getTrackingPrefixFromValues } from "@/lib/listing-labels";
import { withProjectPlaceholderImages } from "@/lib/project-images";
import type { Property, PropertyCategory, PropertyTemplate } from "@/types";

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getBudgetBand(price: string) {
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

export function isCommercialCategory(category: PropertyCategory) {
  return [
    "Commercial Sale",
    "Commercial Lease",
    "Pre-leased Properties",
    "Shops",
    "Offices",
    "Showrooms"
  ].includes(category);
}

export async function getAllProperties() {
  const store = await readAdminStore();
  const deletedIds = new Set(store.deletedIds);
  const base = baseProperties
    .map((property) => store.overrides[property.id] ?? property)
    .filter((property) => !deletedIds.has(property.id));
  const created = store.created
    .map((property) => store.overrides[property.id] ?? property)
    .filter((property) => !deletedIds.has(property.id));

  return [...created, ...base].map(withProjectPlaceholderImages);
}

export async function getPropertyById(id: string) {
  const properties = await getAllProperties();
  return properties.find((property) => property.id === id);
}

export async function getPropertyBySlug(slug: string) {
  const properties = await getAllProperties();
  return properties.find((property) => property.slug === slug);
}

export type PropertyFormInput = Partial<Property> & {
  amenitiesText?: string;
  landmarksText?: string;
  galleryText?: string;
};

function toList(value: unknown, fallback: string[] = []) {
  if (Array.isArray(value)) {
    return value.map(String).map((item) => item.trim()).filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(/\r?\n|,/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return fallback;
}

function normalizeTemplate(value: unknown, category: PropertyCategory): PropertyTemplate {
  if (
    value === "residential" ||
    value === "commercial" ||
    value === "pre-leased" ||
    value === "under-construction"
  ) {
    return value;
  }

  if (category === "Pre-leased Properties") return "pre-leased";
  return isCommercialCategory(category) ? "commercial" : "residential";
}

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function createTrackingListingId(
  category: PropertyCategory,
  intent: Property["intent"],
  template: PropertyTemplate
) {
  const prefix = getTrackingPrefixFromValues(category, intent, template);
  const token = randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();

  return `AR-${prefix}-${token}`;
}

export function buildPropertyFromInput(input: PropertyFormInput, existing?: Property): Property {
  const category = (input.category ?? existing?.category ?? "Residential Sale") as PropertyCategory;
  const commercial = isCommercialCategory(category);
  const template = normalizeTemplate(input.template, category);
  const intent = input.intent ?? existing?.intent ?? (commercial ? "Commercial" : "Buy");
  const title = String(input.title ?? existing?.title ?? "New property listing").trim();
  const id = existing?.id ?? input.id ?? `admin-${randomUUID()}`;
  const slug = input.slug
    ? slugify(input.slug)
    : existing?.slug && existing.title === title
      ? existing.slug
      : `${slugify(title)}-${id.slice(-6).toLowerCase()}`;
  const gallery = toList(input.gallery ?? input.galleryText, existing?.gallery ?? []);
  const image = String(input.image ?? existing?.image ?? gallery[0] ?? "").trim();
  const finalGallery = gallery.length ? gallery : image ? [image] : existing?.gallery ?? [];

  return {
    id,
    slug,
    title,
    location: String(input.location ?? existing?.location ?? "").trim(),
    microLocation: String(input.microLocation ?? existing?.microLocation ?? "").trim(),
    price: String(input.price ?? existing?.price ?? "On request").trim(),
    budgetBand: String(
      input.budgetBand ??
        existing?.budgetBand ??
        getBudgetBand(String(input.price ?? existing?.price ?? ""))
    ),
    category,
    intent,
    propertyType: String(input.propertyType ?? existing?.propertyType ?? "Apartment").trim(),
    configuration: String(input.configuration ?? existing?.configuration ?? "Resale apartment").trim(),
    carpetArea: String(input.carpetArea ?? existing?.carpetArea ?? "").trim(),
    status: input.status ?? existing?.status ?? "Available",
    image: image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
    gallery: finalGallery.length
      ? finalGallery
      : ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"],
    furnishing: String(input.furnishing ?? existing?.furnishing ?? "To be confirmed").trim(),
    parking: String(input.parking ?? existing?.parking ?? "To be confirmed").trim(),
    possession: String(input.possession ?? existing?.possession ?? "Available for inspection").trim(),
    amenities: toList(input.amenities ?? input.amenitiesText, existing?.amenities ?? []),
    description: String(input.description ?? existing?.description ?? "").trim(),
    landmarks: toList(input.landmarks ?? input.landmarksText, existing?.landmarks ?? []),
    featured: Boolean(input.featured ?? existing?.featured ?? false),
    template,
    listingMeta: {
      subscriptionId:
        input.listingMeta?.subscriptionId ?? existing?.listingMeta?.subscriptionId ?? "Admin",
      listingPack: input.listingMeta?.listingPack ?? existing?.listingMeta?.listingPack ?? "Manual",
      listingId:
        cleanText(input.listingMeta?.listingId) ||
        cleanText(existing?.listingMeta?.listingId) ||
        createTrackingListingId(category, intent, template),
      postedOn:
        input.listingMeta?.postedOn ??
        existing?.listingMeta?.postedOn ??
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "2-digit"
        }),
      expiryOn: input.listingMeta?.expiryOn ?? existing?.listingMeta?.expiryOn ?? "To be updated",
      verificationDone:
        input.listingMeta?.verificationDone ?? existing?.listingMeta?.verificationDone ?? false,
      photoCount: finalGallery.length,
      videoCount: input.listingMeta?.videoCount ?? existing?.listingMeta?.videoCount ?? 0,
      voiceoverAvailable:
        input.listingMeta?.voiceoverAvailable ??
        existing?.listingMeta?.voiceoverAvailable ??
        false,
      currentCredits: input.listingMeta?.currentCredits ?? existing?.listingMeta?.currentCredits ?? 0,
      totalCreditsApplied:
        input.listingMeta?.totalCreditsApplied ??
        existing?.listingMeta?.totalCreditsApplied ??
        0,
      localityPercentile:
        input.listingMeta?.localityPercentile ??
        existing?.listingMeta?.localityPercentile ??
        "NA",
      views: input.listingMeta?.views ?? existing?.listingMeta?.views ?? "NA",
      responses: input.listingMeta?.responses ?? existing?.listingMeta?.responses ?? "NA"
    }
  };
}

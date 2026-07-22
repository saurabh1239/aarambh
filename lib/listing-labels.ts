import type { Property, PropertyCategory, PropertyIntent, PropertyTemplate } from "@/types";

export type ListingKind =
  | "resale"
  | "rental"
  | "under-construction"
  | "pre-leased"
  | "commercial";

export function getListingKindFromValues(
  category: PropertyCategory,
  intent: PropertyIntent,
  template: PropertyTemplate
): ListingKind {
  if (template === "under-construction") return "under-construction";
  if (template === "pre-leased" || category === "Pre-leased Properties") {
    return "pre-leased";
  }
  if (
    intent === "Rent" ||
    category === "Residential Rent" ||
    category === "Commercial Lease"
  ) {
    return "rental";
  }
  if (
    category === "Commercial Sale" ||
    category === "Shops" ||
    category === "Offices" ||
    category === "Showrooms"
  ) {
    return "commercial";
  }

  return "resale";
}

export function getListingKind(property: Property): ListingKind {
  return getListingKindFromValues(
    property.category,
    property.intent,
    property.template
  );
}

export function getListingLabel(kind: ListingKind) {
  if (kind === "under-construction") return "Under Construction";
  if (kind === "pre-leased") return "Pre-leased";
  if (kind === "rental") return "Rental";
  if (kind === "commercial") return "Commercial";
  return "Resale";
}

export function getListingTrackingPrefix(kind: ListingKind) {
  if (kind === "under-construction") return "UCN";
  if (kind === "pre-leased") return "PLS";
  if (kind === "rental") return "RNT";
  if (kind === "commercial") return "COM";
  return "RSL";
}

export function getTrackingPrefixFromValues(
  category: PropertyCategory,
  intent: PropertyIntent,
  template: PropertyTemplate
) {
  return getListingTrackingPrefix(
    getListingKindFromValues(category, intent, template)
  );
}

function hashToCode(value: string) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}

export function getPropertyTrackingId(property: Property) {
  const existingId = property.listingMeta?.listingId?.trim();

  if (existingId?.startsWith("AR-")) {
    return existingId;
  }

  const prefix = getListingTrackingPrefix(getListingKind(property));
  const seed = [property.id, property.slug, existingId].filter(Boolean).join(":");

  return `AR-${prefix}-${hashToCode(seed || property.title)}`;
}

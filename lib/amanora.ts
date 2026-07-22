import type { Property } from "@/types";

export function isAmanoraProperty(property: Property) {
  const searchableText = [
    property.title,
    property.location,
    property.microLocation,
    property.description,
    ...property.landmarks
  ]
    .join(" ")
    .toLowerCase();

  return searchableText.includes("amanora");
}

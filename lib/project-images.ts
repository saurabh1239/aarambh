import type { Property } from "@/types";

type ProjectImageSet = {
  patterns: string[];
  images: string[];
};

const amanoraHeroImage = "/images/amanora-clean-hero.png";

const amanoraProjectImages: ProjectImageSet[] = [
  {
    patterns: ["future tower", "future towers", "amanora future"],
    images: [
      "/images/Future-Towers_Architecture1.webp",
      amanoraHeroImage,
      "/images/Gateway-Towers-1-desk.webp"
    ]
  },
  {
    patterns: ["ascent tower", "ascent towers", "ascent avenue", "amanora ascent"],
    images: [
      "/images/Ascent-Avenue_Hires_03.webp",
      amanoraHeroImage,
      "/images/Gateway-Towers-2.webp"
    ]
  },
  {
    patterns: ["gateway tower", "gateway towers"],
    images: [
      "/images/Gateway-Towers-1-desk.webp",
      "/images/Gateway-Towers-2.webp",
      amanoraHeroImage
    ]
  },
  {
    patterns: ["crown tower", "crown towers"],
    images: [
      "/images/Crown-Towers_Hires_3d_01-01-1.webp",
      amanoraHeroImage,
      "/images/Gateway-Towers-1-desk.webp"
    ]
  },
  {
    patterns: ["adreno tower", "adreno towers", "adreno"],
    images: [
      "/images/Adreno-Tower_Photos_03-1.webp",
      amanoraHeroImage,
      "/images/Elevation-1-1.webp"
    ]
  },
  {
    patterns: ["arbano"],
    images: [
      "/images/Arbano-Hires-Renders-without-SKY_02_090523-1.webp",
      amanoraHeroImage,
      "/images/elevation-02.webp"
    ]
  },
  {
    patterns: ["neo tower", "neo towers", "amanora neo"],
    images: [
      "/images/Elevation-1-1.webp",
      amanoraHeroImage,
      "/images/elevation-02.webp"
    ]
  },
  {
    patterns: ["gold tower", "gold towers", "amanora gold"],
    images: [
      "/images/elevation-02.webp",
      amanoraHeroImage,
      "/images/Elevation-1-1.webp"
    ]
  },
  {
    patterns: ["amanora apex", "apex", "amanora chambers", "chambers", "amanora mall"],
    images: [
      "/images/Gateway-Towers-1-desk.webp",
      "/images/Gateway-Towers-2.webp",
      amanoraHeroImage
    ]
  }
];

function searchableProjectText(property: Property) {
  return [
    property.title,
    property.location,
    property.microLocation,
    property.description,
    ...property.landmarks
  ]
    .join(" ")
    .toLowerCase();
}

function isMockPlaceholderImage(image: string) {
  return (
    !image ||
    image.startsWith("https://images.unsplash.com") ||
    image === amanoraHeroImage
  );
}

function dedupe(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

export function getProjectPlaceholderImages(property: Property) {
  const haystack = searchableProjectText(property);
  const matchedSet = amanoraProjectImages.find((set) =>
    set.patterns.some((pattern) => haystack.includes(pattern))
  );

  return matchedSet?.images ?? null;
}

export function withProjectPlaceholderImages(property: Property): Property {
  const matchedImages = getProjectPlaceholderImages(property);

  if (!matchedImages) {
    return property;
  }

  const isUsingMockImages = [property.image, ...property.gallery].every(
    isMockPlaceholderImage
  );

  if (!isUsingMockImages) {
    const listingImages = [property.image, ...property.gallery].filter(
      (image) => !isMockPlaceholderImage(image)
    );
    const gallery = dedupe([
      ...listingImages,
      ...matchedImages
    ]);

    return {
      ...property,
      image: listingImages[0] || gallery[0],
      gallery
    };
  }

  const gallery = dedupe(matchedImages);

  return {
    ...property,
    image: gallery[0],
    gallery
  };
}

"use client";

import { useMemo, useState } from "react";

import { FilterBar, type PropertyFilters } from "@/components/FilterBar";
import { PropertyCard } from "@/components/PropertyCard";
import type { Property } from "@/types";

type PropertiesClientProps = {
  properties: Property[];
};

const initialFilters: PropertyFilters = {
  intent: "All",
  location: "All",
  budget: "All",
  propertyType: "All",
  configuration: "All"
};

function isCommercialProperty(property: Property) {
  return (
    property.intent === "Commercial" ||
    [
      "Commercial Sale",
      "Commercial Lease",
      "Pre-leased Properties",
      "Shops",
      "Offices",
      "Showrooms"
    ].includes(property.category)
  );
}

function PropertyGroup({
  title,
  description,
  properties
}: {
  title: string;
  description: string;
  properties: Property[];
}) {
  if (!properties.length) {
    return null;
  }

  return (
    <section className="grid gap-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-ink">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        </div>
        <p className="text-sm font-semibold text-emerald-800">
          {properties.length} postings
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  );
}

export function PropertiesClient({ properties }: PropertiesClientProps) {
  const [filters, setFilters] = useState<PropertyFilters>(initialFilters);

  const budgetOptions = useMemo(
    () => Array.from(new Set(properties.map((property) => property.budgetBand))),
    [properties]
  );
  const locationOptions = useMemo(
    () =>
      Array.from(new Set(properties.map((property) => property.location))).sort(),
    [properties]
  );
  const propertyTypes = useMemo(
    () => Array.from(new Set(properties.map((property) => property.propertyType))),
    [properties]
  );
  const configurations = useMemo(
    () => Array.from(new Set(properties.map((property) => property.configuration))),
    [properties]
  );

  const filteredProperties = properties.filter((property) => {
    const intentMatch =
      filters.intent === "All" || property.intent === filters.intent;
    const locationMatch =
      filters.location === "All" || property.location === filters.location;
    const budgetMatch =
      filters.budget === "All" || property.budgetBand === filters.budget;
    const propertyTypeMatch =
      filters.propertyType === "All" ||
      property.propertyType === filters.propertyType;
    const configurationMatch =
      filters.configuration === "All" ||
      property.configuration === filters.configuration;

    return (
      intentMatch &&
      locationMatch &&
      budgetMatch &&
      propertyTypeMatch &&
      configurationMatch
    );
  });
  const residentialProperties = filteredProperties.filter(
    (property) => !isCommercialProperty(property)
  );
  const commercialProperties = filteredProperties.filter(isCommercialProperty);

  return (
    <div className="grid gap-8">
      <FilterBar
        filters={filters}
        onChange={setFilters}
        budgetOptions={budgetOptions}
        propertyTypes={propertyTypes}
        configurations={configurations}
        locationOptions={locationOptions}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-ink">
          {filteredProperties.length} properties found
        </p>
        <button
          type="button"
          className="focus-ring w-fit rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-muted transition hover:border-emerald-200 hover:text-emerald-800"
          onClick={() => setFilters(initialFilters)}
        >
          Reset filters
        </button>
      </div>

      {filteredProperties.length ? (
        <div className="grid gap-12">
          <PropertyGroup
            title="Residential Resale Postings"
            description="Active apartment and studio resale inventory grouped separately for home buyers and investors."
            properties={residentialProperties}
          />
          <PropertyGroup
            title="Commercial Resale and Lease Postings"
            description="Active shop, showroom, and commercial listings grouped for business and investment enquiries."
            properties={commercialProperties}
          />
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-white p-8 text-center shadow-card">
          <p className="text-lg font-semibold text-ink">No matching properties</p>
          <p className="mt-2 text-sm text-muted">
            Change the filters or enquire on WhatsApp for off-market options.
          </p>
        </div>
      )}
    </div>
  );
}

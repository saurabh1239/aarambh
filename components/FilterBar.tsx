"use client";

import { SlidersHorizontal } from "lucide-react";

export type PropertyFilters = {
  intent: "All" | "Buy" | "Rent" | "Commercial";
  location: string;
  budget: string;
  propertyType: string;
  configuration: string;
};

type FilterBarProps = {
  filters: PropertyFilters;
  onChange: (filters: PropertyFilters) => void;
  budgetOptions: string[];
  propertyTypes: string[];
  configurations: string[];
  locationOptions: string[];
};

const intentOptions: PropertyFilters["intent"][] = [
  "All",
  "Buy",
  "Rent",
  "Commercial"
];

export function FilterBar({
  filters,
  onChange,
  budgetOptions,
  propertyTypes,
  configurations,
  locationOptions
}: FilterBarProps) {
  const update = <Key extends keyof PropertyFilters>(
    key: Key,
    value: PropertyFilters[Key]
  ) => onChange({ ...filters, [key]: value });

  return (
    <div className="rounded-lg border border-white bg-[linear-gradient(135deg,#ffffff_0%,#f7f1e8_55%,#eef4ee_100%)] p-4 shadow-card ring-1 ring-line/70">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
            <SlidersHorizontal size={18} aria-hidden="true" />
          </span>
          Filters
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {intentOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={
                filters.intent === option
                  ? "focus-ring rounded-lg bg-[linear-gradient(135deg,#0f6b55,#0a4438)] px-4 py-2 text-sm font-semibold text-white shadow-sm"
                  : "focus-ring rounded-lg border border-line bg-white/80 px-4 py-2 text-sm font-semibold text-muted transition hover:border-emerald-200 hover:bg-white hover:text-emerald-800"
              }
              onClick={() => update("intent", option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <select
          className="field"
          value={filters.location}
          onChange={(event) => update("location", event.target.value)}
        >
          <option value="All">Location</option>
          {locationOptions.map((area) => (
            <option key={area}>{area}</option>
          ))}
        </select>
        <select
          className="field"
          value={filters.budget}
          onChange={(event) => update("budget", event.target.value)}
        >
          <option value="All">Budget</option>
          {budgetOptions.map((budget) => (
            <option key={budget}>{budget}</option>
          ))}
        </select>
        <select
          className="field"
          value={filters.propertyType}
          onChange={(event) => update("propertyType", event.target.value)}
        >
          <option value="All">Property type</option>
          {propertyTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        <select
          className="field"
          value={filters.configuration}
          onChange={(event) => update("configuration", event.target.value)}
        >
          <option value="All">Configuration</option>
          {configurations.map((configuration) => (
            <option key={configuration}>{configuration}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

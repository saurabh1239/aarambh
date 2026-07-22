"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ImagePlus,
  Lock,
  LogOut,
  Plus,
  Save,
  Search,
  Trash2
} from "lucide-react";

import { PropertyTrackingBadge } from "@/components/PropertyBadges";
import { getPropertyTrackingId } from "@/lib/listing-labels";
import type {
  ProjectPreset,
  Property,
  PropertyCategory,
  PropertyIntent,
  PropertyStatus,
  PropertyTemplate
} from "@/types";

type AdminForm = {
  id: string;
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
  galleryText: string;
  furnishing: string;
  parking: string;
  possession: string;
  amenitiesText: string;
  description: string;
  landmarksText: string;
  featured: boolean;
  template: PropertyTemplate;
  listingId: string;
  postedOn: string;
  expiryOn: string;
  verificationDone: boolean;
  videoCount: number;
  voiceoverAvailable: boolean;
  currentCredits: number;
  totalCreditsApplied: number;
  localityPercentile: string;
  views: string;
  responses: string;
};

const categories: PropertyCategory[] = [
  "Residential Sale",
  "Residential Rent",
  "Commercial Sale",
  "Commercial Lease",
  "Pre-leased Properties",
  "Shops",
  "Offices",
  "Showrooms"
];

const statuses: PropertyStatus[] = ["Available", "Sold", "Rented"];
const intents: PropertyIntent[] = ["Buy", "Rent", "Commercial"];
const templates: PropertyTemplate[] = [
  "residential",
  "commercial",
  "pre-leased",
  "under-construction"
];
const residentialCategories: PropertyCategory[] = [
  "Residential Sale",
  "Residential Rent"
];
const commercialCategories: PropertyCategory[] = [
  "Commercial Sale",
  "Commercial Lease",
  "Pre-leased Properties",
  "Shops",
  "Offices",
  "Showrooms"
];
const residentialConfigurations = [
  "1 BHK",
  "1.5 BHK",
  "2 BHK",
  "2.5 BHK",
  "3 BHK",
  "3.5 BHK",
  "4 BHK",
  "4.5 BHK"
];
const furnishingOptions = ["Semi-furnished", "Fully furnished", "Unfurnished"];
const parkingOptions = [
  "1 covered parking",
  "2 covered parkings",
  "Open parking",
  "No dedicated parking"
];
const rentalPossessionOptions = ["Immediate", "15 days", "30 days", "45 days"];
const constructionPossessionOptions = [
  "Under construction",
  "Expected possession in 2026",
  "Expected possession in 2027",
  "Expected possession in 2028",
  "Expected possession in 2029",
  "Expected possession in 2030"
];

function isResidentialCategory(category: PropertyCategory) {
  return residentialCategories.includes(category);
}

function isCommercialCategory(category: PropertyCategory) {
  return commercialCategories.includes(category);
}

function categoryToIntent(category: PropertyCategory): PropertyIntent {
  if (category === "Residential Rent") return "Rent";
  if (isCommercialCategory(category)) return "Commercial";
  return "Buy";
}

function categoryToTemplate(category: PropertyCategory): PropertyTemplate {
  if (category === "Pre-leased Properties") return "pre-leased";
  if (isCommercialCategory(category)) return "commercial";
  return "residential";
}

function normalizeConfiguration(category: PropertyCategory, value: string) {
  if (!isResidentialCategory(category)) {
    return residentialConfigurations.includes(value) ? "" : value;
  }

  return residentialConfigurations.includes(value) ? value : "";
}

function normalizeFurnishing(value: string) {
  const lowerValue = value.toLowerCase();
  if (lowerValue.includes("fully")) return "Fully furnished";
  if (lowerValue.includes("semi")) return "Semi-furnished";
  return "Unfurnished";
}

function normalizeParking(value: string) {
  const lowerValue = value.toLowerCase();
  if (lowerValue.includes("2") && lowerValue.includes("cover")) {
    return "2 covered parkings";
  }
  if (lowerValue.includes("cover") || lowerValue.includes("reserved")) {
    return "1 covered parking";
  }
  if (lowerValue.includes("no")) return "No dedicated parking";
  return "Open parking";
}

function shouldShowPossessionField(form: Pick<AdminForm, "category" | "intent" | "template">) {
  return (
    form.template === "under-construction" ||
    form.intent === "Rent" ||
    form.category === "Residential Rent" ||
    form.category === "Commercial Lease"
  );
}

function possessionOptionsForForm(form: Pick<AdminForm, "category" | "intent" | "template">) {
  if (form.template === "under-construction") {
    return constructionPossessionOptions;
  }

  return rentalPossessionOptions;
}

function normalizePossession(
  form: Pick<AdminForm, "category" | "intent" | "template" | "possession">
) {
  if (!shouldShowPossessionField(form)) {
    return form.possession || "Ready to inspect";
  }

  const options = possessionOptionsForForm(form);
  return options.includes(form.possession) ? form.possession : options[0];
}

const emptyForm: AdminForm = {
  id: "",
  title: "",
  location: "",
  microLocation: "",
  price: "",
  budgetBand: "",
  category: "Residential Sale",
  intent: "Buy",
  propertyType: "Apartment",
  configuration: "",
  carpetArea: "",
  status: "Available",
  image: "",
  galleryText: "",
  furnishing: "Unfurnished",
  parking: "Open parking",
  possession: "Ready to inspect",
  amenitiesText: "Gated society\nSecurity\nLift access",
  description: "",
  landmarksText: "",
  featured: false,
  template: "residential",
  listingId: "",
  postedOn: "",
  expiryOn: "",
  verificationDone: false,
  videoCount: 0,
  voiceoverAvailable: false,
  currentCredits: 0,
  totalCreditsApplied: 0,
  localityPercentile: "NA",
  views: "NA",
  responses: "NA"
};

function propertyToForm(property: Property): AdminForm {
  return {
    id: property.id,
    title: property.title,
    location: property.location,
    microLocation: property.microLocation,
    price: property.price,
    budgetBand: property.budgetBand,
    category: property.category,
    intent: property.intent,
    propertyType: property.propertyType,
    configuration: normalizeConfiguration(property.category, property.configuration),
    carpetArea: property.carpetArea,
    status: property.status,
    image: property.image,
    galleryText: property.gallery.join("\n"),
    furnishing: normalizeFurnishing(property.furnishing),
    parking: normalizeParking(property.parking),
    possession: property.possession,
    amenitiesText: property.amenities.join("\n"),
    description: property.description,
    landmarksText: property.landmarks.join("\n"),
    featured: property.featured,
    template: property.template,
    listingId: property.listingMeta?.listingId ?? "",
    postedOn: property.listingMeta?.postedOn ?? "",
    expiryOn: property.listingMeta?.expiryOn ?? "",
    verificationDone: property.listingMeta?.verificationDone ?? false,
    videoCount: property.listingMeta?.videoCount ?? 0,
    voiceoverAvailable: property.listingMeta?.voiceoverAvailable ?? false,
    currentCredits: property.listingMeta?.currentCredits ?? 0,
    totalCreditsApplied: property.listingMeta?.totalCreditsApplied ?? 0,
    localityPercentile: property.listingMeta?.localityPercentile ?? "NA",
    views: property.listingMeta?.views ?? "NA",
    responses: property.listingMeta?.responses ?? "NA"
  };
}

function formToPayload(form: AdminForm) {
  return {
    id: form.id || undefined,
    title: form.title,
    location: form.location,
    microLocation: form.microLocation,
    price: form.price,
    budgetBand: form.budgetBand,
    category: form.category,
    intent: form.intent,
    propertyType: form.propertyType,
    configuration: form.configuration,
    carpetArea: form.carpetArea,
    status: form.status,
    image: form.image,
    galleryText: form.galleryText,
    furnishing: form.furnishing,
    parking: form.parking,
    possession: shouldShowPossessionField(form)
      ? form.possession
      : form.possession || "Ready to inspect",
    amenitiesText: form.amenitiesText,
    description: form.description,
    landmarksText: form.landmarksText,
    featured: form.featured,
    template: form.template,
    listingMeta: {
      subscriptionId: "Admin",
      listingPack: "Manual",
      listingId: form.listingId,
      postedOn: form.postedOn,
      expiryOn: form.expiryOn,
      verificationDone: form.verificationDone,
      photoCount: parseGalleryText(form.galleryText).length,
      videoCount: Number(form.videoCount) || 0,
      voiceoverAvailable: form.voiceoverAvailable,
      currentCredits: Number(form.currentCredits) || 0,
      totalCreditsApplied: Number(form.totalCreditsApplied) || 0,
      localityPercentile: form.localityPercentile,
      views: form.views,
      responses: form.responses
    }
  };
}

function parseGalleryText(value: string) {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function setField<Key extends keyof AdminForm>(
  setter: React.Dispatch<React.SetStateAction<AdminForm>>,
  key: Key,
  value: AdminForm[Key]
) {
  setter((current) => ({ ...current, [key]: value }));
}

export function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [presets, setPresets] = useState<ProjectPreset[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState("");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState<AdminForm>(emptyForm);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function loadAdminData() {
    const [propertiesResponse, presetsResponse] = await Promise.all([
      fetch("/api/admin/properties"),
      fetch("/api/admin/project-presets")
    ]);

    if (!propertiesResponse.ok || !presetsResponse.ok) {
      setAuthenticated(false);
      return;
    }

    const propertiesJson = (await propertiesResponse.json()) as {
      properties: Property[];
    };
    const presetsJson = (await presetsResponse.json()) as {
      presets: ProjectPreset[];
    };

    setProperties(propertiesJson.properties);
    setPresets(presetsJson.presets);
  }

  useEffect(() => {
    async function checkSession() {
      const response = await fetch("/api/admin/session");
      const json = (await response.json()) as { authenticated: boolean };
      setAuthenticated(json.authenticated);
      setCheckingSession(false);

      if (json.authenticated) {
        await loadAdminData();
      }
    }

    checkSession();
  }, []);

  const filteredProperties = useMemo(() => {
    const needle = query.toLowerCase().trim();
    if (!needle) return properties;

    return properties.filter((property) =>
      [
        property.title,
        property.location,
        property.microLocation,
        property.price,
        property.listingMeta?.listingId
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(needle)
    );
  }, [properties, query]);
  const selectedPreset = useMemo(
    () => presets.find((preset) => preset.id === selectedPresetId),
    [presets, selectedPresetId]
  );
  const isResidentialListing = isResidentialCategory(form.category);
  const showPossessionField = shouldShowPossessionField(form);
  const possessionOptions = possessionOptionsForForm(form);
  const galleryImages = useMemo(
    () => parseGalleryText(form.galleryText),
    [form.galleryText]
  );

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      setLoginError("Invalid username or password.");
      return;
    }

    setAuthenticated(true);
    await loadAdminData();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setProperties([]);
    setForm(emptyForm);
    setSelectedId("");
    setSelectedPresetId("");
  }

  function startNew() {
    setSelectedId("");
    setSelectedPresetId("");
    setForm(emptyForm);
    setStatus("New listing ready.");
  }

  function editProperty(property: Property) {
    setSelectedId(property.id);
    setSelectedPresetId("");
    setForm(propertyToForm(property));
    setStatus(`Editing ${property.title}`);
  }

  function handleCategoryChange(category: PropertyCategory) {
    setForm((current) => {
      const next = {
        ...current,
        category,
        intent: categoryToIntent(category),
        template: categoryToTemplate(category),
        configuration: normalizeConfiguration(category, current.configuration)
      };

      return {
        ...next,
        possession: normalizePossession(next)
      };
    });
  }

  function handleIntentChange(intent: PropertyIntent) {
    setForm((current) => {
      const next = { ...current, intent };

      return {
        ...next,
        possession: normalizePossession(next)
      };
    });
  }

  function handleTemplateChange(template: PropertyTemplate) {
    setForm((current) => {
      const next = { ...current, template };

      return {
        ...next,
        possession: normalizePossession(next)
      };
    });
  }

  function applyPreset(presetId: string) {
    setSelectedPresetId(presetId);

    if (!presetId) {
      setStatus("Manual listing mode. Add society or premise details manually.");
      return;
    }

    const preset = presets.find((item) => item.id === presetId);
    if (!preset) return;
    const intent = categoryToIntent(preset.defaultCategory);
    const template = categoryToTemplate(preset.defaultCategory);

    setForm((current) => {
      const next = {
        ...current,
        title: current.title || `${preset.name} property listing`,
        location: preset.locality,
        microLocation: preset.name,
        category: preset.defaultCategory,
        propertyType: preset.defaultPropertyType,
        configuration: isResidentialCategory(preset.defaultCategory)
          ? normalizeConfiguration(preset.defaultCategory, current.configuration)
          : preset.defaultConfiguration,
        intent,
        template,
        amenitiesText: preset.amenities.join("\n"),
        landmarksText: preset.landmarks.join("\n"),
        description: current.description || preset.description
      };

      return {
        ...next,
        possession: normalizePossession(next)
      };
    });
    setStatus(`Applied preset: ${preset.name}`);
  }

  async function handleUpload(files: FileList | null) {
    if (!files?.length) return;

    setUploading(true);
    setStatus("Uploading photos...");

    const formData = new FormData();
    Array.from(files).forEach((file) => formData.append("files", file));

    const response = await fetch("/api/admin/uploads", {
      method: "POST",
      body: formData
    });
    const json = (await response.json()) as { ok: boolean; urls?: string[]; message?: string };

    setUploading(false);

    if (!response.ok || !json.urls) {
      setStatus(json.message ?? "Upload failed.");
      return;
    }

    setForm((current) => {
      const existing = current.galleryText
        ? parseGalleryText(current.galleryText)
        : [];
      const gallery = [...existing, ...json.urls!];

      return {
        ...current,
        image: current.image || json.urls![0],
        galleryText: gallery.join("\n")
      };
    });
    setStatus(`${json.urls.length} photo(s) uploaded.`);
  }

  function setCoverImage(image: string) {
    setForm((current) => ({ ...current, image }));
    setStatus("Cover image updated.");
  }

  async function saveListing(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setStatus("Saving listing...");

    const payload = formToPayload(form);
    const response = await fetch(
      selectedId ? `/api/admin/properties/${selectedId}` : "/api/admin/properties",
      {
        method: selectedId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );
    const json = (await response.json()) as {
      ok: boolean;
      property?: Property;
      message?: string;
    };

    setSaving(false);

    if (!response.ok || !json.property) {
      setStatus(json.message ?? "Save failed.");
      return;
    }

    await loadAdminData();
    setSelectedId(json.property.id);
    setForm(propertyToForm(json.property));
    setStatus(`Listing saved. Tracking ID: ${getPropertyTrackingId(json.property)}`);
  }

  async function deletePropertyById(property: Property) {
    if (!confirm(`Delete "${property.title}" from the public website?`)) return;

    const response = await fetch(`/api/admin/properties/${property.id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      setStatus("Delete failed.");
      return;
    }

    await loadAdminData();
    if (selectedId === property.id) {
      setSelectedId("");
      setSelectedPresetId("");
      setForm(emptyForm);
    }
    setStatus(`Deleted ${property.title} from public website.`);
  }

  async function deleteListing() {
    if (!selectedId) return;
    const selectedProperty = properties.find((property) => property.id === selectedId);

    if (!selectedProperty) return;
    await deletePropertyById(selectedProperty);
  }

  if (checkingSession) {
    return (
      <section className="premium-band min-h-screen py-16">
        <div className="container-px">
          <p className="text-sm font-semibold text-muted">Checking admin session...</p>
        </div>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="premium-band min-h-screen py-16">
        <div className="container-px flex min-h-[70vh] items-center justify-center">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-md rounded-lg border border-white bg-white p-7 shadow-card ring-1 ring-line/70"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-700 text-white">
              <Lock size={22} aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-2xl font-semibold text-ink">Aarambh Admin</h1>
            <div className="mt-6 grid gap-4">
              <input
                className="field"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Username"
                autoComplete="username"
              />
              <input
                className="field"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Password"
                type="password"
                autoComplete="current-password"
              />
            </div>
            {loginError ? (
              <p className="mt-4 rounded-lg bg-clay-50 px-4 py-3 text-sm font-semibold text-clay-700">
                {loginError}
              </p>
            ) : null}
            <button
              type="submit"
              className="focus-ring mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Login
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="premium-band min-h-screen py-8">
      <div className="container-px">
        <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow">Hidden admin</p>
            <h1 className="mt-2 text-3xl font-semibold text-ink">
              Property Management
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startNew}
              className="focus-ring inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white"
            >
              <Plus size={17} aria-hidden="true" />
              New Listing
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink"
            >
              <LogOut size={17} aria-hidden="true" />
              Logout
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 xl:grid-cols-[360px_1fr]">
          <aside className="rounded-lg border border-white bg-white/90 p-5 shadow-card ring-1 ring-line/70">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                className="field pl-10"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search listings"
              />
            </div>
            <div className="mt-5 grid max-h-[70vh] gap-3 overflow-auto pr-1">
              {filteredProperties.map((property) => {
                const selected = selectedId === property.id;

                return (
                  <article
                    key={property.id}
                    className={
                      selectedId === property.id
                        ? "rounded-lg border border-emerald-200 bg-emerald-50 p-4 shadow-sm"
                        : "rounded-lg border border-line bg-white p-4 transition hover:border-emerald-200"
                    }
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => editProperty(property)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="text-sm font-semibold text-ink">{property.title}</p>
                        <div className="mt-2">
                          <PropertyTrackingBadge property={property} />
                        </div>
                        <p className="mt-1 text-xs text-muted">
                          {property.microLocation}, {property.location}
                        </p>
                        <p className="mt-2 text-xs font-semibold text-emerald-800">
                          {property.price}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePropertyById(property)}
                        className={
                          selected
                            ? "focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-clay-50 text-clay-700 transition hover:bg-clay-100"
                            : "focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-muted transition hover:border-clay-100 hover:bg-clay-50 hover:text-clay-700"
                        }
                        aria-label={`Delete ${property.title}`}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </aside>

          <form
            onSubmit={saveListing}
            className="rounded-lg border border-white bg-white/92 p-5 shadow-card ring-1 ring-line/70 lg:p-7"
          >
            <div className="grid gap-5 lg:grid-cols-3">
              <div className="lg:col-span-3">
                <label className="text-sm font-semibold text-ink">
                  Project preset optional
                </label>
                <select
                  className="field mt-2"
                  value={selectedPresetId}
                  onChange={(event) => applyPreset(event.target.value)}
                >
                  <option value="">No preset / manual listing</option>
                  {presets.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.name}
                    </option>
                  ))}
                </select>
              </div>

              <Field label="Title" className="lg:col-span-2">
                <input
                  className="field"
                  value={form.title}
                  onChange={(event) => setField(setForm, "title", event.target.value)}
                  required
                />
              </Field>
              {selectedPreset ? (
                <div className="rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                  <p className="text-xs font-semibold uppercase text-emerald-800">
                    Preset applied
                  </p>
                  <p className="mt-2 text-sm font-semibold text-ink">
                    {selectedPreset.name}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {selectedPreset.locality}, {selectedPreset.city}
                  </p>
                </div>
              ) : (
                <Field label="Society / Premise">
                  <input
                    className="field"
                    value={form.microLocation}
                    onChange={(event) =>
                      setField(setForm, "microLocation", event.target.value)
                    }
                    placeholder="Example: Amanora Neo Towers"
                  />
                </Field>
              )}
              <Field label="Locality">
                <input
                  className="field"
                  value={form.location}
                  onChange={(event) => setField(setForm, "location", event.target.value)}
                />
              </Field>
              <Field label="Price / Rent">
                <input
                  className="field"
                  value={form.price}
                  onChange={(event) => setField(setForm, "price", event.target.value)}
                  required
                />
              </Field>
              <Field label="Category">
                <select
                  className="field"
                  value={form.category}
                  onChange={(event) =>
                    handleCategoryChange(event.target.value as PropertyCategory)
                  }
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </Field>
              <Field label="Intent">
                <select
                  className="field"
                  value={form.intent}
                  onChange={(event) =>
                    handleIntentChange(event.target.value as PropertyIntent)
                  }
                >
                  {intents.map((intent) => (
                    <option key={intent}>{intent}</option>
                  ))}
                </select>
              </Field>
              <Field label="Status">
                <select
                  className="field"
                  value={form.status}
                  onChange={(event) =>
                    setField(setForm, "status", event.target.value as PropertyStatus)
                  }
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </Field>
              <Field label="Property type">
                <input
                  className="field"
                  value={form.propertyType}
                  onChange={(event) =>
                    setField(setForm, "propertyType", event.target.value)
                  }
                />
              </Field>
              <Field label={isResidentialListing ? "Configuration" : "Unit format"}>
                {isResidentialListing ? (
                  <select
                    className="field"
                    value={form.configuration}
                    onChange={(event) =>
                      setField(setForm, "configuration", event.target.value)
                    }
                    required
                  >
                    <option value="">Select BHK</option>
                    {residentialConfigurations.map((configuration) => (
                      <option key={configuration}>{configuration}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    className="field"
                    value={form.configuration}
                    onChange={(event) =>
                      setField(setForm, "configuration", event.target.value)
                    }
                    placeholder="Example: Retail shop, Office space"
                  />
                )}
              </Field>
              <Field label="Carpet area">
                <input
                  className="field"
                  value={form.carpetArea}
                  onChange={(event) =>
                    setField(setForm, "carpetArea", event.target.value)
                  }
                />
              </Field>
              <Field label="Furnishing">
                <select
                  className="field"
                  value={form.furnishing}
                  onChange={(event) =>
                    setField(setForm, "furnishing", event.target.value)
                  }
                >
                  {furnishingOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
              <Field label="Parking">
                <select
                  className="field"
                  value={form.parking}
                  onChange={(event) => setField(setForm, "parking", event.target.value)}
                >
                  {parkingOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </Field>
              {showPossessionField ? (
                <Field label="Possession">
                  <select
                    className="field"
                    value={form.possession}
                    onChange={(event) =>
                      setField(setForm, "possession", event.target.value)
                    }
                  >
                    {possessionOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </Field>
              ) : null}
              <Field label="Template">
                <select
                  className="field"
                  value={form.template}
                  onChange={(event) =>
                    handleTemplateChange(event.target.value as PropertyTemplate)
                  }
                >
                  {templates.map((template) => (
                    <option key={template}>{template}</option>
                  ))}
                </select>
              </Field>

              <Field label="Description" className="lg:col-span-3">
                <textarea
                  className="field min-h-28"
                  value={form.description}
                  onChange={(event) =>
                    setField(setForm, "description", event.target.value)
                  }
                />
              </Field>
              <Field label="Amenities" className="lg:col-span-1">
                <textarea
                  className="field min-h-28"
                  value={form.amenitiesText}
                  onChange={(event) =>
                    setField(setForm, "amenitiesText", event.target.value)
                  }
                />
              </Field>
              <Field label="Landmarks" className="lg:col-span-1">
                <textarea
                  className="field min-h-28"
                  value={form.landmarksText}
                  onChange={(event) =>
                    setField(setForm, "landmarksText", event.target.value)
                  }
                />
              </Field>
              <Field label="Gallery URLs" className="lg:col-span-1">
                <textarea
                  className="field min-h-28"
                  value={form.galleryText}
                  onChange={(event) =>
                    setField(setForm, "galleryText", event.target.value)
                  }
                />
              </Field>

              <div className="rounded-lg border border-line bg-ivory p-4 lg:col-span-3">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-emerald-200 bg-white px-4 py-6 text-sm font-semibold text-emerald-800">
                  <ImagePlus size={18} aria-hidden="true" />
                  {uploading ? "Uploading..." : "Upload listing photos"}
                  <input
                    type="file"
                    multiple
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(event) => handleUpload(event.target.files)}
                  />
                </label>
              </div>

              <CoverImagePicker
                images={galleryImages}
                coverImage={form.image || galleryImages[0] || ""}
                onSelect={setCoverImage}
              />

              <div className="lg:col-span-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(event) =>
                      setField(setForm, "featured", event.target.checked)
                    }
                  />
                  Featured
                </label>
              </div>
            </div>

            {status ? (
              <p className="mt-5 rounded-lg bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
                {status}
              </p>
            ) : null}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={saving}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                <Save size={17} aria-hidden="true" />
                {saving ? "Saving..." : "Save Listing"}
              </button>
              {selectedId ? (
                <button
                  type="button"
                  onClick={deleteListing}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-clay-100 bg-clay-50 px-5 py-3 text-sm font-semibold text-clay-700"
                >
                  <Trash2 size={17} aria-hidden="true" />
                  Delete Listing
                </button>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  className,
  children
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={className}>
      <span className="text-sm font-semibold text-ink">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function CoverImagePicker({
  images,
  coverImage,
  onSelect
}: {
  images: string[];
  coverImage: string;
  onSelect: (image: string) => void;
}) {
  if (!images.length) return null;

  return (
    <div className="rounded-lg border border-line bg-white p-4 lg:col-span-3">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-ink">Cover image</p>
          <p className="mt-1 text-xs leading-5 text-muted">
            Choose the photo that should appear first on cards and property pages.
          </p>
        </div>
        <p className="text-xs font-semibold text-muted">
          {images.length} photo{images.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((image, index) => {
          const selected = image === coverImage;

          return (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => onSelect(image)}
              className={
                selected
                  ? "rounded-lg border-2 border-emerald-700 bg-emerald-50 p-2 text-left"
                  : "rounded-lg border border-line bg-white p-2 text-left transition hover:border-emerald-200"
              }
            >
              <span
                className="block aspect-[4/3] rounded-md bg-ivory bg-cover bg-center"
                style={{ backgroundImage: `url(${JSON.stringify(image)})` }}
              />
              <span
                className={
                  selected
                    ? "mt-2 block text-xs font-semibold text-emerald-800"
                    : "mt-2 block text-xs font-semibold text-muted"
                }
              >
                {selected ? "Cover image" : "Set as cover"}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Building2,
  CalendarClock,
  Car,
  CheckCircle2,
  Layers3,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles
} from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { PriceCalculator } from "@/components/PriceCalculator";
import { ListingTypeBadge, PropertyTrackingBadge } from "@/components/PropertyBadges";
import { PropertyGallery } from "@/components/PropertyGallery";
import { PropertyCard } from "@/components/PropertyCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  amanoraTownship,
  formatFloorCount,
  formatSizeRange,
  getAmanoraProjectForProperty,
  getPossessionLabel,
  getProjectAgeLabel
} from "@/lib/amanora-projects";
import { siteConfig } from "@/lib/data";
import { getAllProperties, getPropertyBySlug } from "@/lib/property-service";

type PropertyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateStaticParams() {
  const properties = await getAllProperties();

  return properties.map((property) => ({
    slug: property.slug
  }));
}

export async function generateMetadata({
  params
}: PropertyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Property Not Found"
    };
  }

  return {
    title: property.title,
    description: `${property.title} in ${property.location}. ${property.price}, ${property.carpetArea}, ${property.configuration}.`
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const properties = await getAllProperties();
  const amanoraProject = getAmanoraProjectForProperty(property);
  const similarProperties = properties
    .filter(
      (item) =>
        item.slug !== property.slug &&
        (item.location === property.location ||
          item.intent === property.intent ||
          item.propertyType === property.propertyType)
    )
    .slice(0, 3);

  const templateLabel =
    property.template === "pre-leased"
      ? "Pre-leased asset"
      : property.template === "under-construction"
        ? "Under-construction inventory"
        : property.template === "commercial"
          ? "Commercial property"
          : "Residential property";
  const quickFacts = [
    { icon: Ruler, label: "Carpet area", value: property.carpetArea },
    { icon: Building2, label: "Configuration", value: property.configuration },
    { icon: Car, label: "Parking", value: property.parking },
    { icon: CheckCircle2, label: "Availability", value: property.possession }
  ];
  const projectFacts = amanoraProject
    ? [
        {
          icon: BadgeCheck,
          label: "Project status",
          value: amanoraProject.status
        },
        {
          icon: CalendarClock,
          label: "Project age",
          value: getProjectAgeLabel(amanoraProject)
        },
        {
          icon: Building2,
          label: "Towers / floors",
          value: [
            amanoraProject.towerCount
              ? `${amanoraProject.towerCount} towers`
              : null,
            formatFloorCount(amanoraProject)
          ]
            .filter(Boolean)
            .join(" / ")
        },
        {
          icon: Layers3,
          label: "Configurations",
          value: amanoraProject.configurations.length
            ? amanoraProject.configurations.join(", ")
            : "To be verified"
        },
        {
          icon: Ruler,
          label: "Size range",
          value: formatSizeRange(amanoraProject)
        },
        {
          icon: ShieldCheck,
          label: "RERA",
          value: amanoraProject.rera?.join(", ") ?? "To be verified"
        }
      ]
    : [];

  return (
    <>
      <section className="bg-[#f6f1e8] py-8 sm:py-10">
        <div className="container-px">
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_430px] xl:items-stretch">
            <div className="min-w-0">
              <PropertyGallery
                images={[property.image, ...property.gallery]}
                title={property.title}
              />
            </div>

            <aside className="flex h-full flex-col rounded-lg border border-line bg-white p-5 shadow-card sm:p-6">
              <div className="flex flex-wrap gap-2">
                <ListingTypeBadge property={property} />
                <PropertyTrackingBadge property={property} />
                <span className="inline-flex items-center rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-emerald-800">
                  {property.status}
                </span>
                {amanoraProject ? (
                  <span className="inline-flex items-center rounded-lg bg-brass-100 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                    {amanoraProject.name}
                  </span>
                ) : null}
              </div>

              <h1 className="mt-5 text-3xl font-semibold text-ink sm:text-4xl">
                {property.title}
              </h1>
              <p className="mt-4 flex items-start gap-2 text-sm font-medium text-muted">
                <MapPin size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                {property.microLocation}, {property.location}
              </p>

              <div className="mt-6 rounded-lg bg-[linear-gradient(135deg,#10251f_0%,#0f6b55_100%)] p-5 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white/68">Price / rent</p>
                    <p className="mt-1 text-3xl font-semibold">{property.price}</p>
                  </div>
                  <span className="rounded-lg bg-white/12 px-3 py-1.5 text-xs font-semibold text-white/82">
                    {templateLabel}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {quickFacts.map((item) => (
                  <div key={item.label} className="rounded-lg border border-line bg-ivory p-4">
                    <item.icon size={19} className="text-emerald-700" aria-hidden="true" />
                    <p className="mt-3 text-xs font-medium text-muted">{item.label}</p>
                    <p className="mt-1 text-sm font-semibold text-ink">{item.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-auto grid gap-3 pt-6 sm:grid-cols-2">
                <WhatsAppButton propertyTitle={property.title} label="WhatsApp Enquiry" />
                <a
                  href={siteConfig.phoneHref}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-emerald-200 hover:text-emerald-800"
                >
                  <Phone size={18} aria-hidden="true" />
                  Call Now
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {amanoraProject ? (
        <section className="bg-[linear-gradient(135deg,#13231f_0%,#0a4438_52%,#784632_100%)] py-14 text-white sm:py-16">
          <div className="container-px">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-sm font-semibold uppercase text-brass-100">
                  Amanora project profile
                </p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  {amanoraProject.name}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-8 text-white/78">
                  {amanoraProject.type} inside {amanoraTownship.location}.
                  Use this as the project-level context while the individual
                  flat details, price, area, and availability are verified
                  listing-wise.
                </p>
                <p className="mt-5 text-sm font-medium text-white/58">
                  Project data verified on {amanoraTownship.lastVerified}.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {projectFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="rounded-lg border border-white/12 bg-white/10 p-5 backdrop-blur"
                  >
                    <fact.icon
                      size={20}
                      className="text-brass-100"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-xs font-semibold uppercase text-white/55">
                      {fact.label}
                    </p>
                    <p className="mt-2 text-sm font-semibold leading-6 text-white">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <article className="rounded-lg border border-white/12 bg-white/10 p-6 backdrop-blur lg:col-span-2">
                <div className="flex items-center gap-2">
                  <Sparkles size={20} className="text-brass-100" aria-hidden="true" />
                  <h3 className="text-xl font-semibold">Project highlights</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    ...(amanoraProject.highlights ?? []),
                    `Possession: ${getPossessionLabel(amanoraProject)}`,
                    ...(amanoraProject.unitCount
                      ? [`${amanoraProject.unitCount} reported units`]
                      : []),
                    ...(amanoraProject.heightMeters
                      ? [`${amanoraProject.heightMeters} m height`]
                      : [])
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/12 bg-white/10 px-3 py-2 text-sm font-semibold text-white/86"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                {amanoraProject.verification ? (
                  <p className="mt-5 rounded-lg border border-brass-100/20 bg-brass-100/10 px-4 py-3 text-sm leading-6 text-brass-100">
                    {amanoraProject.verification}
                  </p>
                ) : null}
              </article>

              <article className="rounded-lg border border-white/12 bg-white/10 p-6 backdrop-blur">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={20} className="text-brass-100" aria-hidden="true" />
                  <h3 className="text-xl font-semibold">Township advantages</h3>
                </div>
                <div className="mt-5 grid gap-3">
                  {amanoraTownship.sharedFeatures.slice(0, 5).map((feature) => (
                    <p
                      key={feature}
                      className="flex gap-3 text-sm font-semibold leading-6 text-white/82"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-1 shrink-0 text-brass-100"
                        aria-hidden="true"
                      />
                      {feature}
                    </p>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-[#fffdf8] py-16 sm:py-20">
        <div className="container-px grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="grid gap-6">
            <article className="rounded-lg border border-line bg-white p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-semibold text-ink">Property overview</h2>
                <PropertyTrackingBadge property={property} />
              </div>
              <p className="mt-4 text-base leading-7 text-muted">{property.description}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-muted">Property type</p>
                  <p className="mt-1 font-semibold text-ink">{property.propertyType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Furnishing</p>
                  <p className="mt-1 font-semibold text-ink">{property.furnishing}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Category</p>
                  <p className="mt-1 font-semibold text-ink">{property.category}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">Status</p>
                  <p className="mt-1 font-semibold text-ink">{property.status}</p>
                </div>
              </div>
            </article>

            <PriceCalculator
              price={property.price}
              category={property.category}
              intent={property.intent}
              template={property.template}
              isAmanoraProject={Boolean(amanoraProject)}
            />

            <article className="rounded-lg border border-line bg-white p-6 shadow-card">
              <h2 className="text-2xl font-semibold text-ink">Amenities</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <p key={amenity} className="flex items-start gap-3 text-sm font-semibold text-ink">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    {amenity}
                  </p>
                ))}
              </div>
            </article>

            <article className="rounded-lg border border-line bg-white p-6 shadow-card">
              <h2 className="text-2xl font-semibold text-ink">Nearby landmarks</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {property.landmarks.map((landmark) => (
                  <p key={landmark} className="flex items-start gap-3 text-sm font-semibold text-ink">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
                    {landmark}
                  </p>
                ))}
              </div>
            </article>
          </div>

          <ContactForm propertyTitle={property.title} />
        </div>
      </section>

      {similarProperties.length ? (
        <section className="bg-[linear-gradient(135deg,#10251f_0%,#1f4d3f_52%,#714d36_100%)] py-16 text-white sm:py-20">
          <div className="container-px">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase text-brass-100">
                Similar properties
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                More options worth comparing
              </h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {similarProperties.map((item) => (
                <PropertyCard key={item.id} property={item} variant="spotlight" />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

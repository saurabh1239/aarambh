import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { PropertiesClient } from "@/components/PropertiesClient";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { isAmanoraProperty } from "@/lib/amanora";
import { getAllProperties } from "@/lib/property-service";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse Pune residential and commercial properties by location, budget, type, and configuration."
};

export const dynamic = "force-dynamic";

export default async function PropertiesPage() {
  const properties = await getAllProperties();
  const amanoraProperties = properties.filter(isAmanoraProperty);
  const amanoraCommercialCount = amanoraProperties.filter(
    (property) => property.intent === "Commercial"
  ).length;
  const amanoraResidentialCount =
    amanoraProperties.length - amanoraCommercialCount;

  return (
    <>
      <section className="premium-band pb-10 pt-16 sm:pt-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Properties"
            title="Browse residential and commercial listings"
            description="Filter mock listings across sale, rent, lease, shops, offices, showrooms, and pre-leased properties. The same structure can later connect to a database or admin panel."
          />
        </div>
      </section>

      {amanoraProperties.length ? (
        <section
          id="amanora-special"
          className="relative overflow-hidden bg-ink py-14 text-white sm:py-16"
        >
          <Image
            src="/images/amanora-clean-hero.png"
            alt="Amanora Park Town skyline"
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,32,28,0.96)_0%,rgba(10,68,56,0.88)_54%,rgba(120,70,50,0.72)_100%)]" />
          <div className="container-px relative">
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase text-brass-100">
                  Amanora special
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
                  Amanora-focused listings for homes, retail, showrooms, and
                  lease enquiries
                </h2>
                <p className="mt-4 text-base leading-8 text-white/78">
                  This collection only shows properties connected to Amanora
                  Park Town and nearby Amanora projects, so visitors can move
                  straight into the inventory they came for.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[440px]">
                {[
                  { label: "Listings", value: amanoraProperties.length },
                  { label: "Residential", value: amanoraResidentialCount },
                  { label: "Commercial", value: amanoraCommercialCount }
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur"
                  >
                    <p className="text-2xl font-semibold">{item.value}</p>
                    <p className="mt-1 text-sm text-white/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#all-properties"
                className="focus-ring inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink shadow-card transition hover:bg-pearl"
              >
                Continue to All Listings
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="WhatsApp for Amanora"
                message="Hello Aarambh Realty, I want to enquire about Amanora properties."
              />
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {amanoraProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  variant="spotlight"
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="all-properties" className="premium-band pb-16 sm:pb-20">
        <div className="container-px">
          <div className="pt-10">
            <PropertiesClient properties={properties} />
          </div>
        </div>
      </section>
    </>
  );
}

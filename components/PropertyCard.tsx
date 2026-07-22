import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Images, MapPin } from "lucide-react";

import { ListingTypeBadge, PropertyTrackingBadge } from "@/components/PropertyBadges";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { cn } from "@/lib/utils";
import type { Property } from "@/types";

type PropertyCardProps = {
  property: Property;
  variant?: "default" | "spotlight";
};

export function PropertyCard({ property, variant = "default" }: PropertyCardProps) {
  const spotlight = variant === "spotlight";

  return (
    <article
      className={cn(
        "overflow-hidden rounded-lg transition hover:-translate-y-1",
        spotlight
          ? "border border-brass-100/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0.08)_100%)] text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)] ring-1 ring-white/10 backdrop-blur hover:bg-white/18"
          : "border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] shadow-card ring-1 ring-line/70 hover:shadow-soft"
      )}
    >
      <div className="h-1 bg-[linear-gradient(90deg,#0f6b55,#b88942,#a95f43)]" />
      <Link href={`/properties/${property.slug}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-emerald-50">
          <Image
            src={property.image}
            alt={property.title}
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition duration-500 hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,rgba(23,32,28,0)_0%,rgba(23,32,28,0.55)_100%)]" />
          <ListingTypeBadge
            property={property}
            tone="overlay"
            className="absolute left-4 top-4"
          />
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-white/92 px-3 py-1.5 text-xs font-semibold text-ink shadow-sm">
            <Images size={14} aria-hidden="true" />
            {property.gallery.length} photos
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div
          className={cn(
            "flex flex-wrap gap-2 text-xs font-semibold",
            spotlight ? "text-white/72" : "text-muted"
          )}
        >
          <PropertyTrackingBadge property={property} tone={spotlight ? "dark" : "light"} />
          <span
            className={cn(
              "rounded-lg px-3 py-1",
              spotlight ? "bg-white/12 text-white" : "bg-clay-50 text-clay-700"
            )}
          >
            {property.propertyType}
          </span>
        </div>

        <Link href={`/properties/${property.slug}`}>
          <h3
            className={cn(
              "mt-4 text-xl font-semibold transition",
              spotlight
                ? "text-white hover:text-brass-100"
                : "text-ink hover:text-emerald-800"
            )}
          >
            {property.title}
          </h3>
        </Link>

        <p
          className={cn(
            "mt-3 flex items-start gap-2 text-sm",
            spotlight ? "text-white/72" : "text-muted"
          )}
        >
          <MapPin
            size={17}
            className={cn(
              "mt-0.5 shrink-0",
              spotlight ? "text-brass-100" : "text-emerald-700"
            )}
            aria-hidden="true"
          />
          {property.microLocation}, {property.location}
        </p>

        <div
          className={cn(
            "mt-5 grid grid-cols-2 gap-3 rounded-lg border p-4 text-sm",
            spotlight
              ? "border-white/12 bg-white/10"
              : "border-line bg-white/70"
          )}
        >
          <div>
            <p className={spotlight ? "text-white/62" : "text-muted"}>Price</p>
            <p className={cn("mt-1 font-semibold", spotlight ? "text-white" : "text-ink")}>{property.price}</p>
          </div>
          <div>
            <p className={spotlight ? "text-white/62" : "text-muted"}>
              Carpet area
            </p>
            <p className={cn("mt-1 font-semibold", spotlight ? "text-white" : "text-ink")}>{property.carpetArea}</p>
          </div>
          <div>
            <p className={spotlight ? "text-white/62" : "text-muted"}>Config</p>
            <p className={cn("mt-1 font-semibold", spotlight ? "text-white" : "text-ink")}>{property.configuration}</p>
          </div>
          <div>
            <p className={spotlight ? "text-white/62" : "text-muted"}>
              Possession
            </p>
            <p className={cn("mt-1 font-semibold", spotlight ? "text-white" : "text-ink")}>{property.possession}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <Link
            href={`/properties/${property.slug}`}
            className={cn(
              "focus-ring inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition",
              spotlight
                ? "border-white/15 bg-white text-ink hover:bg-brass-100"
                : "border-line bg-white text-ink hover:border-emerald-200 hover:text-emerald-800"
            )}
          >
            View Details
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <WhatsAppButton
            variant={spotlight ? "primary" : "compact"}
            label="WhatsApp Enquiry"
            propertyTitle={property.title}
            className="px-3 py-3"
          />
        </div>
      </div>
    </article>
  );
}

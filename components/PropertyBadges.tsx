import { Hash } from "lucide-react";

import {
  getListingKind,
  getListingLabel,
  getPropertyTrackingId,
  type ListingKind
} from "@/lib/listing-labels";
import { cn } from "@/lib/utils";
import type { Property } from "@/types";

type BadgeTone = "light" | "dark" | "overlay";

const lightClasses: Record<ListingKind, string> = {
  resale: "bg-ink text-white ring-1 ring-ink/10",
  rental: "bg-emerald-700 text-white ring-1 ring-emerald-900/10",
  "under-construction": "bg-brass-100 text-ink ring-1 ring-brass-100/40",
  "pre-leased": "bg-[#2f4d46] text-white ring-1 ring-emerald-900/10",
  commercial: "bg-clay-700 text-white ring-1 ring-clay-900/10"
};

const darkClasses: Record<ListingKind, string> = {
  resale: "bg-white text-ink",
  rental: "bg-emerald-300 text-ink",
  "under-construction": "bg-brass-100 text-ink",
  "pre-leased": "bg-white/90 text-ink",
  commercial: "bg-clay-100 text-clay-900"
};

const overlayClasses: Record<ListingKind, string> = {
  resale: "bg-ink/90 text-white",
  rental: "bg-emerald-700/92 text-white",
  "under-construction": "bg-brass-100/94 text-ink",
  "pre-leased": "bg-[#2f4d46]/92 text-white",
  commercial: "bg-clay-700/92 text-white"
};

export function ListingTypeBadge({
  property,
  tone = "light",
  className
}: {
  property: Property;
  tone?: BadgeTone;
  className?: string;
}) {
  const kind = getListingKind(property);
  const classes =
    tone === "dark"
      ? darkClasses[kind]
      : tone === "overlay"
        ? overlayClasses[kind]
        : lightClasses[kind];

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] shadow-sm",
        classes,
        className
      )}
    >
      {getListingLabel(kind)}
    </span>
  );
}

export function PropertyTrackingBadge({
  property,
  tone = "light",
  className
}: {
  property: Property;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold shadow-sm",
        tone === "dark"
          ? "bg-white/12 text-white ring-1 ring-white/14"
          : tone === "overlay"
            ? "bg-white/92 text-ink"
            : "bg-ivory text-ink ring-1 ring-line",
        className
      )}
    >
      <Hash size={13} aria-hidden="true" />
      {getPropertyTrackingId(property)}
    </span>
  );
}

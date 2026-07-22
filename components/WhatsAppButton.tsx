import { MessageCircle } from "lucide-react";

import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";

type WhatsAppButtonProps = {
  label?: string;
  message?: string;
  propertyTitle?: string;
  className?: string;
  variant?: "primary" | "outline" | "compact";
};

export function WhatsAppButton({
  label = "Talk on WhatsApp",
  message,
  propertyTitle,
  className,
  variant = "primary"
}: WhatsAppButtonProps) {
  const enquiryText =
    message ??
    `Hello Aarambh Realty, I want to enquire about ${
      propertyTitle ?? "properties in Pune"
    }.`;
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    enquiryText
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={cn(
        "focus-ring inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold transition",
        variant === "primary" &&
          "bg-emerald-700 px-5 py-3 text-white hover:bg-emerald-800",
        variant === "outline" &&
          "border border-emerald-700 bg-white px-5 py-3 text-emerald-800 hover:bg-emerald-50",
        variant === "compact" &&
          "border border-emerald-100 bg-emerald-50 px-4 py-2 text-emerald-800 hover:border-emerald-200 hover:bg-emerald-100",
        className
      )}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {label}
    </a>
  );
}

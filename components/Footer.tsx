import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { areasServed, siteConfig } from "@/lib/data";

const footerLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our Work" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-px grid gap-10 py-12 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-base font-semibold text-white">
              AR
            </span>
            <div>
              <p className="text-lg font-semibold text-ink">Aarambh Realty</p>
              <p className="text-sm text-muted">Residential and commercial property advisory</p>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-6 text-muted">
            Official firm website for property discovery, advisory, client work,
            and enquiries across Pune&apos;s residential and commercial markets.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">Explore</p>
          <div className="mt-4 grid gap-3">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition hover:text-emerald-800"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-ink">Contact</p>
          <div className="mt-4 grid gap-3 text-sm text-muted">
            <a href={siteConfig.phoneHref} className="flex items-start gap-3 hover:text-emerald-800">
              <Phone size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 hover:text-emerald-800">
              <Mail size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-3 hover:text-emerald-800"
            >
              <MessageCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
              WhatsApp enquiry
            </a>
            <p className="flex items-start gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
              {siteConfig.address}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-px flex flex-col gap-4 py-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 Aarambh Realty. All rights reserved.</p>
          <p className="max-w-3xl">
            Areas served: {areasServed.join(", ")}
          </p>
        </div>
      </div>
    </footer>
  );
}

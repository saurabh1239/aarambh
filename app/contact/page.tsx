import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Aarambh Realty for Pune residential and commercial property enquiries through form, WhatsApp, call, or email."
};

export default function ContactPage() {
  return (
    <>
      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Contact"
            title="Enquire with Aarambh Realty"
            description="Share your requirement for buying, selling, renting, commercial leasing, investment advisory, or property consultation."
            align="center"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
            <ContactForm />

            <aside className="grid gap-5">
              {[
                {
                  icon: Phone,
                  label: "Call",
                  value: siteConfig.phoneDisplay,
                  href: siteConfig.phoneHref
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: siteConfig.email,
                  href: `mailto:${siteConfig.email}`
                },
                {
                  icon: MapPin,
                  label: "Office address",
                  value: siteConfig.address
                },
                {
                  icon: Clock,
                  label: "Business hours",
                  value: siteConfig.hours
                }
              ].map((item) => {
                const content = (
                  <div className="rounded-lg border border-line bg-ivory p-5">
                    <item.icon size={22} className="text-emerald-700" aria-hidden="true" />
                    <p className="mt-4 text-sm font-semibold text-muted">{item.label}</p>
                    <p className="mt-1 text-base font-semibold text-ink">{item.value}</p>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} className="focus-ring rounded-lg">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}

              <div className="rounded-lg border border-line bg-white p-5 shadow-card">
                <p className="text-sm font-semibold text-muted">Quick enquiry</p>
                <div className="mt-4">
                  <WhatsAppButton className="w-full" />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="warm-band py-16 sm:py-20">
        <div className="container-px">
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-card">
            <div className="flex aspect-[16/7] min-h-72 items-center justify-center bg-emerald-50 p-8 text-center">
              <div>
                <MapPin size={32} className="mx-auto text-emerald-700" aria-hidden="true" />
                <p className="mt-4 text-xl font-semibold text-ink">Google Map Placeholder</p>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted">
                  Replace this block with an embedded Google Map once the office
                  location and Maps embed URL are finalized.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

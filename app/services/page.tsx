import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aarambh Realty services for buying, selling, renting, commercial real estate, investment advisory, and property consultation."
};

export default function ServicesPage() {
  return (
    <>
      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Services"
            title="Real estate services for individuals, owners, investors, and businesses"
            description="A practical service structure for Pune residential and commercial property needs."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="sage-band py-16 sm:py-20">
        <div className="container-px grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="How we work"
            title="Requirement first, property second"
            description="Aarambh Realty starts by understanding your objective, then narrows the market to relevant and verifiable options."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Requirement and budget mapping",
              "Location and property shortlist",
              "Site visits and comparison",
              "Negotiation and closure support"
            ].map((step, index) => (
              <div key={step} className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 shadow-card ring-1 ring-line/70">
                <p className="text-sm font-semibold text-emerald-800">Step {index + 1}</p>
                <p className="mt-3 text-lg font-semibold text-ink">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#0a4438_0%,#17201c_58%,#784632_100%)] py-16 text-white sm:py-20">
        <div className="container-px flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Need help choosing the right service?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">
              Share your requirement and the team can guide you toward the right
              property route.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton />
            <Link
              href="/contact"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Contact form
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

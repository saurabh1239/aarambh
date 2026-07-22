import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Compass, HeartHandshake, MapPin } from "lucide-react";

import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { areasServed } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Aarambh Realty, a Pune real estate advisory firm serving residential and commercial property clients."
};

const values = [
  "Transparent market guidance",
  "Practical shortlisting",
  "Respect for client budgets and timelines",
  "End-to-end coordination",
  "Long-term relationship mindset"
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white py-16 sm:py-20">
        <div className="container-px grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow">About Aarambh Realty</p>
            <h1 className="mt-3 text-4xl font-semibold text-ink sm:text-5xl">
              Built for clearer property decisions in Pune
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted">
              Aarambh Realty is a real estate advisory firm focused on helping
              buyers, sellers, tenants, investors, and businesses make informed
              residential and commercial property decisions.
            </p>
            <p className="mt-4 text-base leading-7 text-muted">
              The firm combines practical market knowledge, requirement-led
              shortlisting, coordinated site visits, and transparent guidance
              across Pune&apos;s active property corridors.
            </p>
            <div className="mt-8">
              <WhatsAppButton />
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-line bg-ivory shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=85"
              alt="Modern real estate advisory discussion"
              width={1400}
              height={1050}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-px grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Compass,
              title: "Mission",
              text: "To help clients find the right property with honest advice, thoughtful shortlisting, and dependable support."
            },
            {
              icon: Building2,
              title: "Vision",
              text: "To become a trusted Pune real estate brand for residential, commercial, and investor-focused property decisions."
            },
            {
              icon: HeartHandshake,
              title: "Values",
              text: "Clarity, accountability, consistency, and respect for every client's financial and personal goals."
            }
          ].map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-card">
              <item.icon size={26} className="text-emerald-700" aria-hidden="true" />
              <h2 className="mt-5 text-xl font-semibold text-ink">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Firm story"
              title="A relationship-first property practice"
              description="The Aarambh Realty experience starts with the requirement: why the client needs the property, how they plan to use it, what trade-offs matter, and which location genuinely fits."
            />
            <p className="mt-6 text-base leading-7 text-muted">
              This approach makes the website flexible for the next stage: admin
              managed properties, location SEO pages, enquiry tracking, and
              separate residential, commercial, under-construction, and
              pre-leased property templates.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-ivory p-6">
            <h3 className="text-xl font-semibold text-ink">Values in practice</h3>
            <div className="mt-5 grid gap-3">
              {values.map((value) => (
                <p key={value} className="rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink">
                  {value}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Areas and expertise"
            title="Residential and commercial coverage across Pune"
            description="Aarambh Realty supports apartments, rental homes, offices, shops, showrooms, pre-leased assets, and under-construction commercial inventory."
            align="center"
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {areasServed.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-3 text-sm font-semibold text-ink"
              >
                <MapPin size={17} className="text-emerald-700" aria-hidden="true" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

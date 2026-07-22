import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";

import { Hero } from "@/components/Hero";
import { PropertyCard } from "@/components/PropertyCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkCard } from "@/components/WorkCard";
import {
  areasServed,
  services,
  siteConfig,
  testimonials,
  whyChoose,
  workItems
} from "@/lib/data";
import { isAmanoraProperty } from "@/lib/amanora";
import { getAllProperties } from "@/lib/property-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const properties = await getAllProperties();
  const featuredProperties = properties.filter((property) => property.featured);
  const amanoraProperties = properties.filter(isAmanoraProperty);
  const amanoraCommercialCount = amanoraProperties.filter(
    (property) => property.intent === "Commercial"
  ).length;
  const amanoraResidentialCount =
    amanoraProperties.length - amanoraCommercialCount;

  return (
    <>
      <Hero />

      {amanoraProperties.length ? (
        <section
          id="amanora-home"
          className="relative overflow-hidden bg-[linear-gradient(135deg,#13231f_0%,#0a4438_48%,#6c3f2f_100%)] py-16 text-white sm:py-20"
        >
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(241,227,198,0.08)_0%,rgba(241,227,198,0)_36%,rgba(255,255,255,0.08)_100%)]" />
          <div className="container-px relative">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/15 shadow-[0_28px_90px_rgba(0,0,0,0.28)]">
                <Image
                  src="/images/amanora-clean-hero.png"
                  alt="Amanora Park Town skyline"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,32,28,0.08)_0%,rgba(23,32,28,0.84)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-sm font-semibold uppercase text-brass-100">
                    Amanora focus
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">
                    A curated lane for Amanora resale and commercial enquiries
                  </h2>
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase text-brass-100">
                  Amanora special
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
                  Featured Amanora flats, shops, showrooms, and lease options
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/78">
                  A focused collection for buyers, investors, tenants, and
                  business owners looking around Amanora Park Town, Amanora
                  Gold Towers, Neo Towers, Future Towers, Apex, Chambers, and
                  Amanora Mall.
                </p>

                <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
                  {[
                    { label: "Amanora listings", value: amanoraProperties.length },
                    { label: "Residential", value: amanoraResidentialCount },
                    { label: "Commercial", value: amanoraCommercialCount }
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur"
                    >
                      <p className="text-2xl font-semibold text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-white/70">{item.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/properties#amanora-special"
                    className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink shadow-card transition hover:bg-pearl"
                  >
                    View Amanora Properties
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <WhatsAppButton
                    label="Enquire for Amanora"
                    message="Hello Aarambh Realty, I want to enquire about Amanora properties."
                    className="sm:min-w-44"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {amanoraProperties.slice(0, 3).map((property) => (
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

      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured properties"
              title="Selected homes, offices, shops, and investment assets"
              description="A curated first look at properties across Pune's active residential and commercial corridors."
            />
            <Link
              href="/properties"
              className="focus-ring inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-white/90 px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-emerald-200 hover:bg-white hover:text-emerald-800"
            >
              View all properties
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProperties.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Services"
            title="Property guidance for every major real estate need"
            description="Support for purchase, sale, rental, leasing, investment, and consultation requirements."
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
        <div className="container-px grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Why choose Aarambh Realty"
            title="A quieter, clearer way to make property decisions"
            description="The website is structured to build trust before enquiry: transparent listings, practical advisory, proof of work, and direct contact actions."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {whyChoose.map((item) => (
              <article
                key={item.title}
                className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 shadow-card ring-1 ring-line/70"
              >
                <CheckCircle2 size={22} className="text-emerald-700" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="warm-band py-16 sm:py-20">
        <div className="container-px">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Our work"
              title="Recent deal support and requirement matching"
              description="Aarambh Realty helps clients shortlist, compare, visit, negotiate, and close across residential and commercial requirements."
            />
            <Link
              href="/our-work"
              className="focus-ring inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-white/90 px-5 py-3 text-sm font-semibold text-ink shadow-sm transition hover:border-emerald-200 hover:bg-white hover:text-emerald-800"
            >
              See our work
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {workItems.slice(0, 3).map((item) => (
              <WorkCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Client feedback"
            title="What clients say about the advisory experience"
            description="Mock feedback cards are included now and can later connect to verified reviews or admin-managed testimonials."
            align="center"
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard
                key={testimonial.clientName}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-px grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <SectionHeading
            eyebrow="Areas we serve"
            title="Pune micro-markets for homes and business spaces"
            description="The structure is ready for future SEO location pages for each service area."
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {areasServed.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 rounded-lg border border-white bg-pearl px-4 py-3 text-sm font-semibold text-ink shadow-sm ring-1 ring-line/70"
              >
                <MapPin size={17} className="text-emerald-700" aria-hidden="true" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#0a4438_0%,#17201c_58%,#784632_100%)] py-16 text-white sm:py-20">
        <div className="container-px grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-brass-100">
              Start with a clear requirement
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl">
              Looking for a property in Pune or planning to sell, lease, or invest?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">
              Share your preferred location, budget, purpose, and timeline. The
              team can respond with relevant properties and practical next steps.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <WhatsAppButton />
            <a
              href={siteConfig.phoneHref}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <Phone size={18} aria-hidden="true" />
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

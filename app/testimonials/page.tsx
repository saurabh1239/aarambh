import type { Metadata } from "next";

import { SectionHeading } from "@/components/SectionHeading";
import { TestimonialCard } from "@/components/TestimonialCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { testimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Client feedback for Aarambh Realty residential and commercial property services in Pune."
};

export default function TestimonialsPage() {
  return (
    <>
      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Testimonials"
            title="Client feedback across residential and commercial property work"
            description="Mock testimonial cards with rating placeholders are included for launch and can later connect to verified client feedback."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.clientName}
                testimonial={testimonial}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="warm-band py-16 sm:py-20">
        <div className="container-px rounded-lg border border-white bg-[linear-gradient(135deg,#ffffff_0%,#eef4ee_100%)] p-8 shadow-card ring-1 ring-line/70 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-3xl font-semibold text-ink">
                Ready to discuss your property requirement?
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
                Buyers, sellers, tenants, investors, and businesses can enquire
                directly on WhatsApp for a faster response.
              </p>
            </div>
            <WhatsAppButton />
          </div>
        </div>
      </section>
    </>
  );
}

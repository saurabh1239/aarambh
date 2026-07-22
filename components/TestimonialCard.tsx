import { Star } from "lucide-react";

import type { Testimonial } from "@/types";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 shadow-card ring-1 ring-line/70">
      <div className="flex gap-1 text-brass-500" aria-label={`${testimonial.rating} star rating`}>
        {Array.from({ length: testimonial.rating }).map((_, index) => (
          <Star key={index} size={18} fill="currentColor" aria-hidden="true" />
        ))}
      </div>
      <p className="mt-5 text-base leading-7 text-ink">
        &quot;{testimonial.feedback}&quot;
      </p>
      <div className="mt-6 border-t border-line pt-5">
        <p className="font-semibold text-ink">{testimonial.clientName}</p>
        <p className="mt-1 text-sm text-muted">
          {testimonial.location} / {testimonial.propertyType}
        </p>
      </div>
    </article>
  );
}

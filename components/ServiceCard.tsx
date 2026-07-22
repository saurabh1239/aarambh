import { CheckCircle2 } from "lucide-react";

import type { Service } from "@/types";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 shadow-card ring-1 ring-line/70">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800">
        <CheckCircle2 size={21} aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-ink">{service.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
      <div className="mt-5 grid gap-3">
        {service.points.map((point) => (
          <p key={point} className="flex items-start gap-3 text-sm font-medium text-ink">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />
            {point}
          </p>
        ))}
      </div>
    </article>
  );
}

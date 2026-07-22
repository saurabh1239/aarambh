import { BriefcaseBusiness } from "lucide-react";

import type { WorkItem } from "@/types";

type WorkCardProps = {
  item: WorkItem;
};

export function WorkCard({ item }: WorkCardProps) {
  return (
    <article className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 shadow-card ring-1 ring-line/70">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-800">{item.category}</p>
          <h3 className="mt-2 text-xl font-semibold text-ink">{item.title}</h3>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-clay-50 text-clay-700">
          <BriefcaseBusiness size={21} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 text-sm font-medium text-muted">{item.location}</p>
      <p className="mt-4 text-sm leading-6 text-muted">{item.description}</p>
      <p className="mt-5 rounded-lg bg-sage-50 px-4 py-3 text-sm font-semibold text-ink">
        {item.outcome}
      </p>
    </article>
  );
}

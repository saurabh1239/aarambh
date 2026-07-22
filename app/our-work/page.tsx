import type { Metadata } from "next";

import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WorkCard } from "@/components/WorkCard";
import { workItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Recent closed deals, site visit assistance, commercial leasing work, requirement matching, and investment deal support by Aarambh Realty."
};

export default function OurWorkPage() {
  return (
    <>
      <section className="premium-band py-16 sm:py-20">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our work"
            title="Deal support, requirement matching, and client assistance"
            description="A professional showcase for recently closed deals, commercial leasing, site visit coordination, investment guidance, and sold or rented property work."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {workItems.map((item) => (
              <WorkCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="warm-band py-16 sm:py-20">
        <div className="container-px grid gap-6 md:grid-cols-4">
          {[
            ["30+", "site visits assisted"],
            ["12+", "closed and rented showcases"],
            ["9", "Pune areas covered"],
            ["6", "service categories"]
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg border border-white bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf6_100%)] p-6 text-center shadow-card ring-1 ring-line/70">
              <p className="text-3xl font-semibold text-emerald-800">{value}</p>
              <p className="mt-2 text-sm font-medium text-muted">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#0a4438_0%,#17201c_58%,#784632_100%)] py-16 text-white sm:py-20">
        <div className="container-px flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Want your property requirement handled with similar clarity?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/78">
              Send your requirement and get relevant next steps for sale, rent,
              lease, or investment.
            </p>
          </div>
          <WhatsAppButton />
        </div>
      </section>
    </>
  );
}

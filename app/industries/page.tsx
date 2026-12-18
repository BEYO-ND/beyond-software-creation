import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { industries } from "@/lib/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "How BEYO.ND frames complex problems across hospitality, healthcare, manufacturing, logistics, retail, finance, professional services, education, agriculture, construction, industrial operations and technology-intensive sectors.",
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Understanding before experience."
        intro="We frame the problems a sector actually faces, then connect them to engineering capabilities. No industry page implies a client we cannot name."
      />

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <article key={industry.slug} className="surface-card p-6">
                <h2 className="font-display text-lg">{industry.name}</h2>
                <p className="mt-3 text-sm text-ink-muted">{industry.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">Open by design.</h2>
          <p className="measure mt-4 text-ink-muted">
            The industry model is extensible: new sectors are added as content,
            not as a redesign. The engineering behind each is organised into
            eight divisions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/engineering" className="btn-primary">
              Explore engineering
            </Link>
            <Link href="/philosophy" className="btn-secondary">
              Read the philosophy
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

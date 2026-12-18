import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { divisions } from "@/lib/site";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "BEYO.ND's engineering capability framework: eight divisions spanning enterprise platforms, digital products, intelligence and automation, cloud, data, integration, cybersecurity and research.",
};

export default function EngineeringPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering"
        title="Capability with a home."
        intro="Eight divisions organise every engineering capability. Each division states the problems it exists to solve, the technologies around it and the experiences that make it understandable."
      />

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <div className="grid gap-4 md:grid-cols-2">
            {divisions.map((division, index) => (
              <Link
                key={division.slug}
                href={`/engineering/${division.slug}`}
                className="surface-card surface-card-hover flex flex-col p-6"
              >
                <p className="font-mono text-xs text-ink-faint">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 font-display text-xl">{division.name}</h2>
                <p className="mt-1 text-sm text-accent">{division.mandate}</p>
                <p className="mt-3 text-sm text-ink-muted">
                  {division.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-faint">
                  {division.capabilities.map((capability) => (
                    <li key={capability}>{capability}</li>
                  ))}
                </ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">What this framework is not.</h2>
          <p className="measure mt-4 text-ink-muted">
            These are documented engineering abilities, not claims of past
            client results. Portfolio items appear only with their lifecycle
            status and, where a client is named, written permission.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/industries" className="btn-secondary">
              See industry framing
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

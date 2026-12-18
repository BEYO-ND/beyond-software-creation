import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Philosophy",
  description:
    "BEYOND DIMENSIONS: the idea behind BEYO.ND – seeing beyond the obvious, connecting across disciplines and returning with something buildable.",
};

const movements = [
  {
    title: "See beyond the obvious",
    body: "Every business problem looks different from the inside. We zoom out, map the system and look for the real constraint before proposing technology.",
  },
  {
    title: "Connect across dimensions",
    body: "Engineering, research, data, automation, cloud, security and design are not separate services. They are facets of one solution.",
  },
  {
    title: "Return with something buildable",
    body: "Vision without engineering is noise. Every exploration ends in an architecture, a plan or working software.",
  },
];

const attributes = [
  ["Visionary", "Frames the future in useful terms."],
  ["Intelligent", "Reasons in depth and shows its thinking."],
  ["Confident", "States what it can do, and what it cannot."],
  ["Minimal", "Restraint in colour, motion and words."],
  ["Scientific", "Evidence, hypotheses and experiments."],
  ["Premium", "Craft in every detail."],
  ["Experimental", "New forms, prototypes and research."],
  ["Friendly", "Warm, plain language and approachable."],
];

export default function PhilosophyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Philosophy"
        title="Beyond dimensions."
        intro="BEYO.ND is built on a simple idea: a dimension is a limit of perspective. Most software companies work inside one. We work across them."
      />

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">Three movements.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {movements.map((movement, index) => (
              <div key={movement.title}>
                <p className="font-mono text-xs text-ink-faint">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-xl">{movement.title}</h3>
                <p className="mt-3 text-sm text-ink-muted">{movement.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">What the brand should feel like.</h2>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {attributes.map(([term, definition]) => (
              <div key={term} className="surface-card p-5">
                <dt className="font-display text-base">{term}</dt>
                <dd className="mt-2 text-sm text-ink-muted">{definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">Ethical commitments.</h2>
          <ul className="measure mt-8 space-y-4 text-ink-muted">
            <li>No invented credibility: no customers, awards or metrics we cannot substantiate.</li>
            <li>No dark patterns.</li>
            <li>No surveillance-driven personalisation.</li>
            <li>AI is always disclosed and bounded.</li>
            <li>Accessibility is part of the brand, not a compliance add-on.</li>
            <li>English and Sinhala are treated with equal care.</li>
          </ul>
        </div>
      </section>
    </>
  );
}

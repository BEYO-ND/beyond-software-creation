import Link from "next/link";
import { divisions, industries } from "@/lib/site";

const identities = [
  {
    title: "An established technology company",
    body: "Accountable delivery, documented governance and enterprise discipline.",
  },
  {
    title: "An engineering innovation studio",
    body: "Research, prototypes and new interfaces, explored with evidence rather than hype.",
  },
  {
    title: "A trusted enterprise partner",
    body: "We work inside real constraints, with security and privacy treated as design inputs.",
  },
];

const approach = [
  {
    verb: "Untangle",
    body: "See the real problem behind the symptoms before proposing technology.",
  },
  {
    verb: "Engineer",
    body: "Design and build a system that can be operated, secured and explained.",
  },
  {
    verb: "Evolve",
    body: "Keep it useful as the business and technology change.",
  },
];

const trust = [
  {
    title: "Bilingual by design",
    body: "English and Sinhala are designed as first-class experiences, with native review before publication.",
  },
  {
    title: "Accessible by default",
    body: "WCAG 2.2 AA is the target for every template, including non-3D alternatives.",
  },
  {
    title: "Privacy-first",
    body: "Minimal data, no personal profiling, and no training on visitor data without consent.",
  },
  {
    title: "Honest by construction",
    body: "Concepts are labelled, estimates are preliminary, and no client claim is invented.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-0"
        />
        <div className="container-page relative py-20 md:py-32">
          <p className="eyebrow">BEYOND Software Creation</p>
          <h1 className="display-xl mt-6 max-w-4xl">Beyond dimensions.</h1>
          <p className="measure mt-8 text-lg text-ink-muted md:text-xl">
            We engineer intelligent technology systems that turn complex
            business problems into software that works.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/engineering" className="btn-primary">
              Explore engineering
            </Link>
            <Link href="/philosophy" className="btn-secondary">
              Our philosophy
            </Link>
          </div>
          <p className="mt-8 font-mono text-xs text-ink-faint">
            Sri Lanka · International
          </p>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <h2 className="display-md max-w-3xl">One company, three commitments.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {identities.map((item) => (
              <article key={item.title} className="surface-card p-6">
                <h3 className="font-display text-lg">{item.title}</h3>
                <p className="mt-3 text-sm text-ink-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Engineering</p>
              <h2 className="display-md mt-3 max-w-3xl">
                Eight divisions. One connected practice.
              </h2>
              <p className="measure mt-4 text-ink-muted">
                Every capability has a home, and every division explains the
                problems it exists to solve.
              </p>
            </div>
            <Link href="/engineering" className="btn-secondary">
              View all divisions
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((division) => (
              <Link
                key={division.slug}
                href={`/engineering/${division.slug}`}
                className="surface-card surface-card-hover flex flex-col p-5"
              >
                <h3 className="font-display text-base">{division.name}</h3>
                <p className="mt-2 text-sm text-ink-muted">{division.summary}</p>
                <span className="mt-4 font-mono text-xs text-accent">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow">Industries</p>
          <h2 className="display-md mt-3 max-w-3xl">
            Industry understanding, without borrowed credibility.
          </h2>
          <p className="measure mt-4 text-ink-muted">
            We describe the problems and the engineering that addresses them.
            We do not imply clients we cannot name.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <li key={industry.slug}>
                <Link
                  href="/industries"
                  className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 text-sm text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink"
                >
                  {industry.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow">Approach</p>
          <h2 className="display-md mt-3 max-w-3xl">
            We start with the system, not the symptom.
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {approach.map((step, index) => (
              <div key={step.verb}>
                <p className="font-mono text-xs text-ink-faint">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-xl">{step.verb}</h3>
                <p className="mt-2 text-sm text-ink-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow">Trust</p>
          <h2 className="display-md mt-3 max-w-3xl">
            Built to be trusted, not just admired.
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trust.map((item) => (
              <article key={item.title} className="surface-card p-6">
                <h3 className="font-display text-base">{item.title}</h3>
                <p className="mt-3 text-sm text-ink-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container-page py-20 md:py-28">
          <h2 className="display-md max-w-3xl">
            Complex problems deserve engineering, not slogans.
          </h2>
          <p className="measure mt-4 text-ink-muted">
            Explore how BEYO.ND organises its engineering, or read the thinking
            behind the name.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/engineering" className="btn-primary">
              Explore the engineering framework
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

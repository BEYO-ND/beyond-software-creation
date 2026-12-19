import Link from "next/link";
import { HeroVisual } from "@/components/hero-visual";
import { UniverseSection } from "@/components/universe/universe-section";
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
      <section className="grain relative overflow-hidden border-b border-hairline">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="dimension-grid pointer-events-none absolute inset-0"
        />
        <div className="container-page relative grid items-center gap-16 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:py-36">
          <div>
            <p className="eyebrow reveal">BEYOND Software Creation</p>
            <h1 className="display-xl reveal reveal-1 mt-8">
              Beyond
              <br />
              <span className="text-ink-muted">dimensions.</span>
            </h1>
            <p className="measure reveal reveal-2 mt-8 text-lg text-ink-muted md:text-xl">
              We engineer intelligent technology systems that turn complex
              business problems into software that works.
            </p>
            <div className="reveal reveal-3 mt-10 flex flex-wrap gap-3">
              <Link href="/engineering" className="btn-primary">
                Explore engineering
              </Link>
              <Link href="/philosophy" className="btn-secondary">
                Our philosophy
              </Link>
            </div>
            <dl className="mt-14 flex flex-wrap gap-x-12 gap-y-5 border-t border-hairline pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  Markets
                </dt>
                <dd className="mt-1 text-sm text-ink-muted">
                  Sri Lanka · International
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  Disciplines
                </dt>
                <dd className="mt-1 text-sm text-ink-muted">
                  8 Engineering Divisions
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                  Identity
                </dt>
                <dd className="mt-1 text-sm text-ink-muted">
                  BEYO.ND – N-DIMENSIONAL
                </dd>
              </div>
            </dl>
          </div>
          <div className="reveal reveal-2">
            <HeroVisual />
          </div>
        </div>
      </section>

      <UniverseSection />

      <section className="border-b border-hairline">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow">01 / What we are</p>
          <h2 className="display-md mt-5 max-w-3xl">
            One company, three commitments.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {identities.map((item, index) => (
              <article key={item.title} className="surface-card p-7">
                <p className="font-mono text-xs text-ink-faint">
                  0{index + 1}
                </p>
                <h3 className="mt-8 font-display text-xl">{item.title}</h3>
                <p className="mt-3 text-sm text-ink-muted">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">02 / Engineering</p>
              <h2 className="display-md mt-5 max-w-3xl">
                Eight divisions. One connected practice.
              </h2>
            </div>
            <Link href="/engineering" className="link-arrow">
              All divisions <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {divisions.map((division, index) => (
              <Link
                key={division.slug}
                href={`/engineering/${division.slug}`}
                className="surface-card surface-card-hover group flex flex-col p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-accent opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    →
                  </span>
                </div>
                <h3 className="mt-10 font-display text-lg leading-snug">
                  {division.name}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">
                  {division.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">03 / Industries</p>
              <h2 className="display-md mt-5 max-w-3xl">
                Industry understanding, without borrowed credibility.
              </h2>
              <p className="measure mt-4 text-ink-muted">
                We describe the problems and the engineering that addresses
                them. We do not imply clients we cannot name.
              </p>
            </div>
            <Link href="/industries" className="link-arrow">
              All industries <span aria-hidden="true">→</span>
            </Link>
          </div>

          <ul className="mt-12 grid border-t border-hairline sm:grid-cols-2 sm:gap-x-12">
            {industries.map((industry, index) => (
              <li
                key={industry.slug}
                className="flex items-baseline gap-4 border-b border-hairline py-4"
              >
                <span className="font-mono text-xs text-ink-faint">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-ink-muted">{industry.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow">04 / Approach</p>
          <h2 className="display-md mt-5 max-w-3xl">
            We start with the system, not the symptom.
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {approach.map((step, index) => (
              <div key={step.verb} className="border-t border-hairline pt-6">
                <p className="font-mono text-xs text-ink-faint">
                  0{index + 1}
                </p>
                <h3 className="mt-3 font-display text-2xl">{step.verb}</h3>
                <p className="mt-3 text-sm text-ink-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow">05 / Trust</p>
          <h2 className="display-md mt-5 max-w-3xl">
            Built to be trusted, not just admired.
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {trust.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 border-t border-hairline pt-6"
              >
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg">{item.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-ink-muted">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grain relative overflow-hidden rounded-2xl border border-hairline px-6 py-16 md:px-14 md:py-20">
          <div
            aria-hidden="true"
            className="hero-glow pointer-events-none absolute inset-0"
          />
          <div className="relative">
            <p className="eyebrow">Next</p>
            <h2 className="display-md mt-5 max-w-2xl">
              Complex problems deserve engineering, not slogans.
            </h2>
            <p className="measure mt-4 text-ink-muted">
              Explore how BEYO.ND organises its engineering, or read the
              thinking behind the name.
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
        </div>
      </section>
    </>
  );
}

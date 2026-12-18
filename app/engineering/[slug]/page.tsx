import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { divisions } from "@/lib/site";

type DivisionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return divisions.map((division) => ({ slug: division.slug }));
}

export async function generateMetadata({
  params,
}: DivisionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) return {};
  return { title: division.name, description: division.summary };
}

export default async function DivisionPage({ params }: DivisionPageProps) {
  const { slug } = await params;
  const division = divisions.find((item) => item.slug === slug);
  if (!division) notFound();

  const sections: Array<[string, string[]]> = [
    ["Business problems addressed", division.problems],
    ["Technical capabilities", division.capabilities],
    ["Potential solution patterns", division.solutions],
    ["Relevant technology landscape", division.technologies],
    ["Integration opportunities", division.integrations],
    ["Example workflows", division.workflows],
    ["Interactive demonstration opportunities", division.demonstrations],
    ["Future research opportunities", division.research],
  ];

  return (
    <>
      <PageHeader
        eyebrow="Engineering division"
        title={division.name}
        intro={division.summary}
      />

      <section className="border-b border-hairline">
        <div className="container-page py-16 md:py-24">
          <p className="eyebrow">Mandate</p>
          <p className="measure mt-3 text-lg text-ink">{division.mandate}</p>

          <dl className="mt-12 grid gap-10 md:grid-cols-2">
            {sections.map(([label, items]) => (
              <div key={label}>
                <dt className="font-display text-lg">{label}</dt>
                <dd className="mt-3">
                  <ul className="space-y-2 text-sm text-ink-muted">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">
                          ·
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section>
        <div className="container-page py-12 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/engineering" className="btn-secondary">
              ← All engineering divisions
            </Link>
            <Link href="/industries" className="text-sm text-ink-muted hover:text-ink">
              Industry framing →
            </Link>
          </div>
          <p className="measure mt-8 text-xs text-ink-faint">
            These are documented engineering abilities, not claims of delivered
            client work. Project details are published only with permission and
            a lifecycle status.
          </p>
        </div>
      </section>
    </>
  );
}

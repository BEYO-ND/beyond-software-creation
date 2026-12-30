import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CalloutBand, SectionIndex } from "@/components/page-primitives";
import { RichText } from "@/components/rich-text";
import { ArrowRightIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { buildPageMetadata } from "@/lib/seo";
import { assertLocale } from "@/lib/i18n/config";
import { clampMetaDescription } from "@/lib/page-meta";
import {
  capabilityDivisionMap,
  capabilitySlugs,
  divisionSlugs,
  type DivisionSlug,
} from "@/lib/data/structure";

export const dynamicParams = false;

const FIELD_KEYS = [
  "problems",
  "capabilities",
  "solutions",
  "technologies",
  "integrations",
  "workflows",
  "demonstrations",
  "research",
] as const;

export function generateStaticParams() {
  return divisionSlugs.map((slug) => ({ slug }));
}

function isDivisionSlug(value: string): value is DivisionSlug {
  return (divisionSlugs as readonly string[]).includes(value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isDivisionSlug(slug)) return {};
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const d = dict.divisions.items[slug];
  return buildPageMetadata({
    locale,
    path: `/engineering/${slug}`,
    title: plainText(d.name),
    description: clampMetaDescription(
      `${plainText(dict.meta.divisionDescriptionPrefix)} ${plainText(d.summary)}`
    ),
  });
}

export default async function DivisionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isDivisionSlug(slug)) notFound();
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const d = dict.divisions.items[slug];
  const dp = dict.divisionsPage;
  const href = (path: string) => localizeHref(path, locale);

  const idx = divisionSlugs.indexOf(slug);
  const prevSlug = divisionSlugs[(idx - 1 + divisionSlugs.length) % divisionSlugs.length];
  const nextSlug = divisionSlugs[(idx + 1) % divisionSlugs.length];

  const relatedCapabilities = capabilitySlugs.filter((c) =>
    capabilityDivisionMap[c].includes(slug)
  );

  const renderList = (key: (typeof FIELD_KEYS)[number]) => {
    const items = d[key];
    if (key === "technologies") {
      return (
        <ul className="mt-4 flex flex-wrap gap-2" lang="en" dir="ltr">
          {items.map((t, i) => (
            <li
              key={i}
              className="border border-hairline bg-raised px-2.5 py-1 font-mono text-xs text-accent"
            >
              {plainText(t)}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <ul className="mt-4 space-y-3 text-sm leading-7 text-ink-muted">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="font-mono text-xs text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <>
      {/* Division hero */}
      <section data-surface="void" className="bg-blueprint border-b border-hairline bg-canvas py-12 text-ink lg:py-20">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.engineering, href: href("/engineering") },
              { label: plainText(d.name) },
            ]}
          />

          <p className="eyebrow mt-8">
            {dp.eyebrow} · {dp.label} {String(idx + 1).padStart(2, "0")} / 08
          </p>
          <h1 className="display-page mt-4 max-w-5xl">{d.name}</h1>
          <p className="mt-6 max-w-3xl text-xl font-medium leading-9 text-accent">
            <RichText text={d.mandate} />
          </p>
          <p className="body-lead mt-5 max-w-3xl">
            <RichText text={d.summary} />
          </p>
        </div>
      </section>

      {/* Overview + Problems & Capabilities */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex label="01" />
          <div className="border-l-2 border-accent pl-6" data-reveal>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">
              {dp.overviewTitle}
            </h2>
            <p className="mt-3 max-w-4xl text-lg leading-9 text-ink">
              <RichText text={d.mandate} />
            </p>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            {(["problems", "capabilities"] as const).map((key) => (
              <div key={key} data-reveal className="border-t border-hairline pt-6">
                <p className="font-mono text-xs text-accent">
                  {key === "problems" ? "01" : "02"}
                </p>
                <h2 className="display-md mt-2">{dp.fieldLabels[key].title}</h2>
                <p className="mt-2 text-xs text-ink-faint">
                  <RichText text={dp.fieldLabels[key].subtitle} />
                </p>
                {renderList(key)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions, Technologies, Integrations, Workflows — hairline ledger */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page grid gap-x-12 gap-y-14 lg:grid-cols-2">
          {(["solutions", "technologies", "integrations", "workflows"] as const).map((key, i) => (
            <div key={key} data-reveal className="border-t border-hairline pt-6">
              <p className="font-mono text-xs text-accent">
                {String(i + 3).padStart(2, "0")}
              </p>
              <h2 className="display-md mt-2">{dp.fieldLabels[key].title}</h2>
              <p className="mt-2 text-xs text-ink-faint">
                <RichText text={dp.fieldLabels[key].subtitle} />
              </p>
              {renderList(key)}
            </div>
          ))}
        </div>
      </section>

      {/* Demonstrations & Research — paired with explicit honesty framing */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex label="03" />
          <div className="mb-10 border border-hairline-strong bg-raised p-6" data-reveal>
            <h2 className="text-base font-semibold text-ink">{dp.disclaimerTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-ink-muted">
              <RichText text={dp.disclaimerBody} />
            </p>
            <p className="mt-2 text-xs text-ink-faint">{dict.common.abilityDisclaimer}</p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {(["demonstrations", "research"] as const).map((key, i) => (
              <div key={key} data-reveal className="border-t-2 border-orbit pt-6">
                <p className="font-mono text-xs text-orbit">{String(i + 7).padStart(2, "0")}</p>
                <h2 className="display-md mt-2">{dp.fieldLabels[key].title}</h2>
                <p className="mt-2 text-xs text-ink-faint">
                  <RichText text={dp.fieldLabels[key].subtitle} />
                </p>
                {renderList(key)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related capability domains + other divisions */}
      <section data-surface="void" className="border-t border-hairline bg-raised py-16 text-ink lg:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display-sub">{dp.relatedTitle}</h2>
            <ul className="mt-4 space-y-2">
              {relatedCapabilities.map((c) => (
                <li key={c}>
                  <Link
                    href={href("/solutions")}
                    className="link-inline inline-flex min-h-10 items-center text-sm"
                  >
                    {dict.capabilitiesCopy.items[c].shortLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h2 className="display-sub">{dp.otherDivisionsTitle}</h2>
            <div className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {divisionSlugs
                .filter((s) => s !== slug)
                .map((s) => (
                  <Link
                    key={s}
                    href={href(`/engineering/${s}`)}
                    className="flex min-h-11 items-center justify-between border-b border-hairline py-2 text-sm text-ink-muted hover:text-accent"
                  >
                    <span>{dict.divisions.items[s].name}</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                ))}
            </div>
          </div>
        </div>

        {/* Prev / next division */}
        <div className="container-page mt-14 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
          <Link
            href={href(`/engineering/${prevSlug}`)}
            className="flex min-h-14 items-center gap-3 text-sm text-ink-muted hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>{dict.divisions.items[prevSlug].name}</span>
          </Link>
          <Link
            href={href(`/engineering/${nextSlug}`)}
            className="flex min-h-14 items-center justify-end gap-3 text-right text-sm font-semibold text-ink hover:text-accent"
          >
            <span>{dict.divisions.items[nextSlug].name}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <CalloutBand
        title={dp.ctaTitle}
        body={dp.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.common.backToEngineering}
        secondaryHref={href("/engineering")}
      />
    </>
  );
}

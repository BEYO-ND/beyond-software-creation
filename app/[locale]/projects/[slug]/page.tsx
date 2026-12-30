import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CalloutBand, SectionHeader } from "@/components/page-primitives";
import { ProjectDiagram } from "@/components/project-diagram";
import { RichText } from "@/components/rich-text";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { assertLocale } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { buildPageMetadata } from "@/lib/seo";
import {
  projectSlugs,
  projectsMeta,
  type ProjectSlug,
} from "@/lib/data/structure";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

function isProjectSlug(s: string): s is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(s);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  if (!isProjectSlug(slug)) return {};
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const p = dict.projects.items[slug];
  const meta = projectsMeta.find((m) => m.slug === slug)!;
  return buildPageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: meta.name,
    description: `${plainText(p.tagline)} ${plainText(p.summary)}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!isProjectSlug(slug)) notFound();
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const pj = dict.projects;
  const cs = pj.caseStudy;
  const L = pj.labels;
  const p = pj.items[slug];
  const meta = projectsMeta.find((m) => m.slug === slug)!;
  const href = (path: string) => localizeHref(path, locale);

  const nextSlug = projectSlugs[(projectSlugs.indexOf(slug) + 1) % projectSlugs.length];
  const nextMeta = projectsMeta.find((m) => m.slug === nextSlug)!;

  return (
    <>
      <section data-surface="void" className="bg-blueprint border-b border-hairline bg-canvas py-12 text-ink lg:py-20">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.projects, href: href("/projects") },
              { label: meta.name },
            ]}
          />

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="border border-accent bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              {pj.statusLabels[meta.statusKey]}
            </span>
            <span className="text-xs text-ink-muted">{plainText(p.categoryLabel)}</span>
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-ink-faint">
              {pj.evidenceBadge}
            </span>
          </div>

          <h1 lang="en" className="display-xl mt-5">
            {meta.name}
          </h1>
          <p className="mt-5 max-w-3xl text-xl font-medium leading-9 text-accent">
            <RichText text={p.tagline} />
          </p>
          <p className="body-lead mt-4 max-w-3xl">
            <RichText text={p.summary} />
          </p>
        </div>
      </section>

      {/* Status & caveat */}
      <section data-surface="lumen" className="bg-canvas py-12 text-ink lg:py-16">
        <div className="container-page space-y-6">
          <div className="border border-hairline bg-raised p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {dict.common.statusLabel}: {pj.statusLabels[meta.statusKey]}
            </p>
            <p className="mt-2 text-sm leading-7 text-ink-muted">
              {pj.statusExplanations[meta.statusKey]}
            </p>
          </div>

          {p.caveat ? (
            <div className="border-l-4 border-warning bg-warning/10 p-6">
              <h2 className="text-base font-semibold text-warning">{L.caveatTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-ink">
                <RichText text={p.caveat} />
              </p>
            </div>
          ) : null}
        </div>
      </section>

      {/* Case study dossier */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={cs.overviewTitle} />

          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="grid gap-8 sm:grid-cols-2" data-reveal>
                <div className="border-t-2 border-accent pt-5">
                  <h3 className="text-base font-semibold text-ink">{L.problem}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-muted">
                    <RichText text={p.problem} />
                  </p>
                </div>
                <div className="border-t-2 border-accent pt-5">
                  <h3 className="text-base font-semibold text-ink">{L.solution}</h3>
                  <p className="mt-3 text-sm leading-7 text-ink-muted">
                    <RichText text={p.solutionOverview} />
                  </p>
                </div>
              </div>

              {/* Architecture preview */}
              <div className="mt-12" data-reveal>
                <h3 className="display-md">{L.architecture}</h3>
                <div className="mt-5 border border-hairline bg-raised p-3 sm:p-5">
                  <ProjectDiagram
                    slug={slug}
                    label={`${meta.name} — ${L.architecture}`}
                  />
                </div>
                <ul className="mt-6 space-y-3">
                  {p.architectureHighlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex gap-4 border-b border-hairline pb-3 text-sm leading-7 text-ink"
                    >
                      <span className="font-mono text-xs text-accent">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <RichText text={h} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Capabilities & impact */}
              <div className="mt-12 grid gap-8 sm:grid-cols-2" data-reveal>
                <div className="border border-hairline bg-raised p-6">
                  <h3 className="text-base font-semibold text-ink">{L.capabilities}</h3>
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-7 text-ink-muted">
                    {p.keyCapabilities.map((c, i) => (
                      <li key={i}>
                        <RichText text={c} />
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border border-hairline bg-raised p-6">
                  <h3 className="text-base font-semibold text-ink">{L.impact}</h3>
                  <p className="mt-4 text-sm leading-7 text-ink-muted">
                    <RichText text={p.impact} />
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 border border-hairline bg-raised p-6 lg:sticky lg:top-[136px]">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {L.technologies}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2" lang="en" dir="ltr">
                    {meta.technologies.map((t) => (
                      <li
                        key={t}
                        className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-accent"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-hairline pt-5">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {L.divisions}
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {meta.divisionSlugs.map((ds) => (
                      <li key={ds}>
                        <Link
                          href={href(`/engineering/${ds}`)}
                          className="link-inline inline-flex min-h-10 items-center text-sm"
                        >
                          {dict.divisions.items[ds].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-hairline pt-5">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {L.industries}
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {meta.industrySlugs.map((is) => (
                      <li key={is}>
                        <Link
                          href={href(`/industries#industry-${is}`)}
                          className="link-inline inline-flex min-h-10 items-center text-sm"
                        >
                          {dict.industriesPage.items[is].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs leading-5 text-ink-faint">
                    {dict.common.industriesDisclaimer}
                  </p>
                </div>

                <div className="border-t border-hairline pt-5">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {L.evidenceTitle}
                  </h2>
                  <p className="mt-2 text-xs leading-6 text-ink-muted">
                    <RichText text={p.evidenceNote} />
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* Next project */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-10">
            <Link
              href={href("/projects")}
              className="inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted hover:text-accent"
            >
              <ArrowLeftIcon size={16} />
              {cs.backLabel}
            </Link>
            <Link
              href={href(`/projects/${nextSlug}`)}
              className="group inline-flex min-h-14 items-center gap-4 border border-hairline bg-raised px-5 py-3 hover:border-accent"
            >
              <span>
                <span className="block text-xs text-ink-faint">{cs.nextProjectLabel}</span>
                <span lang="en" className="block text-base font-semibold text-ink group-hover:text-accent">
                  {nextMeta.name}
                </span>
              </span>
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CalloutBand
        title={cs.discussCta}
        body={cs.discussBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.common.backToProjects}
        secondaryHref={href("/projects")}
      />
    </>
  );
}

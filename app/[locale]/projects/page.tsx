import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { ProjectDiagram } from "@/components/project-diagram";
import { RichText } from "@/components/rich-text";
import { ArrowRightIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import {
  industrySlugs,
  projectSlugs,
  projectsMeta,
  type ProjectSlug,
} from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "projects", "/projects");
}

const badgeByColor: Record<string, string> = {
  teal: "border-accent text-accent bg-accent/10",
  violet: "border-orbit text-orbit bg-orbit/10",
  amber: "border-warning text-warning bg-warning/10",
  blue: "border-blue text-blue bg-blue/10",
};

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const pj = dict.projects;
  const L = pj.labels;
  const href = (p: string) => localizeHref(p, locale);

  const metas = projectSlugs.map((slug) => projectsMeta.find((m) => m.slug === slug)!);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.projects },
            ]}
          />
        </div>
      </div>
      <PageHero
        eyebrow={pj.eyebrow}
        title={pj.title}
        intro={pj.intro}
        facts={[
          { label: dict.common.divisionsLabel, value: dict.common.divisionsValue },
          { label: dict.common.marketsLabel, value: dict.common.marketsValue },
        ]}
      />

      {/* Status legend — honest definitions upfront */}
      <section data-surface="void" className="border-b border-hairline bg-canvas py-14 text-ink">
        <div className="container-page">
          <p className="eyebrow mb-6">{dict.common.statusLabel}</p>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(pj.statusLabels).map(([key, label]) => (
              <div key={key} className="border-t border-hairline pt-4">
                <dt className="text-sm font-semibold text-accent">{label}</dt>
                <dd className="mt-2 text-xs leading-6 text-ink-muted">
                  {pj.statusExplanations[key as keyof typeof pj.statusExplanations]}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-xs text-ink-faint">
            {dict.common.abilityDisclaimer}
          </p>
        </div>
      </section>

      {/* Project dossiers — alternating full-width editorial plates */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={pj.title} />
          <div className="mt-4 space-y-24">
          {metas.map((meta, index) => {
            const slug = meta.slug as ProjectSlug;
            const p = pj.items[slug];
            return (
              <article
                key={slug}
                id={slug}
                data-reveal
                className="border-t border-hairline pt-12"
              >
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                  {/* Visual + meta */}
                  <div className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="border border-hairline-strong bg-raised p-3 sm:p-4">
                      <ProjectDiagram
                        slug={slug}
                        label={`${meta.name} — ${plainText(p.categoryLabel)}`}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center border px-2.5 py-1 text-xs font-semibold ${badgeByColor[meta.categoryColor]}`}
                      >
                        {pj.statusLabels[meta.statusKey]}
                      </span>
                      <span className="border border-hairline px-2.5 py-1 text-xs text-ink-muted">
                        {plainText(p.categoryLabel)}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-ink-muted">
                      {pj.statusExplanations[meta.statusKey]}
                    </p>

                    <div className="mt-6 border border-hairline bg-raised p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                        {L.evidenceTitle} · {pj.evidenceBadge}
                      </p>
                      <p className="mt-2 text-xs leading-6 text-ink-muted">
                        <RichText text={p.evidenceNote} />
                      </p>
                    </div>

                    <dl className="mt-6 space-y-4 border-t border-hairline pt-5 text-xs">
                      <div>
                        <dt className="font-semibold text-ink-faint">{L.technologies}</dt>
                        <dd className="mt-2 flex flex-wrap gap-1.5" lang="en" dir="ltr">
                          {meta.technologies.map((t) => (
                            <span
                              key={t}
                              className="bg-elevated px-2 py-1 font-mono text-[0.7rem] text-ink"
                            >
                              {t}
                            </span>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink-faint">{L.divisions}</dt>
                        <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                          {meta.divisionSlugs.map((ds) => (
                            <Link
                              key={ds}
                              href={href(`/engineering/${ds}`)}
                              className="link-inline inline-flex min-h-8 items-center"
                            >
                              {dict.divisions.items[ds].name}
                            </Link>
                          ))}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink-faint">{L.industries}</dt>
                        <dd className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                          {meta.industrySlugs
                            .filter((is) => industrySlugs.includes(is))
                            .map((is) => (
                              <Link
                                key={is}
                                href={href(`/industries#industry-${is}`)}
                                className="link-inline inline-flex min-h-8 items-center"
                              >
                                {dict.industriesPage.items[is].name}
                              </Link>
                            ))}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Narrative */}
                  <div className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <p className="font-mono text-xs text-accent">
                      {pj.evidenceBadge} · 0{index + 1} / 04
                    </p>
                    <h2 className="display-lg mt-3">{meta.name}</h2>
                    <p className="mt-3 text-lg font-medium leading-8 text-accent">
                      <RichText text={p.tagline} />
                    </p>
                    <p className="mt-4 text-base leading-8 text-ink-muted">
                      <RichText text={p.summary} />
                    </p>

                    <div className="mt-8 grid gap-6 sm:grid-cols-2">
                      <div className="border-t border-hairline pt-4">
                        <h3 className="text-sm font-semibold text-ink">{L.problem}</h3>
                        <p className="mt-2 text-sm leading-7 text-ink-muted">
                          <RichText text={p.problem} />
                        </p>
                      </div>
                      <div className="border-t border-hairline pt-4">
                        <h3 className="text-sm font-semibold text-ink">{L.solution}</h3>
                        <p className="mt-2 text-sm leading-7 text-ink-muted">
                          <RichText text={p.solutionOverview} />
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 border-t border-hairline pt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                        {L.capabilities}
                      </h3>
                      <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                        {p.keyCapabilities.map((c, ci) => (
                          <li key={ci} className="flex gap-2 text-xs leading-6 text-ink">
                            <span aria-hidden="true" className="text-accent">+</span>
                            <span>
                              <RichText text={c} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-6 text-sm leading-7 text-ink-muted">
                      <strong className="font-semibold text-ink">{L.impact}: </strong>
                      <RichText text={p.impact} />
                    </p>

                    {p.caveat ? (
                      <div className="mt-6 border-l-4 border-warning bg-warning/10 p-5">
                        <h3 className="text-sm font-semibold text-warning">
                          {L.caveatTitle}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-ink">
                          <RichText text={p.caveat} />
                        </p>
                      </div>
                    ) : null}

                    <Link
                      href={href(`/projects/${slug}`)}
                      className="btn-primary mt-8 w-full sm:w-auto"
                    >
                      {dict.common.viewCaseStudy}
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="05 / VISUALS" title={locale === "si" ? "ව්‍යාපෘති පරිසරය" : "Project Environment"} lead={locale === "si" ? "නිර්මාණ හා ඉංජිනේරු වැඩ නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing design and engineering work."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(28, 32)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={dict.contactPage.title}
        body={dict.contactPage.intro}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.engineering}
        secondaryHref={href("/engineering")}
      />
    </>
  );
}

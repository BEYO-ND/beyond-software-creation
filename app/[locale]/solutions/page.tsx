import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { RichText } from "@/components/rich-text";
import { ArrowRightIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import {
  capabilityDivisionMap,
  capabilitySlugs,
  divisionSlugs,
  solutionCapabilityMap,
  solutionSlugs,
} from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "solutions", "/solutions");
}

export default async function SolutionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const sp = dict.solutionsPage;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.solutions },
            ]}
          />
        </div>
      </div>
      <PageHero
        eyebrow={sp.eyebrow}
        title={sp.title}
        intro={sp.intro}
        compact
      />

      {/* 5 solution blueprints — full architectural specifications */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page space-y-14 sm:space-y-16">
          {solutionSlugs.map((slug, i) => {
            const s = sp.items[slug];
            const caps = solutionCapabilityMap[slug];
            const relatedDivisions = divisionSlugs.filter((ds) =>
              caps.some((c) => capabilityDivisionMap[c].includes(ds))
            );

            return (
              <article
                key={slug}
                id={slug}
                data-reveal
                className="grid gap-8 border-t border-hairline pt-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-accent">
                    BLUEPRINT {String(i + 1).padStart(2, "0")} / 05
                  </p>
                  <h2 className="display-md mt-3 text-ink">{s.title}</h2>
                  <p className="mt-3 text-base font-medium text-accent">
                    <RichText text={s.tagline} />
                  </p>

                  <p className="eyebrow mt-8 mb-2">{sp.capabilitiesLabel}</p>
                  <ul className="flex flex-wrap gap-2">
                    {caps.map((c) => (
                      <li
                        key={c}
                        className="border border-hairline bg-raised px-2.5 py-1 text-xs text-ink"
                      >
                        {plainText(dict.capabilitiesCopy.items[c].shortLabel)}
                      </li>
                    ))}
                  </ul>

                  <p className="eyebrow mt-6 mb-2">{sp.divisionsLabel}</p>
                  <ul className="space-y-1">
                    {relatedDivisions.map((ds) => (
                      <li key={ds}>
                        <Link
                          href={href(`/engineering/${ds}`)}
                          className="link-inline inline-flex min-h-9 items-center text-xs"
                        >
                          {dict.divisions.items[ds].name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-8">
                  <dl className="grid gap-8 sm:grid-cols-2">
                    <div className="border-l-2 border-accent pl-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {sp.outcomeLabel}
                      </dt>
                      <dd className="mt-2 text-sm leading-7 text-ink">
                        <RichText text={s.outcome} />
                      </dd>
                    </div>
                    <div className="border-l-2 border-orbit pl-5">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-orbit">
                        {sp.scenarioLabel}
                      </dt>
                      <dd className="mt-2 text-sm leading-7 text-ink-muted">
                        <RichText text={s.scenario} />
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-8">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                      {sp.blocksLabel}
                    </h3>
                    <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                      {s.blocks.map((b, bi) => (
                        <li
                          key={bi}
                          className="flex items-start gap-3 border border-hairline bg-raised p-4 text-sm text-ink"
                        >
                          <span className="font-mono text-xs text-accent">
                            {String(bi + 1).padStart(2, "0")}
                          </span>
                          <span>
                            <RichText text={b} />
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <Link
                    href={href("/contact")}
                    className="link-inline mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
                  >
                    {dict.common.primaryCta}
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 9 x 5 Capability x Solution matrix */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page" data-reveal>
          <SectionHeader index="02" title={sp.mapTitle} lead={sp.mapIntro} />

          <div className="mt-10 overflow-x-auto border border-hairline bg-canvas p-4 sm:p-6">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <caption className="mb-4 text-left text-xs text-ink-faint">
                {sp.matrixCaption}
              </caption>
              <thead>
                <tr className="border-b border-hairline">
                  <th scope="col" className="py-4 pr-4 font-semibold text-ink">
                    {sp.matrixCapabilityHeader}
                  </th>
                  {solutionSlugs.map((ss) => (
                    <th key={ss} scope="col" className="px-3 py-3 font-semibold text-accent">
                      {sp.items[ss].title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {capabilitySlugs.map((cs) => (
                  <tr key={cs} className="border-b border-hairline">
                    <th scope="row" className="py-3.5 pr-4 font-medium text-ink">
                      {dict.capabilitiesCopy.items[cs].name}
                    </th>
                    {solutionSlugs.map((ss) => {
                      const included = solutionCapabilityMap[ss].includes(cs);
                      return (
                        <td
                          key={ss}
                          className={`px-3 py-3.5 font-mono ${included ? "text-accent" : "text-ink-faint"}`}
                        >
                          {included ? "✓" : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 border-l-4 border-accent bg-raised p-5 text-sm text-ink-muted">
            <p className="font-semibold text-ink">{sp.disclaimerTitle}</p>
            <p className="mt-1 leading-relaxed">
              <RichText text={sp.disclaimerBody} />
            </p>
            <p className="mt-2 text-xs text-ink-faint">{dict.common.abilityDisclaimer}</p>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="section-pad border-y border-hairline bg-stone text-ink">
        <div className="container-page">
          <SectionHeader index="05 / VISUALS" title={locale === "si" ? "විසඳුම් සන්දර්භ" : "Solution Context"} lead={locale === "si" ? "ව්‍යාපාරික සහ තාක්ෂණික සන්දර්භ නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing business and technology contexts."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(18, 24)} columns={3} /></div>
        </div>
      </section>

      <CalloutBand
        title={sp.ctaTitle}
        body={sp.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.projects}
        secondaryHref={href("/projects")}
      />
    </>
  );
}

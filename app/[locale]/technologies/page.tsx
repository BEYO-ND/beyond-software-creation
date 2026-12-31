import type { Metadata } from "next";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { TechStackExplorer } from "@/components/home/tech-stack-explorer";
import { TechnologyMatrix } from "@/components/technology-matrix";
import { RichText } from "@/components/rich-text";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import { technologyLayerSlugs } from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "technologies", "/technologies");
}

export default async function TechnologiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const tp = dict.technologiesPage;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.technologies },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={tp.eyebrow} title={tp.title} intro={tp.intro} compact />

      {/* Non-partnership honesty notice */}
      <section data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <div className="border-l-4 border-accent bg-raised p-6">
            <h2 className="text-base font-semibold text-ink">{tp.disclaimerTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-ink-muted">
              <RichText text={tp.disclaimerBody} />
            </p>
            <p className="mt-2 text-xs text-ink-faint">{dict.common.nonPartnershipDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* Layer explorer */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={tp.explorerTitle} />
          <div data-reveal>
            <TechStackExplorer
              layersCopy={tp.layers}
              layerLabel={dict.home.tech.layerLabel}
              technologiesLabel={dict.home.tech.technologiesLabel}
              selectLayerAria={dict.home.tech.selectLayerAria}
            />
          </div>

          {/* 6-layer narrative ledger */}
          <dl className="mt-16 border-t border-hairline" data-reveal>
            {technologyLayerSlugs.map((slug, i) => {
              const l = tp.layers[slug];
              return (
                <div
                  key={slug}
                  className="grid gap-4 border-b border-hairline py-7 md:grid-cols-12 md:items-baseline"
                >
                  <dt className="md:col-span-4">
                    <span className="mr-3 font-mono text-xs text-accent">L{i + 1}</span>
                    <span className="text-lg font-semibold text-ink">{l.name}</span>
                    <p className="mt-1 text-xs text-accent">
                      <RichText text={l.role} />
                    </p>
                  </dt>
                  <dd className="text-sm leading-7 text-ink-muted md:col-span-8">
                    <RichText text={l.description} />
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Full matrix */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page" data-reveal>
          <SectionHeader index="02" title={tp.matrixTitle} className="[&_.section-index]:mb-8" />
          <div className="overflow-x-auto border border-hairline bg-canvas p-4 sm:p-6">
            <TechnologyMatrix
              layersCopy={tp.layers}
              caption={tp.matrixCaption}
              layerHeader={tp.layerHeader}
              technologiesHeader={tp.technologiesHeader}
              roleHeader={tp.roleHeader}
              showRole
            />
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="04 / VISUALS" title={locale === "si" ? "තාක්ෂණ පරිසරය" : "Technology Landscape"} lead={locale === "si" ? "තාක්ෂණ පද්ධති සහ යටිතල නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing systems and infrastructure."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(24, 28)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={tp.ctaTitle}
        body={tp.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.engineering}
        secondaryHref={href("/engineering")}
      />
    </>
  );
}

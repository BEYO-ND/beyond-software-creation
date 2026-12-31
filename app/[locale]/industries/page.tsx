import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader, SectionIndex } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { RichText } from "@/components/rich-text";
import { ArrowRightIcon } from "@/components/icons";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import {
  industryDivisionMap,
  industrySlugs,
} from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "industries", "/industries");
}

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const ip = dict.industriesPage;
  const href = (p: string) => localizeHref(p, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.industries },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={ip.eyebrow} title={ip.title} intro={ip.intro} compact />

      {/* Disclaimers upfront */}
      <section data-surface="void" className="bg-canvas pb-12 text-ink">
        <div className="container-page grid gap-6 border-l-4 border-accent bg-raised p-6 lg:grid-cols-12 lg:p-8">
          <div className="lg:col-span-4">
            <h2 className="text-lg font-semibold text-ink">{ip.disclaimerTitle}</h2>
            <p className="mt-2 text-xs font-medium text-accent">{dict.common.industriesDisclaimer}</p>
          </div>
          <p className="text-sm leading-7 text-ink-muted lg:col-span-8">
            <RichText text={ip.disclaimerBody} />
          </p>
        </div>
      </section>

      {/* Anchor sector index */}
      <section aria-label={ip.indexTitle} data-surface="lumen" className="border-y border-hairline bg-canvas py-10 text-ink">
        <div className="container-page">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">{ip.indexTitle}</h2>
          <ol className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
            {industrySlugs.map((slug, i) => (
              <li key={slug}>
                <a
                  href={`#industry-${slug}`}
                  className="flex min-h-12 items-center gap-3 border-b border-hairline py-1 text-sm text-ink-muted transition-colors hover:text-accent"
                >
                  <span className="font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{ip.items[slug].name}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 12 sector profiles — hairline ledger */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page space-y-0">
          {industrySlugs.map((slug, i) => {
            const item = ip.items[slug];
            const divisions = industryDivisionMap[slug];
            return (
              <article
                key={slug}
                id={`industry-${slug}`}
                data-reveal
                className="grid scroll-mt-32 gap-6 border-t border-hairline py-10 last:border-b sm:py-12 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-accent">
                    SECTOR {String(i + 1).padStart(2, "0")} / 12
                  </p>
                  <h2 className="display-md mt-2 text-ink">{item.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-ink-muted">
                    <RichText text={item.summary} />
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {ip.focusLabel}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {item.focusAreas.map((f, fi) => (
                      <li key={fi} className="flex gap-3 text-sm leading-7 text-ink">
                        <span aria-hidden="true" className="text-accent">→</span>
                        <span>
                          <RichText text={f} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                    {ip.divisionsLabel}
                  </h3>
                  <ul className="mt-3 space-y-1">
                    {divisions.map((ds) => (
                      <li key={ds}>
                        <Link
                          href={href(`/engineering/${ds}`)}
                          className="link-inline inline-flex min-h-10 items-center gap-1.5 text-sm"
                        >
                          {dict.divisions.items[ds].name}
                          <ArrowRightIcon size={12} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Extensible model */}
      <section data-surface="lumen" className="border-t border-hairline bg-canvas py-16 text-ink lg:py-20">
        <div className="container-page grid gap-6 lg:grid-cols-12 lg:items-center">
          <h2 className="display-md lg:col-span-4">{ip.extensibleTitle}</h2>
          <p className="text-base leading-8 text-ink-muted lg:col-span-5">
            <RichText text={ip.extensibleBody} />
          </p>
          <div className="lg:col-span-3 lg:text-right">
            <Link href={href("/engineering")} className="btn-secondary">
              {ip.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="04 / VISUALS" title={locale === "si" ? "කර්මාන්ත සන්දර්භ" : "Industry Context"} lead={locale === "si" ? "විවිධ කර්මාන්ත සහ මෙහෙයුම් සන්දර්භ නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing varied industry and operational contexts."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(32, 36)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={dict.contactPage.title}
        body={dict.contactPage.intro}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.solutions}
        secondaryHref={href("/solutions")}
      />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader, SectionIndex } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { RichText } from "@/components/rich-text";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import { divisionSlugs } from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "engineering", "/engineering");
}

export default async function EngineeringPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const e = dict.engineeringPage;
  const d = dict.divisionsPage;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.engineering },
            ]}
          />
        </div>
      </div>
      <PageHero
        eyebrow={e.eyebrow}
        title={e.title}
        intro={e.intro}
        facts={[
          { label: dict.common.divisionsLabel, value: dict.common.divisionsValue },
          { label: dict.common.marketsLabel, value: dict.common.marketsValue },
        ]}
      />

      {/* 4 engagement services — architectural ledger */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={e.servicesTitle} lead={e.servicesLead} />

          <div className="mt-12 border-t border-hairline" data-reveal>
            {e.services.map((s, i) => (
              <article
                key={s.title}
                className="grid gap-4 border-b border-hairline py-8 md:grid-cols-12 md:items-baseline"
              >
                <p className="font-mono text-xs text-accent md:col-span-1">0{i + 1}</p>
                <h3 className="text-xl font-semibold text-ink md:col-span-4">{s.title}</h3>
                <p className="text-base leading-8 text-ink-muted md:col-span-7">
                  <RichText text={s.body} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 Engineering divisions — full-width index rows, not a card grid */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="02" eyebrow={d.label} title={e.divisionsTitle} lead={e.divisionsLead} />

          <div className="mt-12 border-t border-hairline">
            {divisionSlugs.map((slug, i) => {
              const div = dict.divisions.items[slug];
              const path = href(`/engineering/${slug}`);
              return (
                <article
                  key={slug}
                  data-reveal
                  className="group grid gap-6 border-b border-hairline py-9 lg:grid-cols-12 lg:items-center"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs text-accent">
                      {dict.divisionsPage.label} {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="display-md mt-2">
                      <Link href={path} className="text-ink transition-colors hover:text-accent">
                        {div.name}
                      </Link>
                    </h3>
                    <p className="mt-2 text-xs font-medium uppercase tracking-wider text-accent">
                      <RichText text={div.mandate} />
                    </p>
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-sm leading-7 text-ink-muted">
                      <RichText text={div.summary} />
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-faint">
                      {div.capabilities.slice(0, 3).map((c, ci) => (
                        <li key={ci}>· <RichText text={c} /></li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-2 lg:text-right">
                    <Link
                      href={path}
                      className="link-inline inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
                    >
                      {dict.common.viewDivision}
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Honest scope framing */}
      <section data-surface="lumen" className="bg-canvas py-16 text-ink lg:py-20">
        <div className="container-page grid gap-8 border-l-4 border-accent pl-6 lg:grid-cols-12 lg:pl-10">
          <div className="lg:col-span-4">
            <h2 className="display-md">{e.notTitle}</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base leading-8 text-ink-muted">
              <RichText text={e.notBody} />
            </p>
            <p className="mt-3 text-sm text-ink-faint">{dict.common.abilityDisclaimer}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link href={href("/solutions")} className="link-inline inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                {e.capabilitiesLinkLabel}
                <ArrowRightIcon size={15} />
              </Link>
              <Link href={href("/projects")} className="link-inline inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                {dict.nav.projects}
              </Link>
            </div>
            <p className="sr-only">{plainText(dict.divisionsPage.disclaimerTitle)}</p>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="05 / VISUALS" title={locale === "si" ? "ඉංජිනේරු පරිසරය" : "Engineering Environment"} lead={locale === "si" ? "ඉංජිනේරු විද්‍යාව, යටිතල සහ නිෂ්පාදන වැඩ නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing engineering, infrastructure, and product work."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(46, 50)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={d.ctaTitle}
        body={d.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.projects}
        secondaryHref={href("/projects")}
      />
    </>
  );
}

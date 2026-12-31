import type { Metadata } from "next";
import { PageHero, Breadcrumbs, CalloutBand, SectionHeader, SectionIndex } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { RichText } from "@/components/rich-text";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "philosophy", "/philosophy");
}

export default async function PhilosophyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.philosophy;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.philosophy },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={p.eyebrow} title={p.title} intro={p.intro} compact />

      {/* Three movements — large editorial chapters */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={p.movementsHeading} />
          <div className="space-y-0 border-t border-hairline">
            {p.movements.map((m, i) => (
              <article
                key={m.title}
                data-reveal
                className="grid gap-6 border-b border-hairline py-10 lg:grid-cols-12 lg:py-14"
              >
                <div className="lg:col-span-3">
                  <p className="font-mono text-sm text-accent">0{i + 1}</p>
                  <h3 className="display-md mt-3 text-ink">{m.title}</h3>
                </div>
                <div className="lg:col-span-9">
                  <p className="max-w-4xl text-lg leading-9 text-ink">
                    <RichText text={m.body} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Eight attributes — hairline definition grid */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="02" title={p.attributesHeading} />
          <dl className="mt-4 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {p.attributes.map((a, i) => (
              <div
                key={a.term}
                className={`border-b border-hairline py-7 pr-6 ${i % 4 !== 0 ? "lg:border-l lg:border-hairline lg:pl-6" : ""} ${i % 2 !== 0 ? "sm:pl-6 lg:pl-6" : ""}`}
              >
                <dt className="text-lg font-semibold text-accent">
                  <RichText text={a.term} />
                </dt>
                <dd className="mt-3 text-sm leading-7 text-ink-muted">
                  <RichText text={a.definition} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Ethics + approach */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex label="03" />
          <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6" data-reveal>
            <h2 className="display-md text-ink">{p.ethicsHeading}</h2>
            <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
              {p.ethics.map((e, i) => (
                <li key={i} className="flex gap-5 py-5">
                  <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-base leading-8 text-ink">
                    <RichText text={e} />
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6" data-reveal>
            <h2 className="display-md text-ink">{p.approachHeading}</h2>
            <div className="mt-8 space-y-8">
              {p.approach.map((a, i) => (
                <div key={a.verb} className="border-l-2 border-accent pl-6">
                  <p className="font-mono text-xs text-ink-faint">0{i + 1}</p>
                  <h3 className="mt-1 text-xl font-semibold text-accent">
                    <RichText text={a.verb} />
                  </h3>
                  <p className="mt-2 text-base leading-8 text-ink-muted">
                    <RichText text={a.body} />
                  </p>
                </div>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="06 / VISUALS" title={locale === "si" ? "චින්තනයේ පසුබිම" : "Thinking in Context"} lead={locale === "si" ? "ව්‍යුහය, පරිමාණ සහ නවෝත්පාදනය නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing structure, scale, and innovation."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(42, 46)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={dict.engineeringPage.divisionsTitle}
        body={dict.engineeringPage.divisionsLead}
        primaryLabel={dict.nav.engineering}
        primaryHref={href("/engineering")}
        secondaryLabel={dict.nav.about}
        secondaryHref={href("/about")}
      />
    </>
  );
}

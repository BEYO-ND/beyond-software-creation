import type { Metadata } from "next";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader, SectionIndex } from "@/components/page-primitives";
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
  return staticPageMetadata(locale, "about", "/about");
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const a = dict.about;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.about },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={a.eyebrow} title={a.title} intro={a.intro} compact />

      {/* Verified identity facts strip */}
      <section data-surface="lumen" className="border-b border-hairline bg-canvas text-ink">
        <div className="container-page grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {a.statsLabels.map((s) => (
            <div key={s.label} className="border-l-2 border-accent pl-4">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                {plainLabel(s.label)}
              </p>
              <p className="mt-2 text-base font-semibold text-ink sm:text-lg">
                <RichText text={s.value} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who we are */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex label="01" />
          <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-lg">{a.whoTitle}</h2>
          </div>
          <div className="space-y-6 lg:col-span-8" data-reveal>
            {a.whoParagraphs.map((para, i) => (
              <p key={i} className="text-lg leading-9 text-ink">
                <RichText text={para} />
              </p>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Commitments — 4 hairline columns */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="02" title={a.commitmentsTitle} />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {a.commitments.map((c, i) => (
              <div key={c.title} className="border-t-2 border-accent pt-6">
                <p className="font-mono text-xs text-accent">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{c.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink-muted">
                  <RichText text={c.body} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* R&D and Markets — editorial split */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex label="03" />
          <div className="grid gap-16 lg:grid-cols-2">
          <div data-reveal>
            <h2 className="display-md text-ink">{a.rdTitle}</h2>
            <div className="mt-6 space-y-5">
              {a.rdParagraphs.map((para, i) => (
                <p key={i} className="text-base leading-8 text-ink-muted">
                  <RichText text={para} />
                </p>
              ))}
            </div>
          </div>
          <div data-reveal>
            <h2 className="display-md text-ink">{a.marketsTitle}</h2>
            <div className="mt-6 space-y-5">
              {a.marketsParagraphs.map((para, i) => (
                <p key={i} className="text-base leading-8 text-ink-muted">
                  <RichText text={para} />
                </p>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="05 / VISUALS" title={locale === "si" ? "කාර්ය පරිසරය" : "Work & Environment"} lead={locale === "si" ? "තාක්ෂණික වැඩ සහ සහයෝගීතාව නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing technical work and collaboration."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(12, 18)} columns={3} /></div>
        </div>
      </section>

      <CalloutBand
        title={a.ctaTitle}
        body={a.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.projects}
        secondaryHref={href("/projects")}
      />
    </>
  );
}

function plainLabel(s: string): string {
  return s.replace(/`/g, "");
}

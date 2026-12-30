import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, PageHero, SectionHeader, SectionIndex } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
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
  return staticPageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const c = dict.contactPage;
  const href = (p: string) => localizeHref(p, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.contact },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} compact />

      <section data-surface="lumen" className="bg-canvas pb-24 pt-14 text-ink lg:pb-32 lg:pt-20">
        <div className="container-page">
          <SectionIndex label="01" />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: what happens, honest delivery notice, verified details */}
          <div className="space-y-12 lg:col-span-5">
            <div data-reveal>
              <h2 className="display-md">{c.whatHappensTitle}</h2>
              <ol className="mt-6 space-y-6 border-t border-hairline pt-6">
                {c.steps.map((s, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="font-mono text-sm font-bold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-ink">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-7 text-ink-muted">
                        <RichText text={s.body} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Honest delivery & direct-contact governance notice */}
            <div
              data-reveal
              className="border-l-4 border-warning bg-raised p-6"
            >
              <h2 className="text-base font-semibold text-ink">{c.honestyNoteTitle}</h2>
              <p className="mt-2 text-sm leading-7 text-ink">
                <RichText text={c.honestyNoteBody} />
              </p>
            </div>

            <div data-reveal>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                {c.detailsTitle}
              </h2>
              <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
                {c.details.map((d, i) => (
                  <div key={i} className="flex flex-wrap justify-between gap-3 py-3.5 text-sm">
                    <dt className="text-ink-faint">{d.label}</dt>
                    <dd className="font-medium text-ink">
                      <RichText text={d.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="text-xs leading-6 text-ink-faint">
              <RichText text={c.privacyBefore} />{" "}
              <Link href={href("/privacy")} className="link-inline font-semibold">
                {c.privacyLink}
              </Link>{" "}
              <RichText text={c.privacyAfter} />
            </p>
          </div>

          {/* Right column: 7-field enquiry form */}
          <div className="lg:col-span-7" data-reveal>
            <div className="border border-hairline bg-raised p-6 sm:p-9 lg:p-10">
              <h2 className="display-md mb-2 text-ink">
                {dict.form.title}
              </h2>
              <p className="mb-8 text-sm leading-7 text-ink-muted">
                <RichText text={dict.form.subtitle} />
              </p>
              <EnquiryForm dict={dict.form} idPrefix={`contact-form-${locale}`} />
            </div>
          </div>
          </div>
        </div>
      </section>
      <section data-surface="lumen" className="border-y border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader index="04 / VISUALS" title={locale === "si" ? "සම්බන්ධ වීම" : "Connection"} lead={locale === "si" ? "සන්නිවේදනය සහ සහයෝගීතාව නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing communication and collaboration."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(40, 42)} columns={2} /></div>
        </div>
      </section>

    </>
  );
}

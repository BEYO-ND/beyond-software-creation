import type { Metadata } from "next";
import { Breadcrumbs, CalloutBand } from "@/components/page-primitives";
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
  return staticPageMetadata(locale, "privacy", "/privacy");
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const p = dict.privacy;
  const href = (path: string) => localizeHref(path, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.privacy },
            ]}
          />
        </div>
      </div>

      <section data-surface="void" className="bg-canvas py-12 text-ink lg:py-16">
        <div className="container-page max-w-4xl">
          <p className="eyebrow">{p.eyebrow}</p>
          <h1 className="display-page mt-5 text-ink">{p.title}</h1>
          <p className="body-lead mt-6 text-ink-muted">
            <RichText text={p.intro} />
          </p>
          <div className="mt-8 border-l-4 border-accent bg-raised p-6">
            <p className="text-sm leading-7 text-ink">
              <RichText text={p.scopeNote} />
            </p>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="bg-canvas pb-24 pt-16 text-ink">
        <div className="container-page max-w-4xl space-y-12">
          {p.sections.map((s, i) => (
            <article
              key={i}
              data-reveal
              className="border-t border-hairline-strong pt-8"
            >
              <p className="mb-3 font-mono text-xs text-accent" lang="en">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="display-md text-ink">{s.heading}</h2>
              <div className="mt-4 space-y-4">
                {s.paragraphs.map((para, pi) => (
                  <p key={pi} className="text-base leading-8 text-ink-muted">
                    <RichText text={para} />
                  </p>
                ))}
              </div>
              {s.bullets && s.bullets.length > 0 ? (
                <ul className="mt-5 list-disc space-y-2.5 pl-5 text-sm leading-7 text-ink">
                  {s.bullets.map((b, bi) => (
                    <li key={bi}>
                      <RichText text={b} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <CalloutBand
        title={dict.contactPage.title}
        body={dict.contactPage.intro}
        primaryLabel={p.ctaLabel}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.about}
        secondaryHref={href("/about")}
      />
    </>
  );
}

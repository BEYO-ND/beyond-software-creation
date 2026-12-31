import type { Metadata } from "next";
import { Breadcrumbs, CalloutBand, PageHero, SectionHeader, SectionIndex } from "@/components/page-primitives";
import { PhotoGrid } from "@/components/photo-grid";
import { stockPhotos } from "@/lib/data/stock-photos";
import { LifecycleExplorer } from "@/components/home/lifecycle-explorer";
import { RichText } from "@/components/rich-text";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { resolveLocale, staticPageMetadata } from "@/lib/page-meta";
import { lifecycleFeedbackLinks, lifecycleSlugs } from "@/lib/data/structure";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return staticPageMetadata(locale, "process", "/process");
}

export default async function ProcessPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  const pp = dict.processPage;
  const stages = dict.lifecycle.items;
  const href = (p: string) => localizeHref(p, locale);

  return (
    <>
      <div data-surface="void" className="bg-canvas pt-6 text-ink">
        <div className="container-page">
          <Breadcrumbs
            ariaLabel={dict.common.breadcrumbsLabel}
            items={[
              { label: dict.common.homeCrumb, href: href("/") },
              { label: dict.nav.process },
            ]}
          />
        </div>
      </div>
      <PageHero eyebrow={pp.eyebrow} title={pp.title} intro={pp.intro} compact />

      {/* Interactive explorer */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="01" title={pp.explorerTitle} />
          <div data-reveal>
            <LifecycleExplorer
              idPrefix="process-page-lifecycle"
              labels={{
                stageLabel: dict.home.process.stageLabel,
                objectiveLabel: pp.objectiveLabel,
                deliverablesLabel: pp.deliverablesLabel,
                gateLabel: pp.gateLabel,
                questionLabel: pp.questionLabel,
                allStagesSummary: dict.home.process.allStagesSummary,
              }}
              stages={stages}
              feedbackReasons={pp.feedbackReasons}
            />
          </div>
        </div>
      </section>

      {/* Feedback loops explicitly explained */}
      <section data-surface="void" className="bg-canvas pb-20 text-ink">
        <div className="container-page">
          <SectionHeader index="02" title={pp.feedbackTitle} />
          <p className="body-lead mt-4 max-w-3xl" data-reveal>
            <RichText text={pp.feedbackIntro} />
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2" data-reveal>
            {lifecycleFeedbackLinks.map((link) => (
              <div key={link.reasonKey} className="border border-hairline bg-canvas p-6">
                <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-orbit">
                  <span>{plainText(stages[link.from].name)}</span>
                  <span aria-hidden="true">↺</span>
                  <span>{plainText(stages[link.to].name)}</span>
                </p>
                <p className="mt-3 text-sm leading-7 text-ink">
                  <RichText text={pp.feedbackReasons[link.reasonKey]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full 9-stage specification — always visible without interaction */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader index="03" title={pp.detailTitle} />
          <div className="space-y-0 border-t border-hairline">
            {lifecycleSlugs.map((slug, i) => {
              const s = stages[slug];
              return (
                <article
                  key={slug}
                  id={`stage-${slug}`}
                  data-reveal
                  className="grid gap-6 border-b border-hairline py-10 sm:py-12 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs text-accent">
                      {dict.home.process.stageLabel} {String(i + 1).padStart(2, "0")} / 09
                    </p>
                    <h3 className="display-md mt-2 text-ink">{s.name}</h3>
                    <p className="mt-2 text-sm font-medium text-accent">
                      <RichText text={s.tagline} />
                    </p>
                  </div>

                  <div className="space-y-5 lg:col-span-8">
                    <div className="border-l-2 border-accent pl-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {pp.questionLabel}
                      </p>
                      <p className="mt-1 text-sm leading-7 text-ink">
                        <RichText text={s.question} />
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                        {pp.objectiveLabel}
                      </p>
                      <p className="mt-1 text-sm leading-7 text-ink-muted">
                        <RichText text={s.objective} />
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-ink-faint">
                        {pp.deliverablesLabel}
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {s.deliverables.map((d, di) => (
                          <li
                            key={di}
                            className="border border-hairline bg-raised px-3 py-1 text-xs text-ink"
                          >
                            <RichText text={d} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-hairline pt-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {pp.gateLabel}
                      </p>
                      <p className="mt-1 text-sm leading-7 text-ink">
                        <RichText text={s.qualityGate} />
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Principles */}
          <div className="mt-20 border-t border-hairline pt-12" data-reveal>
            <SectionIndex label="04" />
            <h2 className="display-lg">{pp.principlesTitle}</h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {pp.principles.map((pr, i) => (
                <div key={pr.title} className="border-t-2 border-accent pt-5">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{pr.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-ink-muted">
                    <RichText text={pr.body} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section data-surface="lumen" className="section-pad border-y border-hairline bg-stone text-ink">
        <div className="container-page">
          <SectionHeader index="05 / VISUALS" title={locale === "si" ? "ක්‍රියාවලි සන්දර්භ" : "Process in Practice"} lead={locale === "si" ? "සැලසුම්, සහයෝගීතාව සහ බෙදාහැරීම නිරූපණය කරන සාමාන්‍ය ඡායාරූප." : "Illustrative stock photographs representing planning, collaboration, and delivery."} />
          <div className="mt-14"><PhotoGrid photos={stockPhotos.slice(36, 40)} columns={4} /></div>
        </div>
      </section>

      <CalloutBand
        title={pp.ctaTitle}
        body={pp.ctaBody}
        primaryLabel={dict.common.primaryCta}
        primaryHref={href("/contact")}
        secondaryLabel={dict.nav.philosophy}
        secondaryHref={href("/philosophy")}
      />
    </>
  );
}

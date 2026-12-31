import type { Metadata } from "next";
import Link from "next/link";
import { DimensionalCore } from "@/components/hero/dimensional-core";
import { CapabilityExplorer } from "@/components/home/capability-explorer";
import { LifecycleExplorer } from "@/components/home/lifecycle-explorer";
import { TechStackExplorer } from "@/components/home/tech-stack-explorer";
import { TechnologyMatrix } from "@/components/technology-matrix";
import { ProjectDiagram } from "@/components/project-diagram";
import { EnquiryForm } from "@/components/enquiry/enquiry-form";
import { RichText } from "@/components/rich-text";
import { SectionHeader, SectionIndex } from "@/components/page-primitives";
import { ArrowRightIcon } from "@/components/icons";
import { PhotoGrid } from "@/components/photo-grid";
import { MarqueeBand } from "@/components/marquee-band";
import { CountUp } from "@/components/count-up";
import { stockPhotos } from "@/lib/data/stock-photos";
import { getDictionary } from "@/lib/i18n";
import { assertLocale } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import { buildPageMetadata } from "@/lib/seo";
import {
  capabilitySlugs,
  divisionSlugs,
  lifecycleFeedbackLinks,
  projectSlugs,
  projectsMeta,
  solutionCapabilityMap,
  solutionSlugs,
  type CapabilitySlug,
  type DivisionSlug,
} from "@/lib/data/structure";

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/",
    title: plainText(dict.meta.homeTitle),
    description: plainText(dict.meta.homeDescription),
    absoluteTitle: true,
  });
}

const categoryBadgeClass: Record<string, string> = {
  teal: "border-accent text-accent",
  violet: "border-orbit text-orbit",
  amber: "border-warning text-warning",
  blue: "border-blue text-blue",
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const href = (p: string) => localizeHref(p, locale);

  const divisionNames = Object.fromEntries(
    divisionSlugs.map((s) => [s, plainText(dict.divisions.items[s].name)])
  ) as Record<DivisionSlug, string>;

  const capabilityShortLabels = Object.fromEntries(
    capabilitySlugs.map((s: CapabilitySlug) => [
      s,
      plainText(dict.capabilitiesCopy.items[s].shortLabel),
    ])
  ) as Record<CapabilitySlug, string>;

  const stages = dict.lifecycle.items;
  const projectsBySlug = new Map(projectsMeta.map((p) => [p.slug, p]));

  return (
    <>
      {/* 1. SIGNATURE HERO — architectural drafting field + monumental type + FIG. 01 plate */}
      <section
        data-surface="void"
        className="bg-blueprint grain-overlay relative flex min-h-[calc(100svh-68px)] flex-col overflow-hidden bg-canvas text-ink xl:min-h-[calc(100svh-120px)]"
      >
        {/* Architectural drafting guides + original axonometric massing linework */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(95,230,217,0.12)_0%,transparent_68%)] blur-2xl anim-float-slow" />
          <div className="absolute right-0 top-40 h-[520px] w-[520px] bg-[radial-gradient(circle,rgba(179,166,255,0.10)_0%,transparent_70%)] blur-2xl anim-float" />
          <div className="absolute bottom-20 left-1/3 h-[260px] w-[260px] bg-[radial-gradient(circle,rgba(95,230,217,0.08)_0%,transparent_72%)] blur-2xl anim-drift" />
          <div className="absolute top-1/2 right-1/4 h-[220px] w-[220px] bg-[radial-gradient(circle,rgba(255,106,95,0.10)_0%,transparent_72%)] blur-2xl anim-pulse-soft" />
          <div className="container-page relative h-full">
            <span className="absolute inset-y-0 left-0 w-px bg-white/[0.05]" />
            <span className="absolute inset-y-0 right-0 w-px bg-white/[0.05]" />
            <span className="absolute inset-y-0 left-1/4 hidden w-px bg-white/[0.04] lg:block" />
            <span className="absolute inset-y-0 left-2/4 hidden w-px bg-white/[0.04] lg:block" />
            <span className="absolute inset-y-0 left-3/4 hidden w-px bg-white/[0.04] lg:block" />
          </div>
          <div className="absolute inset-0 opacity-[0.18] mix-blend-screen">
            <img src="/images/stock/02-signal-network.svg" alt="" aria-hidden="true" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-y-0 right-0 hidden w-[45%] bg-gradient-to-l from-[#0a0a0a]/40 via-[#0a0a0a]/20 to-transparent lg:block" />
          <svg
            viewBox="0 0 900 900"
            className="absolute -right-24 top-8 hidden h-[780px] w-[780px] text-white lg:block"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1"
          >
            {/* Stepped axonometric massing model contours — pure original geometry */}
            {Array.from({ length: 14 }).map((_, i) => (
              <g key={i} transform={`translate(0 ${i * 34})`}>
                <path d="M450 120 L790 315 L450 510 L110 315 Z" />
                <path d="M110 315 L450 510 L450 560 L110 365 Z" strokeOpacity="0.5" />
                <path d="M790 315 L450 510 L450 560 L790 365 Z" strokeOpacity="0.5" />
              </g>
            ))}
          </svg>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" aria-hidden="true" />
        <div className="container-page relative flex flex-1 flex-col justify-center pt-5 pb-6 sm:pt-6 sm:pb-8 lg:pt-8 xl:pt-10">
          {/* Top meta row */}
          <div className="hero-rise flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 sm:pb-5">
            <p className="eyebrow">
              <span className="inline-block h-1.5 w-1.5 bg-red" aria-hidden="true" />
              <RichText text={dict.hero.eyebrow} />
            </p>
            <a
              href="#vision"
              className="inline-flex min-h-10 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-red"
            >
              <span>{dict.hero.scrollCue}</span>
              <span aria-hidden="true" className="text-red">↓</span>
            </a>
          </div>

          <div className="grid items-center gap-10 pt-8 pb-10 sm:gap-12 sm:pt-10 sm:pb-14 lg:grid-cols-12 lg:gap-10 lg:pt-12 lg:pb-16 xl:pt-14">
            <div className="lg:col-span-7">
              <div className="hero-rise mb-6 flex items-center gap-4">
                <span className="h-px w-14 bg-red" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink-muted">BEYO.ND / N-Dimensional</span>
              </div>
              <h1 className="display-xl hero-rise hero-title-accent text-ink">
                <span className="block"><RichText text={dict.hero.headlineLine1} /></span>
                <span className="block">
                  <span className="text-accent"><RichText text={dict.hero.headlineLine2} /></span>
                  <span className="text-red">.</span>
                </span>
              </h1>

              <p className="hero-rise mt-8 max-w-2xl text-lg font-semibold leading-relaxed text-ink sm:text-xl lg:max-w-3xl">
                <RichText text={dict.hero.positioning} />
              </p>
              <p className="body-lead hero-rise mt-4 max-w-2xl lg:max-w-3xl">
                <RichText text={dict.hero.description} />
              </p>

              <div className="hero-rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link href={href("/contact")} className="btn-primary w-full justify-center sm:w-auto !bg-red !text-white hover:!bg-accent hover:!text-accent-contrast">
                  {dict.hero.ctaPrimary}
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href={href("/engineering")} className="btn-secondary w-full justify-center sm:w-auto">
                  {dict.hero.ctaSecondary}
                </Link>
              </div>

              <dl className="hero-rise mt-12 grid max-w-2xl grid-cols-1 gap-5 border-t border-hairline pt-6 sm:grid-cols-3">
                {dict.hero.facts.map((f) => (
                  <div key={f.label} className="border-l-2 border-accent/60 pl-3.5">
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
                      <RichText text={f.label} />
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold text-ink">
                      <RichText text={f.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* FIG. 01 Technical plate — original 4D Dimensional Core */}
            <div className="hero-rise lg:col-span-5">
              <div className="border border-hairline-strong bg-raised p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-hairline pb-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-muted">
                  <span className="text-accent">
                    {dict.common.figurePrefix} 01
                  </span>
                  <span lang="en" dir="ltr" className="text-ink-faint">
                    {dict.hero.plateSpec}
                  </span>
                </div>

                <DimensionalCore
                  copy={{
                    visualLabel: dict.hero.visualLabel,
                    visualCaption: dict.hero.visualCaption,
                    pauseAria: dict.hero.pauseAria,
                    resumeAria: dict.hero.resumeAria,
                    staticNote: dict.hero.staticNote,
                  }}
                />

                <div className="mt-4 border-t border-hairline pt-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                    <RichText text={dict.hero.plateTitle} />
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-faint">
                    {dict.common.conceptModelNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Structural fact ledger — real architecture counts, no invented metrics */}
        <div className="relative border-t border-hairline-strong bg-canvas">
          <dl className="container-page grid grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
            {dict.hero.stats.map((s, i) => {
              const borders = [
                "border-r border-b lg:border-b-0",
                "border-b lg:border-r lg:border-b-0",
                "border-r",
                "",
              ][i];
              return (
                <div
                  key={s.label}
                  className={`border-hairline py-6 pr-4 pl-4 first:pl-0 sm:py-8 sm:pr-6 sm:pl-6 sm:first:pl-0 ${borders}`}
                >
                  <dd className="stat-value text-ink"><span className={i % 2 === 0 ? "text-accent" : "text-red"}>{s.value}</span></dd>
                  <dt className="mt-2 text-xs font-medium text-ink-muted sm:text-sm">
                    <RichText text={s.label} />
                  </dt>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      <MarqueeBand items={locale === "si" ? ["ව්‍යවසාය මෘදුකාංග", "බුද්ධිමත් ස්වයංක්‍රීයකරණය", "ඩිජිටල් නිෂ්පාදන", "ආරක්ෂිත ඉංජිනේරු විද්‍යාව", "ක්ලවුඩ් යටිතල පහසුකම්", "දත්ත පද්ධති"] : ["Enterprise Software", "Intelligent Automation", "Digital Products", "Secure Engineering", "Cloud Infrastructure", "Data Systems"]} />

      {/* 2. VISION — Lumen editorial statement (mirrors Villa's light statement band) */}
      <section
        id="vision"
        data-surface="lumen"
        className="section-pad bg-canvas text-ink"
      >
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.vision.eyebrow}
            meta={dict.home.sectionMeta.vision}
            title={dict.home.vision.heading}
            lead={dict.home.vision.lead}
            action={{
              label: dict.home.vision.linkLabel,
              href: href("/philosophy"),
            }}
          />

          <div className="mt-16 border-t border-hairline-strong" data-reveal-stagger>
            {dict.home.vision.identities.map((idn, i) => (
              <div
                key={idn.title}
                data-reveal
                className="grid gap-3 border-b border-hairline py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-9"
              >
                <p className="font-mono text-xs font-medium text-accent sm:col-span-2" lang="en">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="text-xl font-semibold text-ink sm:col-span-4">{idn.title}</h3>
                <p className="text-base leading-relaxed text-ink-muted sm:col-span-6">
                  <RichText text={idn.body} />
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3" data-reveal>
            {dict.home.vision.movements.map((m, i) => (
              <div key={m.title} className="border-t-2 border-ink pt-6">
                <div className="flex items-center justify-between font-mono text-xs text-accent">
                  <span lang="en">0{i + 1}</span>
                  <span aria-hidden="true" className="h-2 w-2 bg-accent" />
                </div>
                <h3 className="mt-4 text-xl font-semibold text-ink">{m.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  <RichText text={m.body} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING CAPABILITIES — Void interactive 9-domain / 8-division network */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.capabilities.eyebrow}
            meta={dict.home.sectionMeta.capabilities}
            title={dict.home.capabilities.heading}
            lead={dict.home.capabilities.lead}
            action={{ label: dict.common.exploreAll, href: href("/engineering") }}
          />

          <div
            className="mt-14 border border-hairline-strong bg-raised p-4 sm:p-6 lg:p-8"
            data-reveal
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              <span>
                {dict.home.capabilities.eyebrow}
              </span>
              <span className="text-accent" lang="en" dir="ltr">
                09 → 08
              </span>
            </div>
            <CapabilityExplorer
              locale={locale}
              copy={dict.home.capabilities}
              capabilities={dict.capabilitiesCopy.items}
              divisionNames={divisionNames}
            />
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-hairline pt-6 text-sm text-ink-muted lg:flex-row lg:items-start">
            <p className="max-w-xl leading-relaxed">{dict.common.abilityDisclaimer}</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {divisionSlugs.map((ds) => (
                <li key={ds}>
                  <Link
                    href={href(`/engineering/${ds}`)}
                    className="inline-flex min-h-9 items-center text-ink-muted underline-offset-4 hover:text-accent hover:underline"
                  >
                    {divisionNames[ds]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-surface="void" className="relative overflow-hidden border-b border-hairline bg-void py-24 text-ink sm:py-32">
        <div className="absolute inset-0 opacity-40" aria-hidden="true">
          <img src="/images/stock/10-layered-planes.svg" alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/50 via-[#0a0a0a]/30 to-transparent" aria-hidden="true" />
        <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-red via-accent to-transparent" aria-hidden="true" />
        <div className="container-page relative">
          <p className="eyebrow hero-rise"><span className="text-red">BEYO.ND</span> / ENGINEERING DEPTH</p>
          <h2 className="display-lg mt-6 max-w-4xl text-ink">
            {locale==='si' ? (
              <>සරල පෙනුමක් යටතේ <span className="text-accent">ගැඹුරු ඉංජිනේරු විද්‍යාවක්.</span></>
            ) : (
              <>Deep engineering beneath a <span className="text-accent">simple surface.</span></>
            )}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">{locale==='si' ? 'සංකීර්ණ ව්‍යාපාරික ගැටළු පැහැදිලි, විශ්වාසදායක ඩිජිටල් පද්ධති බවට පරිවර්තනය කරන්න.' : 'Turn complex business problems into clear, reliable digital systems.'}</p>
          <div className="mt-10 flex items-center gap-4">
            <span className="h-px w-16 bg-red" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">Structure / Clarity / Scale</span>
          </div>
        </div>
      </section>

      {/* 4. SOFTWARE SOLUTIONS — Lumen specification ledger */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.solutions.eyebrow}
            meta={dict.home.sectionMeta.solutions}
            title={dict.home.solutions.heading}
            lead={dict.home.solutions.lead}
            action={{
              label: dict.common.exploreAll,
              href: href("/solutions"),
            }}
          />

          <div className="mt-16 border-t border-hairline-strong">
            {solutionSlugs.map((slug, i) => {
              const s = dict.solutionsPage.items[slug];
              return (
                <article
                  key={slug}
                  id={slug}
                  data-reveal
                  className="group grid gap-6 border-b border-hairline border-l-2 border-l-transparent py-10 pl-0 transition-all duration-200 hover:border-l-red hover:bg-raised/70 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-12 lg:pl-4"
                >
                  <div className="lg:col-span-4">
                    <p
                      className="font-mono text-xs font-medium text-accent"
                      lang="en"
                    >
                      {String(i + 1).padStart(2, "0")} / 05
                    </p>
                    <h3 className="display-md mt-3">
                      <Link href={href(`/solutions#${slug}`)} className="hover:text-accent">
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-base font-medium text-ink">
                      <RichText text={s.tagline} />
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">
                      {dict.home.solutions.outcomeLabel}
                    </p>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                      <RichText text={s.outcome} />
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.blocks.slice(0, 3).map((b, bi) => (
                        <li
                          key={bi}
                          className="border border-hairline bg-canvas px-3 py-1.5 text-xs font-medium text-ink"
                        >
                          <RichText text={b} />
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col items-start lg:col-span-3 lg:items-end">
                    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-muted lg:justify-end">
                      {solutionCapabilityMap[slug].map((cap) => (
                        <li key={cap}>{capabilityShortLabels[cap]}</li>
                      ))}
                    </ul>
                    <Link
                      href={href(`/solutions#${slug}`)}
                      className="btn-secondary arrow-shift mt-5 w-full sm:w-auto lg:w-auto"
                    >
                      {dict.home.solutions.cta}
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY ECOSYSTEM — Void 6 layers + semantic matrix + honest disclaimer */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.tech.eyebrow}
            meta={dict.home.sectionMeta.tech}
            title={dict.home.tech.heading}
            lead={dict.home.tech.lead}
            action={{ label: dict.home.tech.cta, href: href("/technologies") }}
          />

          <div className="mt-14" data-reveal>
            <TechStackExplorer
              layersCopy={dict.technologiesPage.layers}
              layerLabel={dict.home.tech.layerLabel}
              technologiesLabel={dict.home.tech.technologiesLabel}
              selectLayerAria={dict.home.tech.selectLayerAria}
            />
          </div>

          <div className="mt-14 border-t border-hairline pt-10" data-reveal>
            <TechnologyMatrix
              layersCopy={dict.technologiesPage.layers}
              caption={dict.technologiesPage.matrixCaption}
              layerHeader={dict.technologiesPage.layerHeader}
              technologiesHeader={dict.technologiesPage.technologiesHeader}
              roleHeader={dict.technologiesPage.roleHeader}
            />
          </div>

          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-ink-faint">
            {dict.home.tech.disclaimer === dict.common.nonPartnershipDisclaimer
              ? dict.common.nonPartnershipDisclaimer
              : `${plainText(dict.home.tech.disclaimer)} ${dict.common.nonPartnershipDisclaimer}`}
          </p>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS — Lumen gallery of 4 real initiatives with FIG. plates */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.projects.eyebrow}
            meta={dict.home.sectionMeta.projects}
            title={dict.home.projects.heading}
            lead={dict.home.projects.lead}
            action={{ label: dict.home.projects.ctaAll, href: href("/projects") }}
          />

          {/* 2 large split architectural plates */}
          <div className="mt-16 space-y-20">
            {projectSlugs.slice(0, 2).map((slug, i) => {
              const meta = projectsBySlug.get(slug)!;
              const p = dict.projects.items[slug];
              const statusLabel = dict.projects.statusLabels[meta.statusKey];
              return (
                <article
                  key={slug}
                  id={slug}
                  data-reveal
                  className="grid items-start gap-10 border-t border-hairline-strong pt-10 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="project-visual img-zoom border border-hairline-strong bg-raised">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-3 font-mono text-xs text-ink-muted">
                        <span className="text-accent">{dict.common.figurePrefix} 0{i + 1}</span>
                        <span lang="en" dir="ltr">640 × 360 · SVG</span>
                      </div>
                      <div className="p-3 sm:p-5">
                        <ProjectDiagram
                          slug={slug}
                          label={`${meta.name} — ${plainText(p.categoryLabel)}`}
                        />
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-ink-muted">
                      {dict.projects.labels.category}:{" "}
                      <RichText text={p.categoryLabel} />
                    </p>
                  </div>

                  <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex items-center border px-2.5 py-1 text-xs font-semibold ${categoryBadgeClass[meta.categoryColor]}`}
                      >
                        {statusLabel}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
                        {dict.projects.evidenceBadge}
                      </span>
                    </div>

                    <h3 className="display-md mt-5">{meta.name}</h3>
                    <p className="mt-2 text-base font-medium text-accent">
                      <RichText text={p.tagline} />
                    </p>

                    <dl className="mt-7 border-t border-hairline text-sm">
                      {[
                        { dt: dict.projects.labels.problem, dd: p.problem },
                        { dt: dict.projects.labels.solution, dd: p.solutionOverview },
                        { dt: dict.projects.labels.impact, dd: p.impact },
                      ].map((row) => (
                        <div key={row.dt} className="border-b border-hairline py-4">
                          <dt className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink">
                            {row.dt}
                          </dt>
                          <dd className="mt-2 leading-relaxed text-ink-muted">
                            <RichText text={row.dd} />
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
                        {dict.projects.labels.technologies}
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-2" lang="en" dir="ltr">
                        {meta.technologies.map((t) => (
                          <li
                            key={t}
                            className="border border-hairline bg-raised px-2.5 py-1 font-mono text-xs text-ink"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {p.caveat ? (
                      <div
                        className={`mt-6 border-l-4 p-4 ${
                          slug === "beyond-security"
                            ? "border-warning bg-warning/10"
                            : "border-orbit bg-elevated"
                        }`}
                      >
                        <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink">
                          {dict.projects.labels.caveatTitle}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink">
                          <RichText text={p.caveat} />
                        </p>
                      </div>
                    ) : null}

                    <Link
                      href={href(`/projects/${slug}`)}
                      className="btn-primary mt-7 w-full sm:w-auto"
                    >
                      {dict.common.viewCaseStudy}
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 2 compact hairline dossiers */}
          <div className="mt-20 grid gap-8 lg:grid-cols-2">
            {projectSlugs.slice(2).map((slug, i) => {
              const meta = projectsBySlug.get(slug)!;
              const p = dict.projects.items[slug];
              return (
                <article
                  key={slug}
                  id={slug}
                  data-reveal
                  className="flex flex-col border border-hairline-strong bg-raised"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-5 py-3 font-mono text-xs text-ink-muted">
                    <span className="text-accent">{dict.common.figurePrefix} 0{i + 3}</span>
                    <span>{plainText(p.categoryLabel)}</span>
                  </div>
                  <div className="border-b border-hairline bg-canvas p-4">
                    <ProjectDiagram
                      slug={slug}
                      label={`${meta.name} — ${plainText(p.categoryLabel)}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <span
                      className={`self-start inline-flex items-center border px-2.5 py-1 text-xs font-semibold ${categoryBadgeClass[meta.categoryColor]}`}
                    >
                      {dict.projects.statusLabels[meta.statusKey]}
                    </span>

                    <h3 className="display-md mt-4">{meta.name}</h3>
                    <p className="mt-2 text-sm font-medium text-accent">
                      <RichText text={p.tagline} />
                    </p>

                    <dl className="mt-5 space-y-4 text-sm">
                      <div>
                        <dt className="font-semibold text-ink">{dict.projects.labels.problem}</dt>
                        <dd className="mt-1 leading-relaxed text-ink-muted">
                          <RichText text={p.problem} />
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-ink">{dict.projects.labels.solution}</dt>
                        <dd className="mt-1 leading-relaxed text-ink-muted">
                          <RichText text={p.solutionOverview} />
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-faint">
                        {dict.projects.labels.capabilities}
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                        {p.keyCapabilities.slice(0, 3).map((c, ci) => (
                          <li key={ci} className="flex gap-2">
                            <span aria-hidden="true" className="text-accent">→</span>
                            <span>
                              <RichText text={c} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 border-t border-hairline pt-4 text-sm leading-relaxed text-ink">
                      <strong className="font-semibold">{dict.projects.labels.impact}: </strong>
                      <RichText text={p.impact} />
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5" lang="en" dir="ltr">
                      {meta.technologies.slice(0, 5).map((t) => (
                        <li
                          key={t}
                          className="border border-hairline bg-canvas px-2 py-1 font-mono text-xs text-ink"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <Link
                        href={href(`/projects/${slug}`)}
                        className="btn-secondary arrow-shift w-full sm:w-auto"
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

      {/* 7. INTERCONNECTED 9-STAGE METHODOLOGY — Void */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.process.eyebrow}
            meta={dict.home.sectionMeta.process}
            title={dict.home.process.heading}
            lead={dict.home.process.lead}
            action={{ label: dict.home.process.cta, href: href("/process") }}
          />

          <div
            className="mt-14 border border-hairline-strong bg-raised p-4 sm:p-6 lg:p-8"
            data-reveal
          >
            <LifecycleExplorer
              idPrefix="home-lifecycle"
              labels={{
                stageLabel: dict.home.process.stageLabel,
                objectiveLabel: dict.home.process.objectiveLabel,
                deliverablesLabel: dict.home.process.deliverablesLabel,
                gateLabel: dict.home.process.gateLabel,
                questionLabel: dict.home.process.questionLabel,
                allStagesSummary: dict.home.process.allStagesSummary,
              }}
              stages={stages}
              feedbackReasons={dict.processPage.feedbackReasons}
            />
          </div>

          {/* Explicit feedback loop ledger (text-readable) */}
          <div className="mt-12 border-t border-hairline-strong pt-8" data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-orbit">
              {dict.home.process.feedbackNote}
            </p>
            <ul className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {lifecycleFeedbackLinks.map((link, i) => (
                <li
                  key={link.reasonKey}
                  className="flex gap-4 border-b border-hairline pb-5 text-sm text-ink-muted"
                >
                  <span className="shrink-0 font-mono text-xs text-orbit" lang="en">
                    ↺ 0{i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      <RichText text={stages[link.from].name} />{" → "}
                      <RichText text={stages[link.to].name} />
                    </p>
                    <p className="mt-1.5 leading-relaxed">
                      <RichText text={dict.processPage.feedbackReasons[link.reasonKey]} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. BUSINESS VALUE & GOVERNANCE — Lumen warm-paper interlude (no logo, no switcher) */}
      <section data-surface="lumen" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionHeader
            eyebrow={dict.home.value.eyebrow}
            meta={dict.home.sectionMeta.value}
            title={dict.home.value.heading}
            lead={dict.home.value.lead}
          />

          <div className="mt-14 grid border-y border-hairline-strong sm:grid-cols-2 lg:grid-cols-4" data-reveal>
            {dict.home.value.principles.map((pr, i) => {
              const borders = [
                "border-b sm:border-r lg:border-b-0",
                "border-b lg:border-r",
                "border-b sm:border-b-0 sm:border-r",
                "",
              ][i];
              return (
                <div
                  key={pr.title}
                  className={`border-hairline px-6 py-8 first:pl-0 ${borders}`}
                >
                  <p className="font-mono text-xs font-medium text-accent" lang="en">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{pr.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    <RichText text={pr.body} />
                  </p>
                </div>
              );
            })}
          </div>

          <div
            className="mt-12 grid gap-10 border border-hairline-strong bg-raised p-7 sm:p-10 lg:grid-cols-12"
            data-reveal
          >
            <div className="lg:col-span-4">
              <h3 className="display-md">{dict.home.value.governanceTitle}</h3>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={href("/process")} className="btn-primary">
                  {dict.home.value.ctaProcess}
                </Link>
                <Link href={href("/contact")} className="btn-secondary">
                  {dict.home.value.ctaContact}
                </Link>
              </div>
            </div>
            <ul className="lg:col-span-8">
              {dict.home.value.governancePoints.map((g, i) => (
                <li
                  key={i}
                  className="flex gap-4 border-b border-hairline py-4 text-base leading-relaxed text-ink-muted first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-xs font-semibold text-accent"
                    lang="en"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <RichText text={g} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-surface="void" className="border-b border-hairline bg-void py-16 text-ink sm:py-20">
        <div className="container-page">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" data-reveal-stagger>
            {[
              { n: 8, suffix: "", label: locale === "si" ? "ඉංජිනේරු අංශ" : "Engineering divisions" },
              { n: 9, suffix: "", label: locale === "si" ? "ජීවන චක්‍ර අදියර" : "Lifecycle stages" },
              { n: 4, suffix: "", label: locale === "si" ? "ප්‍රධාන විසඳුම්" : "Solution pathways" },
              { n: 50, suffix: "+", label: locale === "si" ? "මූලික දෘශ්‍ය" : "Original visuals" },
            ].map((s, i) => (
              <div key={s.label} className="border-l border-hairline-strong pl-5" data-reveal="fade">
                <p className={`font-mono text-4xl font-semibold ${i % 2 === 0 ? "text-accent" : "text-red"}`}><CountUp value={s.n} suffix={s.suffix} /></p>
                <p className="mt-2 text-sm text-ink-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8b. VISUAL GALLERY — editorial image band */}
      <section data-surface="lumen" className="border-b border-hairline bg-stone py-20 text-ink sm:py-28">
        <div className="container-page">
          <SectionHeader
            index="08 / VISUALS"
            title={locale === "si" ? "දෘශ්‍ය පර්යාවලෝකනය" : "Visual Perspective"}
            lead={locale === "si" ? "තාක්ෂණය, ව්‍යුහය සහ ඉංජිනේරු චින්තනය නිරූපණය කරන සාමාන්‍ය දෘශ්‍ය තේරීමක් (ගබඩා ඡායාරූප)." : "A curated selection of illustrative stock photographs representing technology, structure, and engineering work."}
          />
          <div className="mt-12 sm:mt-14">
            <PhotoGrid photos={stockPhotos.slice(0, 12)} columns={3} />
          </div>
        </div>
      </section>

      <section data-surface="void" className="border-b border-hairline bg-void py-0 text-ink">
        <div className="grid md:grid-cols-2">
          <div className="relative min-h-[280px] border-b border-hairline md:min-h-[420px] md:border-b-0 md:border-r" data-reveal="fade">
            <img src="/images/stock/01-dimensional-grid.svg" alt="Original dimensional grid visual" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">BEYO.ND / Visual System</p>
              <p className="mt-2 text-2xl font-semibold text-white">{locale==='si' ? 'මාන ගණිතයෙන් නිර්මාණය' : 'Designed in dimensions'}</p>
            </div>
          </div>
          <div className="relative min-h-[280px] md:min-h-[420px]" data-reveal="fade">
            <img src="/images/stock/05-orbital-system.svg" alt="Original orbital system visual" className="absolute inset-0 h-full w-full object-cover opacity-90" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">BEYO.ND / Engineering</p>
              <p className="mt-2 text-2xl font-semibold text-white">{locale==='si' ? 'ව්‍යුහය සහ පැහැදිලිකම' : 'Structure and clarity'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT / COLLABORATION — Void 7-field honest enquiry form */}
      <section data-surface="void" className="section-pad bg-canvas text-ink">
        <div className="container-page">
          <SectionIndex
            label={<RichText text={dict.home.contact.eyebrow} />}
            meta={<RichText text={dict.home.sectionMeta.contact} />}
          />
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5" data-reveal>
              <h2 className="display-lg max-w-xl">{dict.home.contact.heading}</h2>
              <p className="body-lead mt-5 max-w-xl">
                <RichText text={dict.home.contact.lead} />
              </p>

              <h3 className="mt-10 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {dict.home.contact.pointsTitle}
              </h3>
              <ul className="mt-4 border-t border-hairline">
                {dict.home.contact.points.map((pt, i) => (
                  <li
                    key={i}
                    className="flex gap-3 border-b border-hairline py-4 text-base leading-relaxed text-ink-muted sm:py-5"
                  >
                    <span aria-hidden="true" className="text-accent">→</span>
                    <span>
                      <RichText text={pt} />
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-10 max-w-xl text-sm leading-7 text-ink-faint">
                <RichText text={dict.home.contact.privacyNoteBefore} />{" "}
                <Link href={href("/privacy")} className="link-inline">
                  {dict.home.contact.privacyLinkLabel}
                </Link>{" "}
                <RichText text={dict.home.contact.privacyNoteAfter} />
              </p>
            </div>

            <div className="lg:col-span-7" data-reveal>
              <div className="border border-hairline-strong bg-raised p-6 sm:p-9">
                <h3 className="display-md mb-3">{dict.home.contact.formTitle}</h3>
                <p className="mb-7 text-sm leading-relaxed text-ink-muted">
                  <RichText text={dict.form.subtitle} />
                </p>
                <EnquiryForm dict={dict.form} idPrefix={`home-form-${locale}`} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

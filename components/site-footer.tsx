import Link from "next/link";
import { BrandLockup } from "@/components/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { localizeHref } from "@/lib/i18n/paths";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import {
  capabilitySlugs,
  divisionSlugs,
  type CapabilitySlug,
} from "@/lib/data/structure";

export function SiteFooter({
  locale,
  nav,
  common,
  capabilities,
  divisions,
}: {
  locale: Locale;
  nav: Dictionary["nav"];
  common: Pick<
    Dictionary["common"],
    | "languageLabel"
    | "englishShort"
    | "sinhalaFull"
    | "marketsLabel"
    | "marketsValue"
    | "divisionsLabel"
    | "divisionsValue"
  >;
  capabilities: Record<CapabilitySlug, string>;
  divisions: Record<string, string>;
}) {
  const href = (p: string) => localizeHref(p, locale);
  const year = new Date().getFullYear();

  const explore = [
    { label: nav.philosophy, path: "/philosophy" },
    { label: nav.solutions, path: "/solutions" },
    { label: nav.technologies, path: "/technologies" },
    { label: nav.projects, path: "/projects" },
    { label: nav.industries, path: "/industries" },
    { label: nav.process, path: "/process" },
  ];

  const company = [
    { label: nav.about, path: "/about" },
    { label: nav.engineering, path: "/engineering" },
    { label: nav.contact, path: "/contact" },
    { label: nav.privacy, path: "/privacy" },
  ];

  return (
    <footer
      data-surface="void"
      className="border-t border-hairline bg-[#0a0a0a] text-ink"
    >
      <div className="container-page py-16 xl:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href={href("/")}
              className="-ml-3.5 -mt-3.5 inline-flex p-3.5"
            >
              <BrandLockup width={152} alt="BEYO.ND" />
            </Link>
            <p className="mt-6 max-w-md text-sm leading-7 text-ink-muted">
              {nav.footerTagline}
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-hairline pt-6 text-xs">
              <div>
                <dt className="text-ink-faint">{common.marketsLabel}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{common.marketsValue}</dd>
              </div>
              <div>
                <dt className="text-ink-faint">{common.divisionsLabel}</dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">{common.divisionsValue}</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="eyebrow mb-4">{nav.footerExploreTitle}</h2>
              <ul className="space-y-1.5">
                {explore.map((l) => (
                  <li key={l.path}>
                    <Link
                      href={href(l.path)}
                      className="inline-flex min-h-10 items-center text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow mb-4">{nav.footerCompanyTitle}</h2>
              <ul className="space-y-1.5">
                {company.map((l) => (
                  <li key={l.path}>
                    <Link
                      href={href(l.path)}
                      className="inline-flex min-h-10 items-center text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow mb-4">{nav.footerCapabilitiesTitle}</h2>
              <ul className="space-y-1.5">
                {divisionSlugs.slice(0, 6).map((slug) => (
                  <li key={slug}>
                    <Link
                      href={href(`/engineering/${slug}`)}
                      className="inline-flex min-h-10 items-center text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      {divisions[slug]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Capability strip — text index, not cards */}
        <div className="mt-14 border-t border-hairline pt-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-2 text-xs text-ink-muted">
            {capabilitySlugs.map((slug) => (
              <li key={slug}>
                <Link
                  href={href("/solutions")}
                  className="inline-flex min-h-9 items-center border-b border-transparent hover:border-accent hover:text-accent"
                >
                  {capabilities[slug]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-hairline pt-8 text-xs text-ink-faint md:flex-row md:items-end">
          <div className="space-y-3">
            <p>
              © {year} BEYO.ND — {nav.footerRights}
            </p>
            <p className="max-w-2xl leading-relaxed">{nav.footerHonestyNote}</p>
          </div>
          <div className="pt-1 md:pt-0">
            <LanguageSwitcher
              groupLabel={common.languageLabel}
              englishLabel={common.englishShort}
              sinhalaLabel={common.sinhalaFull}
              compact
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

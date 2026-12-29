import type { Metadata } from "next";
import Link from "next/link";
import {
  Barlow_Condensed,
  IBM_Plex_Mono,
  Inter,
  Noto_Sans_Sinhala,
} from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RevealController } from "@/components/motion/reveal-controller";
import { getSiteUrl } from "@/lib/config";
import { assertLocale, isLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";
import {
  capabilitySlugs,
  divisionSlugs,
} from "@/lib/data/structure";
import type { ReactNode } from "react";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600"],
  variable: "--font-sinhala",
  display: "swap",
  preload: false,
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: plainText(dict.meta.homeTitle),
      template: "%s | BEYO.ND",
    },
    description: plainText(dict.meta.defaultDescription),
    applicationName: "BEYO.ND",
    alternates: {
      canonical: localizeHref("/", locale),
      languages: {
        en: "/",
        si: "/si",
        "x-default": "/",
      },
    },
    openGraph: {
      title: plainText(dict.meta.homeTitle),
      description: plainText(dict.meta.defaultDescription),
      url: localizeHref("/", locale),
      siteName: "BEYO.ND",
      type: "website",
      locale: locale === "si" ? "si_LK" : "en_US",
      alternateLocale: locale === "si" ? ["en_US"] : ["si_LK"],
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "BEYO.ND — N-DIMENSIONAL · Software beyond dimensions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: plainText(dict.meta.homeTitle),
      description: plainText(dict.meta.defaultDescription),
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

// Runs before first paint: marks JS availability (hides .no-js-nav) and applies
// explicit stored motion preference. Never redirects based on language.
const headInitScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var m=localStorage.getItem('beyond:motion');if(m==='on'||m==='off'){d.setAttribute('data-motion',m);}}catch(e){document.documentElement.classList.add('js');}})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = assertLocale(raw);
  const dict = getDictionary(locale);
  const siteUrl = getSiteUrl();

  const divisionNames = Object.fromEntries(
    divisionSlugs.map((s) => [s, dict.divisions.items[s].name])
  ) as Record<(typeof divisionSlugs)[number], string>;

  const capabilities = Object.fromEntries(
    capabilitySlugs.map((s) => [s, plainText(dict.capabilitiesCopy.items[s].shortLabel)])
  ) as Record<(typeof capabilitySlugs)[number], string>;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "BEYO.ND",
        alternateName: "Beyond Software Creation",
        url: `${siteUrl}/`,
        description: plainText(dict.meta.defaultDescription),
        logo: `${siteUrl}/brand/beyond-lockup.png`,
        areaServed: ["Sri Lanka", "International"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "BEYO.ND",
        inLanguage: ["en", "si"],
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };

  const noJsLinks = [
    { label: dict.nav.philosophy, path: "/philosophy" },
    { label: dict.nav.engineering, path: "/engineering" },
    { label: dict.nav.solutions, path: "/solutions" },
    { label: dict.nav.technologies, path: "/technologies" },
    { label: dict.nav.projects, path: "/projects" },
    { label: dict.nav.industries, path: "/industries" },
    { label: dict.nav.process, path: "/process" },
    { label: dict.nav.about, path: "/about" },
    { label: dict.nav.contact, path: "/contact" },
    { label: dict.nav.privacy, path: "/privacy" },
    ...divisionSlugs.map((slug) => ({
      label: dict.divisions.items[slug].name,
      path: `/engineering/${slug}`,
    })),
  ];

  return (
    <html
      lang={locale}
      data-motion="auto"
      suppressHydrationWarning
      className={`${inter.variable} ${barlowCondensed.variable} ${plexMono.variable} ${notoSinhala.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          {dict.common.skipToContent}
        </a>

        <SiteHeader
          locale={locale}
          nav={{
            philosophy: dict.nav.philosophy,
            engineering: dict.nav.engineering,
            solutions: dict.nav.solutions,
            industries: dict.nav.industries,
            projects: dict.nav.projects,
            process: dict.nav.process,
            technologies: dict.nav.technologies,
            about: dict.nav.about,
            contact: dict.nav.contact,
            privacy: dict.nav.privacy,
            primaryAria: dict.nav.primaryAria,
            mobilePrimaryAria: dict.nav.mobilePrimaryAria,
            megaDivisionsTitle: dict.nav.megaDivisionsTitle,
            megaExploreTitle: dict.nav.megaExploreTitle,
            megaFeaturedTitle: dict.nav.megaFeaturedTitle,
            megaFeaturedBody: dict.nav.megaFeaturedBody,
            megaFeaturedLink: dict.nav.megaFeaturedLink,
            mobileGroupPages: dict.nav.mobileGroupPages,
            mobileGroupDivisions: dict.nav.mobileGroupDivisions,
            mobileGroupMore: dict.nav.mobileGroupMore,
          }}
          common={{
            languageLabel: dict.common.languageLabel,
            englishShort: dict.common.englishShort,
            englishFull: dict.common.englishFull,
            sinhalaFull: dict.common.sinhalaFull,
            motionToggleAriaOn: dict.common.motionToggleAriaOn,
            motionToggleAriaOff: dict.common.motionToggleAriaOff,
            openMenuAria: dict.common.openMenuAria,
            closeMenuAria: dict.common.closeMenuAria,
            mobileMenuTitle: dict.common.mobileMenuTitle,
            mobileMenuDescription: dict.common.mobileMenuDescription,
            engineeringMenuAria: dict.common.engineeringMenuAria,
            primaryCta: dict.common.primaryCta,
          }}
          divisions={divisionSlugs.map((slug) => ({
            slug,
            name: divisionNames[slug],
          }))}
        />

        {/* Progressive enhancement: React streams async segments in <div hidden id="S:*"> and reveals them
            via inline script. Without JS, reveal them in pure CSS so every word is visible and readable. */}
        <noscript>
          <style>{'div[hidden][id^="S:"] { display: block !important; }'}</style>
        </noscript>
        <main id="main" tabIndex={-1} className="pt-[68px] xl:pt-[120px]" data-surface="void">
          {/* No-JS navigation fallback — hidden immediately by html.js when JS runs */}
          <nav
            aria-label={dict.nav.noJsNavLabel}
            className="no-js-nav border-b border-hairline bg-raised py-4 text-ink"
          >
            <div className="container-page">
              <p className="eyebrow mb-2">
                {dict.nav.noJsNavLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {noJsLinks.map((l) => (
                  <li key={l.path}>
                    <Link
                      href={localizeHref(l.path, locale)}
                      className="inline-flex min-h-9 items-center underline-offset-4 hover:underline"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href={locale === "en" ? "/si" : "/"}
                    hrefLang={locale === "en" ? "si" : "en"}
                    lang={locale === "en" ? "si" : "en"}
                    className="inline-flex min-h-9 items-center font-semibold text-accent underline underline-offset-4"
                  >
                    {locale === "en" ? "සිංහල" : "English"}
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          {children}
        </main>

        <SiteFooter
          locale={locale}
          nav={dict.nav}
          common={{
            languageLabel: dict.common.languageLabel,
            englishShort: dict.common.englishShort,
            sinhalaFull: dict.common.sinhalaFull,
            marketsLabel: dict.common.marketsLabel,
            marketsValue: dict.common.marketsValue,
            divisionsLabel: dict.common.divisionsLabel,
            divisionsValue: dict.common.divisionsValue,
          }}
          capabilities={capabilities}
          divisions={divisionNames}
        />

        <RevealController />
      </body>
    </html>
  );
}

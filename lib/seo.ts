import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/config";
import type { Locale } from "@/lib/i18n/config";
import { localizeHref } from "@/lib/i18n/paths";
import { plainText } from "@/lib/i18n/text";

export function clampMetaDescription(input: string, max = 168): string {
  const clean = plainText(input).replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : max)}…`;
}

/**
 * Builds consistent localized metadata with self-canonical URL and reciprocal
 * hreflang (`en`, `si`, `x-default` -> unprefixed English). Never uses beyond.lk.
 */
export function buildPageMetadata(options: {
  locale: Locale;
  path: string; // locale-neutral path such as "/" or "/engineering"
  title: string; // complete <title> (callers pass final string or absolute)
  description: string;
  absoluteTitle?: boolean;
}): Metadata {
  const { locale, path, title, description, absoluteTitle } = options;
  const siteUrl = getSiteUrl();
  const enHref = localizeHref(path, "en");
  const siHref = localizeHref(path, "si");
  const canonicalHref = locale === "si" ? siHref : enHref;
  const safeDescription = clampMetaDescription(description);

  return {
    metadataBase: new URL(siteUrl),
    title: absoluteTitle ? { absolute: title } : title,
    description: safeDescription,
    alternates: {
      canonical: canonicalHref,
      languages: {
        en: enHref,
        si: siHref,
        "x-default": enHref,
      },
    },
    openGraph: {
      title: absoluteTitle ? title : `${title} | BEYO.ND`,
      description: safeDescription,
      url: canonicalHref,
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
      title: absoluteTitle ? title : `${title} | BEYO.ND`,
      description: safeDescription,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

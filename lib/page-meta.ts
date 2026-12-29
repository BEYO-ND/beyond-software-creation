import type { Metadata } from "next";
import { assertLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { buildPageMetadata, clampMetaDescription } from "@/lib/seo";
import { plainText } from "@/lib/i18n/text";
import type { Dictionary } from "@/lib/i18n/types";

export { clampMetaDescription };

type StaticPageKey = keyof Dictionary["meta"]["pages"];

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  return assertLocale(locale);
}

export function staticPageMetadata(
  locale: Locale,
  key: StaticPageKey,
  path: string
): Metadata {
  const dict = getDictionary(locale);
  const entry = dict.meta.pages[key];
  return buildPageMetadata({
    locale,
    path,
    title: plainText(entry.title),
    description: clampMetaDescription(entry.description),
  });
}

import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";
import { allRoutePaths } from "@/lib/data/structure";
import { localizeHref } from "@/lib/i18n/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const path of allRoutePaths()) {
    const en = `${siteUrl}${localizeHref(path, "en")}`;
    const si = `${siteUrl}${localizeHref(path, "si")}`;
    const languages = { en, si, "x-default": en };
    entries.push({ url: en, alternates: { languages } });
    entries.push({ url: si, alternates: { languages } });
  }

  return entries;
}

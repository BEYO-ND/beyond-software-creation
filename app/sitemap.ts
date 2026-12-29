import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/config";
import { allRoutePaths } from "@/lib/data/structure";
import { localizeHref } from "@/lib/i18n/paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return allRoutePaths().map((path) => {
    const en = `${siteUrl}${localizeHref(path, "en")}`;
    const si = `${siteUrl}${localizeHref(path, "si")}`;
    return {
      url: en,
      alternates: {
        languages: {
          en,
          si,
          "x-default": en,
        },
      },
    };
  });
}

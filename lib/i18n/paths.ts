import { defaultLocale, isLocale, type Locale } from "./config";

/** Locale prefix for URLs: English is unprefixed, Sinhala uses /si. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/**
 * Strips /en or /si prefix from a pathname and returns the resolved locale
 * (defaulting to English) and the locale-neutral path (always starting with `/`).
 */
export function stripLocale(input: string): {
  locale: Locale;
  pathname: string;
} {
  const raw = (input || "/").split("?")[0].split("#")[0] || "/";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const firstSegment = withSlash.split("/")[1];
  if (isLocale(firstSegment)) {
    const rest = withSlash.slice(firstSegment.length + 1);
    return {
      locale: firstSegment,
      pathname: rest.length > 0 ? rest : "/",
    };
  }
  return { locale: defaultLocale, pathname: withSlash };
}

function isExternalOrSpecial(href: string): boolean {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#") ||
    href.startsWith("/api/") ||
    href.startsWith("//")
  );
}

/**
 * Produces a locale-correct URL path for internal links:
 * - localizeHref("/", "en") -> "/"
 * - localizeHref("/", "si") -> "/si"
 * - localizeHref("/engineering/x", "si") -> "/si/engineering/x"
 * Preserves query strings and hash fragments. Leaves external, hash-only and
 * API URLs untouched.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href || isExternalOrSpecial(href)) return href;
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const qIndex = withoutHash.indexOf("?");
  const query = qIndex >= 0 ? withoutHash.slice(qIndex) : "";
  const pathOnly = qIndex >= 0 ? withoutHash.slice(0, qIndex) : withoutHash;

  const { pathname } = stripLocale(pathOnly);
  const base = localePrefix(locale);
  const normalized = pathname === "/" ? "" : pathname;
  const result = `${base}${normalized}` || "/";
  return `${result}${query}${hash}`;
}

export function switchLocalePath(currentPathname: string, target: Locale): string {
  return localizeHref(currentPathname, target);
}

/** Every public route path (locale-neutral English path) for sitemap & SEO. */
export const staticRoutePaths = [
  "/",
  "/philosophy",
  "/about",
  "/engineering",
  "/solutions",
  "/technologies",
  "/projects",
  "/industries",
  "/process",
  "/contact",
  "/privacy",
] as const;

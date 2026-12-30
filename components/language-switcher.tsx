"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stripLocale, switchLocalePath } from "@/lib/i18n/paths";
import type { Locale } from "@/lib/i18n/config";

/**
 * Locale switcher — plain <Link> elements so it works 100% with JavaScript disabled.
 * Clicking records explicit preference in localStorage + functional cookie, but we
 * NEVER auto-redirect a visitor away from the URL they explicitly opened.
 */
export function LanguageSwitcher({
  groupLabel,
  englishLabel = "EN",
  sinhalaLabel = "සිංහල",
  compact = false,
}: {
  groupLabel: string;
  englishLabel?: string;
  sinhalaLabel?: string;
  compact?: boolean;
}) {
  const pathname = usePathname() || "/";
  const { locale } = stripLocale(pathname);

  function remember(target: Locale) {
    try {
      localStorage.setItem("beyond:lang", target);
    } catch {
      // Ignore storage errors.
    }
    try {
      document.cookie = `beyond_locale=${target}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } catch {
      // Ignore cookie errors.
    }
  }

  const itemClass = (active: boolean) =>
    `inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 text-xs font-semibold transition-colors duration-150 ${
      compact ? "" : "px-3 text-sm"
    } ${
      active
        ? "bg-elevated text-ink"
        : "text-ink-muted hover:text-accent"
    }`;

  return (
    <nav
      aria-label={groupLabel}
      className="inline-flex items-center border border-hairline bg-transparent"
    >
      <Link
        href={switchLocalePath(pathname, "en")}
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "true" : undefined}
        onClick={() => remember("en")}
        className={itemClass(locale === "en")}
      >
        {englishLabel}
      </Link>
      <span aria-hidden="true" className="h-4 w-px bg-hairline-strong" />
      <Link
        href={switchLocalePath(pathname, "si")}
        hrefLang="si"
        lang="si"
        aria-current={locale === "si" ? "true" : undefined}
        onClick={() => remember("si")}
        className={`${itemClass(locale === "si")} ${locale !== "si" ? "font-normal" : ""}`}
      >
        {sinhalaLabel}
      </Link>
    </nav>
  );
}

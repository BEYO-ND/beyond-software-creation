/**
 * Site-wide configuration.
 *
 * `beyond.lk` belongs to an unrelated live WooCommerce shop and must NEVER
 * appear in canonical URLs, metadataBase, sitemap, robots or JSON-LD.
 */
export function getSiteUrl(
  raw: string | undefined = process.env.NEXT_PUBLIC_SITE_URL
): string {
  const fallback = "http://localhost:3000";
  if (!raw || typeof raw !== "string") return fallback;
  const trimmed = raw.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return fallback;
    }
    if (
      parsed.hostname === "beyond.lk" ||
      parsed.hostname.endsWith(".beyond.lk")
    ) {
      return fallback;
    }
    return parsed.origin + (parsed.pathname === "/" ? "" : parsed.pathname);
  } catch {
    return fallback;
  }
}

export const locales = ["en", "si"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "si";
}

export function assertLocale(value: string): Locale {
  return isLocale(value) ? value : defaultLocale;
}

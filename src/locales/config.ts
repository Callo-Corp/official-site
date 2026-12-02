export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function detectLocale(pathname: string, languages: readonly string[]) {
  const candidates = [
    ...pathname.split("/").filter(Boolean),
    ...languages.map((language) => language.split("-")[0]),
  ];

  return candidates.find(isLocale) ?? defaultLocale;
}

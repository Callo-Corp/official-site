export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export const languageTags: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
};

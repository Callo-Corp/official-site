import type { Locale } from "@/locales/config";

import en from "./en";
import pt from "./pt";
import type { Audience, LegalDocument, LegalSection } from "./types";

const content = { en, pt };

export function getLegalDocument(
  locale: Locale,
  document: LegalDocument,
  audience: Audience,
): { intro: string; sections: LegalSection[] } {
  const { intro, before, byAudience, after } = content[locale][document];

  return {
    intro,
    sections: [...before, ...byAudience[audience], ...after],
  };
}

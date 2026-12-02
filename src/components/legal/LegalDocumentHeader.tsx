import { LEGAL_UPDATED_AT } from "@/constants";
import { audienceStyles } from "@/legal/audienceStyles";
import { getLegalDocument } from "@/legal/documents";
import type { Audience, LegalDocument } from "@/legal/types";
import type { Locale } from "@/locales/config";
import { getScopedI18n } from "@/locales/server";

interface LegalDocumentHeaderProps {
  locale: Locale;
  audience: Audience;
  document: LegalDocument;
}

export default async function LegalDocumentHeader({
  locale,
  audience,
  document,
}: LegalDocumentHeaderProps) {
  const t = await getScopedI18n("legal");
  const { intro } = getLegalDocument(locale, document, audience);
  const styles = audienceStyles[audience];
  const updatedAt = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(LEGAL_UPDATED_AT));

  return (
    <header className="flex flex-col gap-5 border-b border-line pb-10">
      <span
        className={`text-sm font-semibold tracking-widest uppercase ${styles.text}`}
      >
        {t(`audiences.${audience}.name`)}
      </span>
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
        {t(`documents.${document}`)}
      </h1>
      <p className="text-sm text-muted">
        <time dateTime={LEGAL_UPDATED_AT}>
          {t("updated", { date: updatedAt })}
        </time>
      </p>
      <p className="max-w-3xl text-lg leading-8 text-text/85">{intro}</p>
    </header>
  );
}

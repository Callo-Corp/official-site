import type { Metadata } from "next";
import { notFound } from "next/navigation";

import LegalDocumentHeader from "@/components/legal/LegalDocumentHeader";
import LegalDocumentSections from "@/components/legal/LegalDocumentSections";
import { getLegalDocument } from "@/legal/documents";
import {
  audiences,
  isAudience,
  isLegalDocument,
  legalDocuments,
} from "@/legal/types";
import { isLocale } from "@/locales/config";
import { getScopedI18n, setStaticParamsLocale } from "@/locales/server";
import { buildPageMetadata } from "@/seo/metadata";

export function generateStaticParams() {
  return audiences.flatMap((audience) =>
    legalDocuments.map((document) => ({ audience, document })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/[audience]/[document]/embed">): Promise<Metadata> {
  const { locale, audience, document } = await params;

  if (
    !isLocale(locale) ||
    !isAudience(audience) ||
    !isLegalDocument(document)
  ) {
    return {};
  }

  setStaticParamsLocale(locale);
  const t = await getScopedI18n("legal");
  const tMetadata = await getScopedI18n("metadata");

  return {
    ...buildPageMetadata({
      locale,
      path: `/legal/${audience}/${document}`,
      imageAlt: tMetadata("imageAlt"),
      title: tMetadata("legalDocument", {
        document: t(`documents.${document}`),
        audience: t(`audiences.${audience}.name`),
      }),
      description: getLegalDocument(locale, document, audience).intro,
    }),
    robots: { index: false, follow: false },
  };
}

export default async function LegalDocumentEmbedPage({
  params,
}: PageProps<"/[locale]/legal/[audience]/[document]/embed">) {
  const { locale, audience, document } = await params;

  if (
    !isLocale(locale) ||
    !isAudience(audience) ||
    !isLegalDocument(document)
  ) {
    notFound();
  }

  setStaticParamsLocale(locale);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-8 pb-12 sm:px-8">
      <LegalDocumentHeader
        locale={locale}
        audience={audience}
        document={document}
      />

      <article className="mt-12 flex flex-col gap-12">
        <LegalDocumentSections
          locale={locale}
          audience={audience}
          document={document}
        />
      </article>
    </main>
  );
}

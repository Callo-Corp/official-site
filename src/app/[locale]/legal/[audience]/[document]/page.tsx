import { LuArrowUpRight, LuChevronLeft } from "react-icons/lu";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import JsonLd from "@/components/seo/JsonLd";
import { LEGAL_UPDATED_AT, SITE_URL } from "@/constants";
import { audienceStyles } from "@/legal/audienceStyles";
import { getLegalDocument } from "@/legal/documents";
import {
  audiences,
  isAudience,
  isLegalDocument,
  legalDocuments,
} from "@/legal/types";
import { isLocale, languageTags } from "@/locales/config";
import { getScopedI18n, setStaticParamsLocale } from "@/locales/server";
import { buildPageMetadata } from "@/seo/metadata";

export function generateStaticParams() {
  return audiences.flatMap((audience) =>
    legalDocuments.map((document) => ({ audience, document })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal/[audience]/[document]">): Promise<Metadata> {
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

  return buildPageMetadata({
    locale,
    path: `/legal/${audience}/${document}`,
    imageAlt: tMetadata("imageAlt"),
    title: tMetadata("legalDocument", {
      document: t(`documents.${document}`),
      audience: t(`audiences.${audience}.name`),
    }),
    description: getLegalDocument(locale, document, audience).intro,
  });
}

export default async function LegalDocumentPage({
  params,
}: PageProps<"/[locale]/legal/[audience]/[document]">) {
  const { locale, audience, document } = await params;

  if (
    !isLocale(locale) ||
    !isAudience(audience) ||
    !isLegalDocument(document)
  ) {
    notFound();
  }

  setStaticParamsLocale(locale);

  const t = await getScopedI18n("legal");
  const tNav = await getScopedI18n("nav");
  const tMetadata = await getScopedI18n("metadata");
  const { intro, sections } = getLegalDocument(locale, document, audience);
  const styles = audienceStyles[audience];
  const updatedAt = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(LEGAL_UPDATED_AT));

  const pageUrl = `${SITE_URL}/${locale}/legal/${audience}/${document}/`;

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-24 sm:px-8 lg:pt-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": pageUrl,
              url: pageUrl,
              name: tMetadata("legalDocument", {
                document: t(`documents.${document}`),
                audience: t(`audiences.${audience}.name`),
              }),
              description: intro,
              inLanguage: languageTags[locale],
              dateModified: LEGAL_UPDATED_AT,
              isPartOf: { "@id": `${SITE_URL}/#website` },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: tNav("home"),
                  item: `${SITE_URL}/${locale}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: tNav("legal"),
                  item: `${SITE_URL}/${locale}/legal/`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: t(`documents.${document}`),
                  item: pageUrl,
                },
              ],
            },
          ],
        }}
      />
      <Link
        href={`/${locale}/legal`}
        className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-text"
      >
        <LuChevronLeft className="size-4" />
        {t("back")}
      </Link>

      <nav className="-mx-5 mt-8 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        {audiences.map((option) => (
          <Link
            key={option}
            href={`/${locale}/legal/${option}/${document}`}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              option === audience
                ? `border-transparent ${audienceStyles[option].background} ${audienceStyles[option].text}`
                : "border-line text-muted hover:text-text"
            }`}
          >
            {t(`audiences.${option}.name`)}
          </Link>
        ))}
      </nav>

      <header className="mt-8 flex flex-col gap-5 border-b border-line pb-10">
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

      <div className="mt-12 grid gap-12 lg:grid-cols-[16rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
          <details className="group rounded-2xl border border-line bg-surface p-5 lg:hidden">
            <summary className="cursor-pointer font-semibold">
              {t("contents")}
            </summary>
            <ol className="mt-4 flex flex-col gap-2 text-sm">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <Link
                    href={`#section-${index + 1}`}
                    className="text-muted hover:text-text"
                  >
                    {index + 1}. {section.heading}
                  </Link>
                </li>
              ))}
            </ol>
          </details>
          <div className="hidden lg:block">
            <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">
              {t("contents")}
            </h2>
            <ol className="mt-4 flex flex-col gap-1 border-l border-line text-sm">
              {sections.map((section, index) => (
                <li key={section.heading}>
                  <Link
                    href={`#section-${index + 1}`}
                    className="-ml-px block border-l border-transparent py-1.5 pl-4 text-muted transition-colors hover:border-accent hover:text-text"
                  >
                    {section.heading}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="flex max-w-3xl flex-col gap-12">
          {sections.map((section, index) => (
            <section
              key={section.heading}
              id={`section-${index + 1}`}
              className="scroll-mt-24"
            >
              <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-tight">
                <span className={`text-base ${styles.text}`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.heading}
              </h2>
              <div className="mt-4 flex flex-col gap-4 leading-8 text-text/80">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              {section.references && (
                <div className="mt-5 rounded-2xl border border-line bg-surface p-5">
                  <h3 className="text-xs font-semibold tracking-widest text-muted uppercase">
                    {t("references")}
                  </h3>
                  <ul className="mt-3 flex flex-col gap-2">
                    {section.references.map((reference) => (
                      <li key={reference.href}>
                        <Link
                          href={reference.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                        >
                          {reference.label}
                          <LuArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

          <div className="rounded-3xl border border-line bg-surface p-7">
            <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">
              {t("otherDocuments")}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {legalDocuments
                .filter((option) => option !== document)
                .map((option) => (
                  <Link
                    key={option}
                    href={`/${locale}/legal/${audience}/${option}`}
                    className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-muted"
                  >
                    {t(`documents.${option}`)} ·{" "}
                    {t(`audiences.${audience}.name`)}
                  </Link>
                ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

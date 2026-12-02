import { LuArrowUpRight } from "react-icons/lu";
import Link from "next/link";

import { audienceStyles } from "@/legal/audienceStyles";
import { getLegalDocument } from "@/legal/documents";
import type { Audience, LegalDocument } from "@/legal/types";
import type { Locale } from "@/locales/config";
import { getScopedI18n } from "@/locales/server";

interface LegalDocumentSectionsProps {
  locale: Locale;
  audience: Audience;
  document: LegalDocument;
}

export default async function LegalDocumentSections({
  locale,
  audience,
  document,
}: LegalDocumentSectionsProps) {
  const t = await getScopedI18n("legal");
  const { sections } = getLegalDocument(locale, document, audience);
  const styles = audienceStyles[audience];

  return sections.map((section, index) => (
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
  ));
}

import {
  LuArrowUpRight,
  LuCar,
  LuUser,
  LuUtensils,
  LuWrench,
} from "react-icons/lu";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/constants";
import { audienceStyles } from "@/legal/audienceStyles";
import { type Audience, audiences, legalDocuments } from "@/legal/types";
import { isLocale } from "@/locales/config";
import { getScopedI18n, setStaticParamsLocale } from "@/locales/server";
import { buildPageMetadata } from "@/seo/metadata";

const audienceIcons: Record<Audience, typeof LuUser> = {
  customer: LuUser,
  driver: LuCar,
  fooder: LuUtensils,
  servicer: LuWrench,
};

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/legal">): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  setStaticParamsLocale(locale);
  const t = await getScopedI18n("metadata.legal");
  const tImage = await getScopedI18n("metadata");

  return buildPageMetadata({
    locale,
    path: "/legal",
    imageAlt: tImage("imageAlt"),
    title: t("title"),
    description: t("description"),
  });
}

export default async function Legal({ params }: PageProps<"/[locale]/legal">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setStaticParamsLocale(locale);

  const t = await getScopedI18n("legal");
  const tNav = await getScopedI18n("nav");

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-20 pb-24 sm:px-8 lg:pt-28">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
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
              ],
            },
          ],
        }}
      />
      <div className="flex max-w-2xl flex-col gap-5">
        <span className="text-sm font-semibold tracking-widest text-accent uppercase">
          {t("hub.eyebrow")}
        </span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
          {t("hub.title")}
        </h1>
        <p className="text-lg leading-8 text-muted">{t("hub.subtitle")}</p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {audiences.map((audience, index) => {
          const Icon = audienceIcons[audience];
          const styles = audienceStyles[audience];

          return (
            <Reveal key={audience} delay={index * 0.08}>
              <article className="relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-7 sm:p-8">
                <div
                  aria-hidden="true"
                  className={`absolute -top-20 -right-20 size-44 rounded-full opacity-20 blur-3xl ${styles.glow}`}
                />
                <div className="relative flex items-center gap-4">
                  <span
                    className={`flex size-12 items-center justify-center rounded-2xl ${styles.background} ${styles.text}`}
                  >
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-bold">
                      {t(`audiences.${audience}.name`)}
                    </h2>
                    <p className="text-sm text-muted">
                      {t(`audiences.${audience}.description`)}
                    </p>
                  </div>
                </div>
                <div className="relative mt-7 flex flex-col gap-2">
                  {legalDocuments.map((document) => (
                    <Link
                      key={document}
                      href={`/${locale}/legal/${audience}/${document}`}
                      className={`group flex items-center justify-between rounded-2xl border border-line bg-background/60 px-5 py-4 font-medium transition-colors ${styles.border}`}
                    >
                      {t(`documents.${document}`)}
                      <LuArrowUpRight className="size-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" />
                    </Link>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

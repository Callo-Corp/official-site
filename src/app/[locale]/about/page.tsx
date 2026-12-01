import {
  LuArrowRight,
  LuEye,
  LuScale,
  LuShieldCheck,
  LuSparkles,
} from "react-icons/lu";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Logo from "@/components/brand/Logo";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL } from "@/constants";
import { isLocale, languageTags } from "@/locales/config";
import { getScopedI18n, setStaticParamsLocale } from "@/locales/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  setStaticParamsLocale(locale);
  const t = await getScopedI18n("metadata.about");
  const tImage = await getScopedI18n("metadata");

  return buildPageMetadata({
    locale,
    path: "/about",
    imageAlt: tImage("imageAlt"),
    title: t("title"),
    description: t("description"),
  });
}

export default async function About({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setStaticParamsLocale(locale);

  const t = await getScopedI18n("about");
  const tNav = await getScopedI18n("nav");
  const tMetadata = await getScopedI18n("metadata.about");

  const numbers = [
    { value: "3", label: t("numbers.products") },
    { value: "1", label: t("numbers.accounts") },
    { value: "BR", label: t("numbers.country") },
  ];

  const values = [
    { icon: LuEye, title: t("values.v1.title"), text: t("values.v1.text") },
    {
      icon: LuShieldCheck,
      title: t("values.v2.title"),
      text: t("values.v2.text"),
    },
    { icon: LuScale, title: t("values.v3.title"), text: t("values.v3.text") },
    {
      icon: LuSparkles,
      title: t("values.v4.title"),
      text: t("values.v4.text"),
    },
  ];

  const roadmap = [
    {
      label: t("roadmap.phase1.label"),
      title: t("roadmap.phase1.title"),
      text: t("roadmap.phase1.text"),
      dotClassName: "bg-ride",
      labelClassName: "bg-ride-tint text-ride",
    },
    {
      label: t("roadmap.phase2.label"),
      title: t("roadmap.phase2.title"),
      text: t("roadmap.phase2.text"),
      dotClassName: "bg-food",
      labelClassName: "bg-food-tint text-food",
    },
    {
      label: t("roadmap.phase3.label"),
      title: t("roadmap.phase3.title"),
      text: t("roadmap.phase3.text"),
      dotClassName: "bg-services",
      labelClassName: "bg-services-tint text-services",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": `${SITE_URL}/${locale}/about/`,
              url: `${SITE_URL}/${locale}/about/`,
              name: tMetadata("title"),
              description: tMetadata("description"),
              inLanguage: languageTags[locale],
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#organization` },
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
                  name: tNav("about"),
                  item: `${SITE_URL}/${locale}/about/`,
                },
              ],
            },
          ],
        }}
      />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-48 -right-48 size-[36rem] opacity-10"
        >
          <Logo className="size-full" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 sm:px-8 lg:pt-28">
          <div className="flex max-w-3xl flex-col gap-6">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("hero.eyebrow")}
            </span>
            <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight sm:text-7xl">
              {t("hero.title")}
            </h1>
            <p className="max-w-2xl text-xl leading-9 text-muted">
              {t("hero.subtitle")}
            </p>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {numbers.map((number, index) => (
              <Reveal key={number.label} delay={index * 0.1}>
                <div className="flex flex-col gap-1 rounded-3xl border border-line bg-surface p-7">
                  <span className="font-display text-6xl font-extrabold text-accent">
                    {number.value}
                  </span>
                  <span className="text-muted">{number.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("story.title")}
            </h2>
          </Reveal>
          <div className="flex flex-col gap-6 text-lg leading-8 text-text/85">
            <Reveal>
              <p className="text-2xl leading-10 text-text">{t("story.p1")}</p>
            </Reveal>
            <Reveal>
              <p>{t("story.p2")}</p>
            </Reveal>
            <Reveal>
              <p>{t("story.p3")}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("values.title")}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <div className="flex h-full flex-col gap-4 rounded-3xl border border-line bg-background p-7">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-tint text-accent">
                    <value.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold">
                    {value.title}
                  </h3>
                  <p className="leading-7 text-muted">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex max-w-2xl flex-col gap-4">
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("roadmap.title")}
            </h2>
            <p className="text-lg leading-8 text-muted">
              {t("roadmap.subtitle")}
            </p>
          </Reveal>

          <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-ride via-food to-services md:top-[7px] md:right-0 md:bottom-auto md:left-0 md:h-px md:w-auto md:bg-gradient-to-r"
            />
            {roadmap.map((phase, index) => (
              <Reveal key={phase.title} delay={index * 0.12}>
                <li className="relative flex flex-col gap-3 pl-10 md:pt-10 md:pl-0">
                  <span
                    className={`absolute top-0 left-0 size-[15px] rounded-full ring-4 ring-background ${phase.dotClassName}`}
                  />
                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold tracking-wider uppercase ${phase.labelClassName}`}
                  >
                    {phase.label}
                  </span>
                  <h3 className="font-display text-2xl font-bold">
                    {phase.title}
                  </h3>
                  <p className="leading-7 text-muted">{phase.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line bg-surface p-8 sm:flex-row sm:items-center sm:p-12">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {t("cta.title")}
          </h2>
          <Link
            href={`/${locale}/legal`}
            className="group inline-flex h-14 shrink-0 items-center gap-2 rounded-[18px] bg-accent px-7 font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
          >
            {t("cta.button")}
            <LuArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}

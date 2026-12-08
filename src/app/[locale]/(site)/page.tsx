import { FaPix } from "react-icons/fa6";
import {
  LuArrowRight,
  LuBanknote,
  LuCar,
  LuCreditCard,
  LuFileCheck,
  LuMapPin,
  LuMessageSquareWarning,
  LuStar,
  LuUserRound,
  LuUtensils,
  LuWrench,
} from "react-icons/lu";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PhoneMockup from "@/components/home/PhoneMockup";
import VideoPlayer from "@/components/home/VideoPlayer";
import Reveal from "@/components/motion/Reveal";
import { BASE_PATH } from "@/constants";
import { isLocale } from "@/locales/config";
import { getScopedI18n, setStaticParamsLocale } from "@/locales/server";
import { buildPageMetadata } from "@/seo/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  setStaticParamsLocale(locale);
  const t = await getScopedI18n("metadata");

  return buildPageMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
    isHome: true,
    imageAlt: t("imageAlt"),
  });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setStaticParamsLocale(locale);

  const t = await getScopedI18n("home");

  const products = [
    {
      icon: LuCar,
      title: t("products.ride.title"),
      text: t("products.ride.text"),
      iconClassName: "bg-ride-tint text-ride",
      glowClassName: "bg-ride",
    },
    {
      icon: LuUtensils,
      title: t("products.food.title"),
      text: t("products.food.text"),
      iconClassName: "bg-food-tint text-food",
      glowClassName: "bg-food",
    },
    {
      icon: LuWrench,
      title: t("products.services.title"),
      text: t("products.services.text"),
      iconClassName: "bg-services-tint text-services",
      glowClassName: "bg-services",
    },
  ];

  const ads = [
    {
      icon: LuUserRound,
      name: "customer",
      title: t("videos.customer.title"),
      text: t("videos.customer.text"),
      label: t("videos.customer.label"),
      iconClassName: "bg-ride-tint text-ride",
    },
    {
      icon: LuCar,
      name: "driver",
      title: t("videos.driver.title"),
      text: t("videos.driver.text"),
      label: t("videos.driver.label"),
      iconClassName: "bg-services-tint text-services",
    },
  ];

  const steps = [
    { title: t("steps.s1Title"), text: t("steps.s1Text") },
    { title: t("steps.s2Title"), text: t("steps.s2Text") },
    { title: t("steps.s3Title"), text: t("steps.s3Text") },
  ];

  const partners = [
    {
      icon: LuCar,
      title: t("partners.driver.title"),
      text: t("partners.driver.text"),
      href: `/${locale}/legal/driver/terms`,
      className: "text-ride",
    },
    {
      icon: LuUtensils,
      title: t("partners.fooder.title"),
      text: t("partners.fooder.text"),
      href: `/${locale}/legal/fooder/terms`,
      className: "text-food",
    },
    {
      icon: LuWrench,
      title: t("partners.servicer.title"),
      text: t("partners.servicer.text"),
      href: `/${locale}/legal/servicer/terms`,
      className: "text-services",
    },
  ];

  const safety = [
    {
      icon: LuFileCheck,
      title: t("safety.documents.title"),
      text: t("safety.documents.text"),
    },
    {
      icon: LuMapPin,
      title: t("safety.location.title"),
      text: t("safety.location.text"),
    },
    {
      icon: LuStar,
      title: t("safety.ratings.title"),
      text: t("safety.ratings.text"),
    },
    {
      icon: LuMessageSquareWarning,
      title: t("safety.support.title"),
      text: t("safety.support.text"),
    },
  ];

  const payments = [
    {
      icon: LuCreditCard,
      title: t("payments.card.title"),
      text: t("payments.card.text"),
    },
    {
      icon: FaPix,
      title: t("payments.pix.title"),
      text: t("payments.pix.text"),
    },
    {
      icon: LuBanknote,
      title: t("payments.cash.title"),
      text: t("payments.cash.text"),
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -top-40 -left-32 size-[32rem] rounded-full bg-ride/20 blur-3xl" />
          <div className="absolute top-20 -right-40 size-[28rem] rounded-full bg-food/15 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 size-[30rem] rounded-full bg-services/15 blur-3xl" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
        </div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 pt-16 pb-24 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:pt-24 lg:pb-32">
          <div className="flex flex-col items-start gap-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-tint px-4 py-1.5 text-sm font-medium text-accent">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {t("hero.badge")}
            </span>
            <h1 className="font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              {t("hero.titleStart")}{" "}
              <span className="bg-gradient-to-r from-ride via-food to-services bg-clip-text text-transparent">
                {t("hero.titleEnd")}
              </span>
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted">
              {t("hero.subtitle")}
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="#products"
                className="group inline-flex h-14 items-center justify-center gap-2 rounded-[18px] bg-accent px-7 font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
              >
                {t("hero.primary")}
                <LuArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#partners"
                className="inline-flex h-14 items-center justify-center rounded-[18px] border border-line bg-surface/60 px-7 font-semibold transition-colors hover:border-muted"
              >
                {t("hero.secondary")}
              </Link>
            </div>
          </div>

          <PhoneMockup />
        </div>
      </section>

      <section id="videos" className="scroll-mt-20 overflow-hidden pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("videos.eyebrow")}
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {t("videos.title")}
            </h2>
            <p className="text-lg leading-8 text-muted">
              {t("videos.subtitle")}
            </p>
          </Reveal>

          <Reveal className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-ride/25 via-food/20 to-services/25 blur-3xl"
            />
            <VideoPlayer
              src={`${BASE_PATH}/videos/callo-overview-desktop-${locale}.mp4`}
              poster={`${BASE_PATH}/videos/callo-overview-desktop-${locale}.webp`}
              label={t("videos.overview.label")}
              className="hidden aspect-video md:block"
            />
            <VideoPlayer
              src={`${BASE_PATH}/videos/callo-overview-mobile-${locale}.mp4`}
              poster={`${BASE_PATH}/videos/callo-overview-mobile-${locale}.webp`}
              label={t("videos.overview.label")}
              className="mx-auto aspect-[9/16] max-w-sm md:hidden"
            />
          </Reveal>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {ads.map((ad, index) => (
              <Reveal key={ad.name} delay={index * 0.1}>
                <article className="flex h-full flex-col gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex size-12 shrink-0 items-center justify-center rounded-2xl ${ad.iconClassName}`}
                    >
                      <ad.icon className="size-6" />
                    </span>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-2xl font-bold">
                        {ad.title}
                      </h3>
                      <p className="leading-7 text-muted">{ad.text}</p>
                    </div>
                  </div>
                  <VideoPlayer
                    src={`${BASE_PATH}/videos/callo-${ad.name}-${locale}.mp4`}
                    poster={`${BASE_PATH}/videos/callo-${ad.name}-${locale}.webp`}
                    label={ad.label}
                    className="mx-auto aspect-[9/16] w-full max-w-xs"
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("products.eyebrow")}
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              {t("products.title")}
            </h2>
            <p className="text-lg leading-8 text-muted">
              {t("products.subtitle")}
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.title} delay={index * 0.1}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 transition-transform hover:-translate-y-1">
                  <div
                    aria-hidden="true"
                    className={`absolute -top-24 -right-24 size-48 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40 ${product.glowClassName}`}
                  />
                  <span
                    className={`flex size-14 items-center justify-center rounded-2xl ${product.iconClassName}`}
                  >
                    <product.icon className="size-7" />
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-bold">
                    {product.title}
                  </h3>
                  <p className="mt-3 leading-7 text-muted">{product.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface/40 py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col gap-4">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("steps.eyebrow")}
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("steps.title")}
            </h2>
          </Reveal>

          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.1}>
                <li className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-5xl font-extrabold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-line to-transparent" />
                  </div>
                  <h3 className="font-display text-2xl font-bold">
                    {step.title}
                  </h3>
                  <p className="leading-7 text-muted">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section id="partners" className="scroll-mt-20 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <Reveal className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("partners.eyebrow")}
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("partners.title")}
            </h2>
            <p className="text-lg leading-8 text-muted">
              {t("partners.subtitle")}
            </p>
            <Link
              href={`/${locale}/legal/driver/terms`}
              className="group inline-flex items-center gap-2 font-semibold text-accent"
            >
              {t("partners.cta")}
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="flex flex-col gap-4">
            {partners.map((partner, index) => (
              <Reveal key={partner.title} delay={index * 0.1}>
                <Link
                  href={partner.href}
                  className="group flex gap-5 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-muted sm:p-8"
                >
                  <partner.icon
                    className={`size-8 shrink-0 ${partner.className}`}
                  />
                  <div className="flex flex-1 flex-col gap-2">
                    <h3 className="font-display text-xl font-bold">
                      {partner.title}
                    </h3>
                    <p className="leading-7 text-muted">{partner.text}</p>
                  </div>
                  <LuArrowRight className="size-5 shrink-0 self-center text-muted transition-transform group-hover:translate-x-1 group-hover:text-text" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
            <div
              aria-hidden="true"
              className="absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
            />
            <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
              <span className="text-sm font-semibold tracking-widest text-accent uppercase">
                {t("safety.eyebrow")}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                {t("safety.title")}
              </h2>
              <p className="text-lg leading-8 text-muted">
                {t("safety.subtitle")}
              </p>
            </Reveal>

            <div className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {safety.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-background/60 p-6">
                    <item.icon className="size-6 text-accent" />
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm leading-6 text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-4">
            <span className="text-sm font-semibold tracking-widest text-accent uppercase">
              {t("payments.eyebrow")}
            </span>
            <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {t("payments.title")}
            </h2>
            <p className="text-lg leading-8 text-muted">
              {t("payments.subtitle")}
            </p>
          </Reveal>

          <div className="flex flex-col gap-3">
            {payments.map((payment, index) => (
              <Reveal key={payment.title} delay={index * 0.1}>
                <div className="flex items-center gap-5 rounded-2xl border border-line bg-surface px-6 py-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
                    <payment.icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{payment.title}</h3>
                    <p className="text-sm text-muted">{payment.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-accent px-8 py-16 text-on-accent sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-20 -bottom-24 size-80 rounded-full border-[40px] border-on-accent/10"
          />
          <div className="relative flex max-w-2xl flex-col items-start gap-5">
            <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              {t("cta.title")}
            </h2>
            <p className="text-lg leading-8 text-on-accent/80">
              {t("cta.subtitle")}
            </p>
            <Link
              href={`/${locale}/about`}
              className="group inline-flex h-14 items-center gap-2 rounded-[18px] bg-on-accent px-7 font-semibold text-accent transition-transform hover:-translate-y-0.5"
            >
              {t("cta.button")}
              <LuArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

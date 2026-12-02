"use client";

import { useEffect, useSyncExternalStore } from "react";
import { LuArrowRight } from "react-icons/lu";
import Link from "next/link";

import { I18nProviderClient, useScopedI18n } from "@/locales/client";
import { detectLocale, type Locale } from "@/locales/config";

const subscribe = () => () => {};

function getLocale() {
  return detectLocale(window.location.pathname, navigator.languages);
}

function Message({ locale }: { locale: Locale }) {
  const t = useScopedI18n("notFound");

  return (
    <div className="flex max-w-xl flex-col items-start gap-4 rounded-3xl border border-line bg-surface/80 p-7 backdrop-blur">
      <h2 className="font-display text-3xl font-bold tracking-tight">
        {t("title")}
      </h2>
      <p className="leading-7 text-muted">{t("text")}</p>
      <Link
        href={`/${locale}/`}
        className="group mt-2 inline-flex h-12 items-center gap-2 rounded-[18px] bg-accent px-6 font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
      >
        {t("action")}
        <LuArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

export default function NotFoundMessage() {
  const locale = useSyncExternalStore(subscribe, getLocale, () => null);

  useEffect(() => {
    if (locale) {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  if (!locale) {
    return null;
  }

  return (
    <I18nProviderClient locale={locale}>
      <Message locale={locale} />
    </I18nProviderClient>
  );
}

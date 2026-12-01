import Link from "next/link";

import Logo from "@/components/brand/Logo";
import { audiences } from "@/legal/types";
import type { Locale } from "@/locales/config";
import { getScopedI18n } from "@/locales/server";

interface FooterProps {
  locale: Locale;
}

export default async function Footer({ locale }: FooterProps) {
  const t = await getScopedI18n("footer");
  const tNav = await getScopedI18n("nav");
  const tLegal = await getScopedI18n("legal");

  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_2fr]">
        <div className="flex flex-col gap-4">
          <Link href={`/${locale}`} className="flex items-center gap-2.5">
            <Logo className="size-9" />
            <span className="font-display text-2xl font-bold tracking-tight">
              Callo
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-muted">
            {t("tagline")}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">
            {t("company")}
          </h2>
          <Link
            href={`/${locale}`}
            className="text-sm text-text/80 hover:text-accent"
          >
            {tNav("home")}
          </Link>
          <Link
            href={`/${locale}/about`}
            className="text-sm text-text/80 hover:text-accent"
          >
            {tNav("about")}
          </Link>
          <Link
            href={`/${locale}/legal`}
            className="text-sm text-text/80 hover:text-accent"
          >
            {tNav("legal")}
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold tracking-widest text-muted uppercase">
            {t("legal")}
          </h2>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {audiences.map((audience) => (
              <div key={audience} className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold">
                  {tLegal(`audiences.${audience}.name`)}
                </span>
                <Link
                  href={`/${locale}/legal/${audience}/terms`}
                  className="text-sm text-text/70 hover:text-accent"
                >
                  {tLegal("documents.terms")}
                </Link>
                <Link
                  href={`/${locale}/legal/${audience}/privacy`}
                  className="text-sm text-text/70 hover:text-accent"
                >
                  {tLegal("documents.privacy")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>{t("rights", { year: new Date().getFullYear() })}</span>
          <span>{t("madeIn")}</span>
        </div>
      </div>
    </footer>
  );
}

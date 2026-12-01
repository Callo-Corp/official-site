import "../globals.css";

import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { I18nProviderClient } from "@/locales/client";
import { isLocale } from "@/locales/config";
import {
  getScopedI18n,
  getStaticParams,
  setStaticParamsLocale,
} from "@/locales/server";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return getStaticParams();
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  setStaticParamsLocale(locale);
  const t = await getScopedI18n("metadata");

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setStaticParamsLocale(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <I18nProviderClient locale={locale}>
          <Header locale={locale} />
          <main className="flex flex-1 flex-col">{children}</main>
          <Footer locale={locale} />
        </I18nProviderClient>
      </body>
    </html>
  );
}

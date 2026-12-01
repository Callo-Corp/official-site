"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { defaultLocale, locales } from "@/locales/config";

export default function LocaleRedirect() {
  const router = useRouter();

  useEffect(() => {
    const preferredLocale =
      navigator.languages
        .map((language) => language.split("-")[0])
        .find((language) => locales.some((locale) => locale === language)) ??
      defaultLocale;

    router.replace(`/${preferredLocale}/`);
  }, [router]);

  return null;
}

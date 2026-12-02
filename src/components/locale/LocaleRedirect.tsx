"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { detectLocale } from "@/locales/config";

export default function LocaleRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${detectLocale("", navigator.languages)}/`);
  }, [router]);

  return null;
}

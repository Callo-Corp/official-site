import type { Metadata } from "next";

import { SITE_NAME } from "@/constants";
import { defaultLocale, type Locale, locales } from "@/locales/config";

interface PageMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  imageAlt: string;
  isHome?: boolean;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  imageAlt,
  isHome = false,
}: PageMetadataInput): Metadata {
  const fullTitle = isHome ? title : `${title} | ${SITE_NAME}`;
  const image = {
    url: `/${locale}/og.png`,
    width: 1200,
    height: 630,
    type: "image/png",
    alt: imageAlt,
  };

  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${locale}${path}/`,
      languages: {
        ...Object.fromEntries(
          locales.map((option) => [option, `/${option}${path}/`]),
        ),
        "x-default": `/${defaultLocale}${path}/`,
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: `/${locale}${path}/`,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

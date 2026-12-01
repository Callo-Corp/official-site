import type { MetadataRoute } from "next";

import { LEGAL_UPDATED_AT, SITE_URL } from "@/constants";
import { audiences, legalDocuments } from "@/legal/types";
import { defaultLocale, languageTags, locales } from "@/locales/config";

const pages: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  lastModified?: string;
}[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/legal", priority: 0.5, changeFrequency: "monthly" },
  ...audiences.flatMap((audience) =>
    legalDocuments.map((document) => ({
      path: `/legal/${audience}/${document}`,
      priority: 0.4,
      changeFrequency: "yearly" as const,
      lastModified: LEGAL_UPDATED_AT,
    })),
  ),
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${page.path}/`,
      lastModified: page.lastModified ?? new Date(),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((option) => [
              languageTags[option],
              `${SITE_URL}/${option}${page.path}/`,
            ]),
          ),
          "x-default": `${SITE_URL}/${defaultLocale}${page.path}/`,
        },
      },
    })),
  );
}

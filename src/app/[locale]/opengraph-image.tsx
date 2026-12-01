import { ImageResponse } from "next/og";

import { defaultLocale, isLocale, type Locale } from "@/locales/config";
import en from "@/locales/en";
import pt from "@/locales/pt";

const dictionaries: Record<Locale, typeof en | typeof pt> = { en, pt };

const size = { width: 1200, height: 630 };

export function generateImageMetadata({
  params,
}: {
  params: { locale: string };
}) {
  return [
    {
      id: "default",
      alt: dictionaries[isLocale(params.locale) ? params.locale : defaultLocale]
        .metadata.imageAlt,
      size,
      contentType: "image/png",
    },
  ];
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const dictionary = dictionaries[isLocale(locale) ? locale : defaultLocale];

  const products = [
    { label: dictionary.home.phone.ride, color: "#2E5BFF", tint: "#18234A" },
    { label: dictionary.home.phone.food, color: "#F2542D", tint: "#3D1C13" },
    {
      label: dictionary.home.phone.services,
      color: "#0FA37F",
      tint: "#0F3229",
    },
  ];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0E1116",
        color: "#F4F6FA",
        position: "relative",
      }}
    >
      <svg
        width="400"
        height="400"
        viewBox="31 31 138 138"
        style={{ position: "absolute", right: 70, top: 115 }}
      >
        <path
          d="M62.53 58.39 A56 56 0 0 1 137.47 58.39"
          fill="none"
          stroke="#2E5BFF"
          strokeWidth={26}
        />
        <path
          d="M58.39 137.47 A56 56 0 0 1 58.39 62.53"
          fill="none"
          stroke="#F2542D"
          strokeWidth={26}
        />
        <path
          d="M137.47 141.61 A56 56 0 0 1 62.53 141.61"
          fill="none"
          stroke="#0FA37F"
          strokeWidth={26}
        />
        <circle cx={156} cy={100} r={13} fill="#FFB020" />
      </svg>

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            background: "#FFB020",
          }}
        />
        <div style={{ fontSize: 40, fontWeight: 700 }}>Callo</div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 28,
          maxWidth: 620,
        }}
      >
        <div
          style={{
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {`${dictionary.home.hero.titleStart} ${dictionary.home.hero.titleEnd}`}
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {products.map((product) => (
            <div
              key={product.label}
              style={{
                display: "flex",
                padding: "12px 26px",
                borderRadius: 999,
                background: product.tint,
                color: product.color,
                fontSize: 30,
                fontWeight: 700,
              }}
            >
              {product.label}
            </div>
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}

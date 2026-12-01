import type { MetadataRoute } from "next";

import { BASE_PATH, SITE_NAME } from "@/constants";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: "Rides, food delivery and services in one app.",
    start_url: `${BASE_PATH}/`,
    display: "standalone",
    background_color: "#0e1116",
    theme_color: "#0e1116",
    icons: [
      { src: `${BASE_PATH}/icon.svg`, sizes: "any", type: "image/svg+xml" },
      {
        src: `${BASE_PATH}/apple-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

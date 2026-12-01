import "../globals.css";

import type { Metadata } from "next";

import { SITE_NAME } from "@/constants";

export const metadata: Metadata = {
  title: SITE_NAME,
  robots: { index: false, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center">
        {children}
      </body>
    </html>
  );
}

import "./globals.css";

import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";

import Logo from "@/components/brand/Logo";
import NotFoundMessage from "@/components/locale/NotFoundMessage";
import { SITE_NAME } from "@/constants";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `404 | ${SITE_NAME}`,
  description: "Page not found. Página não encontrada.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <div className="relative flex flex-1 flex-col overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-40 -left-32 size-[32rem] rounded-full bg-ride/20 blur-3xl" />
            <div className="absolute top-1/3 -right-40 size-[28rem] rounded-full bg-food/15 blur-3xl" />
            <div className="absolute -bottom-40 left-1/3 size-[30rem] rounded-full bg-services/15 blur-3xl" />
          </div>

          <main className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-14 px-5 py-20 sm:px-8">
            <h1 className="sr-only">404</h1>
            <div
              aria-hidden="true"
              className="flex items-center gap-4 sm:gap-6"
            >
              <span className="font-display text-8xl leading-none font-extrabold tracking-tight sm:text-[10rem]">
                4
              </span>
              <Logo className="size-20 sm:size-32" />
              <span className="font-display text-8xl leading-none font-extrabold tracking-tight sm:text-[10rem]">
                4
              </span>
            </div>

            <NotFoundMessage />
          </main>
        </div>
      </body>
    </html>
  );
}

import "./globals.css";

import { LuArrowRight } from "react-icons/lu";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import Link from "next/link";

import Logo from "@/components/brand/Logo";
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

const messages = [
  {
    locale: "pt",
    title: "Página não encontrada",
    text: "O link pode estar quebrado ou a página foi removida.",
    action: "Voltar ao início",
  },
  {
    locale: "en",
    title: "Page not found",
    text: "The link may be broken or the page may have been removed.",
    action: "Back to home",
  },
];

export default function GlobalNotFound() {
  return (
    <html
      lang="pt-BR"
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

            <div className="grid gap-6 sm:grid-cols-2">
              {messages.map((message) => (
                <div
                  key={message.locale}
                  lang={message.locale === "pt" ? "pt-BR" : "en"}
                  className="flex flex-col items-start gap-4 rounded-3xl border border-line bg-surface/80 p-7 backdrop-blur"
                >
                  <span className="text-xs font-semibold tracking-widest text-accent uppercase">
                    {message.locale}
                  </span>
                  <h2 className="font-display text-3xl font-bold tracking-tight">
                    {message.title}
                  </h2>
                  <p className="leading-7 text-muted">{message.text}</p>
                  <Link
                    href={`/${message.locale}/`}
                    className="group mt-2 inline-flex h-12 items-center gap-2 rounded-[18px] bg-accent px-6 font-semibold text-on-accent transition-transform hover:-translate-y-0.5"
                  >
                    {message.action}
                    <LuArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              ))}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}

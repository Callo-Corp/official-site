import Link from "next/link";

import Logo from "@/components/brand/Logo";
import LocaleRedirect from "@/components/locale/LocaleRedirect";
import { locales } from "@/locales/config";

const localeNames = { en: "English", pt: "Português" };

export default function RootPage() {
  return (
    <main className="flex flex-col items-center gap-8 p-8">
      <LocaleRedirect />
      <Logo className="size-16" />
      <nav className="flex gap-3">
        {locales.map((locale) => (
          <Link
            key={locale}
            href={`/${locale}/`}
            className="rounded-full border border-line px-5 py-2 text-sm font-medium hover:border-muted"
          >
            {localeNames[locale]}
          </Link>
        ))}
      </nav>
    </main>
  );
}

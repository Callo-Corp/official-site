"use client";

import { useState } from "react";
import { LuGlobe, LuMenu, LuX } from "react-icons/lu";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Logo from "@/components/brand/Logo";
import { useScopedI18n } from "@/locales/client";
import { type Locale, locales } from "@/locales/config";

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const t = useScopedI18n("nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: t("home"), active: pathname === `/${locale}` },
    {
      href: `/${locale}/about`,
      label: t("about"),
      active: pathname.startsWith(`/${locale}/about`),
    },
    {
      href: `/${locale}/legal`,
      label: t("legal"),
      active: pathname.startsWith(`/${locale}/legal`),
    },
  ];

  const pathWithoutLocale = pathname.replace(/^\/[^/]+/, "");

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-background/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href={`/${locale}`}
          className="flex items-center gap-2.5"
          onClick={() => setMenuOpen(false)}
        >
          <Logo className="size-8" />
          <span className="font-display text-xl font-bold tracking-tight">
            Callo
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                link.active
                  ? "bg-surface text-text"
                  : "text-muted hover:text-text"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1 rounded-full border border-line p-1 text-xs font-semibold"
            aria-label={t("language")}
          >
            <LuGlobe className="ml-1.5 size-3.5 text-muted" />
            {locales.map((option) => (
              <Link
                key={option}
                href={`/${option}${pathWithoutLocale}`}
                className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
                  option === locale
                    ? "bg-accent text-on-accent"
                    : "text-muted hover:text-text"
                }`}
              >
                {option}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-full border border-line text-text md:hidden"
            aria-label={menuOpen ? t("close") : t("menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <LuX className="size-5" />
            ) : (
              <LuMenu className="size-5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line/60 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-lg font-medium ${
                    link.active ? "bg-surface text-text" : "text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

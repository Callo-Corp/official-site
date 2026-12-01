"use client";

import { LuCar, LuSearch, LuUtensils, LuWrench } from "react-icons/lu";
import { motion } from "motion/react";

import Logo from "@/components/brand/Logo";
import { useScopedI18n } from "@/locales/client";

export default function PhoneMockup() {
  const t = useScopedI18n("home.phone");

  const tiles = [
    {
      icon: LuCar,
      title: t("ride"),
      hint: t("rideHint"),
      className: "bg-ride-tint text-ride",
    },
    {
      icon: LuUtensils,
      title: t("food"),
      hint: t("foodHint"),
      className: "bg-food-tint text-food",
    },
    {
      icon: LuWrench,
      title: t("services"),
      hint: t("servicesHint"),
      className: "bg-services-tint text-services",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <motion.div
        aria-hidden="true"
        className="absolute -inset-10 opacity-20 blur-[1px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <Logo className="size-full" />
      </motion.div>

      <motion.div
        className="relative rounded-[2.75rem] border border-line bg-surface p-3 shadow-2xl shadow-black/60"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.8 },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <div className="overflow-hidden rounded-[2.25rem] bg-background">
          <div className="mx-auto mt-3 h-6 w-24 rounded-full bg-black" />

          <div className="relative h-36 overflow-hidden">
            <svg
              viewBox="0 0 280 144"
              className="absolute inset-0 size-full"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id="grid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M24 0H0V24"
                    fill="none"
                    stroke="var(--color-line)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="280" height="144" fill="url(#grid)" />
              <path
                d="M40 120 C 90 120, 90 60, 140 60 S 200 24, 240 30"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="1 9"
              />
              <circle cx="40" cy="120" r="7" fill="var(--color-ride)" />
              <circle cx="240" cy="30" r="7" fill="var(--color-accent)" />
            </svg>
          </div>

          <div className="flex flex-col gap-3 px-4 pt-1 pb-6">
            <p className="font-display text-lg font-bold">{t("greeting")}</p>
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-2.5 text-xs text-muted">
              <LuSearch className="size-4" />
              {t("search")}
            </div>
            {tiles.map((tile) => (
              <div
                key={tile.title}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-2.5"
              >
                <span
                  className={`flex size-10 items-center justify-center rounded-xl ${tile.className}`}
                >
                  <tile.icon className="size-5" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold">{tile.title}</span>
                  <span className="text-xs text-muted">{tile.hint}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

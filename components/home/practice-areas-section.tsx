"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRACTICE_AREAS } from "@/lib/constants";
import { type Locale, localizedPath } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";
import { QuietLink } from "./_sobremesa/quiet-link";

type Props = { locale: Locale };

const COPY = {
  en: {
    chapterTitle: "Where you are today",
    headline: "Eight situations. Eight ways we can help.",
    urgent: "24/7 · (956) 442-4678",
    seeAll: "All eight areas →",
  },
  es: {
    chapterTitle: "Dónde se encuentra hoy",
    headline: "Ocho situaciones. Ocho formas en que podemos ayudar.",
    urgent: "24/7 · (956) 442-4678",
    seeAll: "Las ocho áreas →",
  },
} as const;

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const row = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export function PracticeAreasSection({ locale }: Props) {
  const t = COPY[locale];

  return (
    <section className="bg-fcream py-24 lg:py-32 border-b border-rule">
      <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12">
        <ChapterNo number="03" title={t.chapterTitle} />

        <h2
          className="mt-8 max-w-[22ch] text-coffee"
          style={{
            fontFamily: "var(--font-hanken)",
            fontSize: "clamp(2.25rem, 5.4vw, 4.5rem)",
            lineHeight: 1.02,
            letterSpacing: "-0.024em",
            fontWeight: 500,
          }}
        >
          {t.headline}
        </h2>

        <motion.ol
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={container}
          className="mt-16 border-t border-rule-strong"
        >
          {PRACTICE_AREAS.map((p, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const situation =
              locale === "es" ? p.situation_es : p.situation_en;
            const categoryLabel = locale === "es" ? p.es : p.en;
            const isUrgent = p.slug === "deportation-defense";

            return (
              <motion.li
                key={p.slug}
                variants={row}
                className="border-b border-rule"
              >
                <Link
                  href={localizedPath(locale, `/practice-areas/${p.slug}`)}
                  className="group grid grid-cols-12 items-baseline gap-3 py-7 lg:py-8 transition-colors hover:bg-fpaper px-2 -mx-2"
                >
                  <span
                    className="col-span-2 sm:col-span-1 font-hanken text-coffee-mute tabular-nums"
                    style={{
                      fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)",
                      fontWeight: 400,
                      letterSpacing: "-0.010em",
                    }}
                  >
                    {num}
                  </span>

                  <h3
                    className="col-span-10 sm:col-span-7 lg:col-span-8 text-coffee transition-colors group-hover:text-sky"
                    style={{
                      fontFamily: "var(--font-hanken)",
                      fontSize: "clamp(1.375rem, 2.6vw, 2.125rem)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.020em",
                      fontWeight: 500,
                    }}
                  >
                    {situation}
                  </h3>

                  <div className="col-span-12 sm:col-span-4 lg:col-span-3 flex items-center justify-end gap-3">
                    {isUrgent ? (
                      <span className="inline-flex items-center gap-2 rounded-[8px] bg-sky px-3 py-1.5 text-fcream text-[10px] uppercase tracking-[0.22em] font-semibold">
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 rounded-full bg-fcream"
                        />
                        {t.urgent}
                      </span>
                    ) : (
                      <span className="font-hanken text-[10px] uppercase tracking-[0.28em] font-semibold text-coffee-mute hidden lg:inline-block">
                        {categoryLabel}
                      </span>
                    )}
                    <ArrowUpRight
                      className="h-4 w-4 text-coffee-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky"
                      strokeWidth={1.8}
                    />
                  </div>
                </Link>
              </motion.li>
            );
          })}
        </motion.ol>

        <div className="mt-14 flex justify-center">
          <QuietLink
            href={localizedPath(locale, "/practice-areas")}
            className="text-sm text-coffee"
          >
            {t.seeAll}
          </QuietLink>
        </div>
      </div>
    </section>
  );
}

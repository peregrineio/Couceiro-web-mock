"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ATTORNEYS } from "@/lib/constants";
import { type Locale, localizedPath } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";
import { PhotoFrame } from "./_sobremesa/photo-frame";
import { QuietLink } from "./_sobremesa/quiet-link";

type Props = { locale: Locale };

type Tone = "warm" | "olive" | "deep";

const COPY = {
  en: {
    chapterTitle: "Our attorneys",
    headline: "Four lawyers. Each one takes their own cases.",
    note: "",
    profile: "View profile →",
    meet: "Meet the team →",
  },
  es: {
    chapterTitle: "Nuestros abogados",
    headline: "Cuatro abogados. Cada uno lleva sus propios casos.",
    note: "",
    profile: "Ver perfil →",
    meet: "Conozca al equipo →",
  },
} as const;

const TITLE: Record<string, { en: string; es: string }> = {
  "marco-pacheco": { en: "Founding Partner", es: "Socio Fundador" },
  "alfonso-couceiro": { en: "Partner", es: "Socio" },
  "hector-pineyro": { en: "Attorney", es: "Abogado" },
  "luis-gutierrez": { en: "Attorney", es: "Abogado" },
};

const BARS: Record<string, string> = {
  "marco-pacheco": "Texas · New York · México",
  "alfonso-couceiro": "Texas · España",
  "hector-pineyro": "Texas · México",
  "luis-gutierrez": "Texas",
};

const LANGS: Record<string, { en: string; es: string }> = {
  "marco-pacheco": { en: "English · Español", es: "Español · Inglés" },
  "alfonso-couceiro": {
    en: "English · Español · Français · Italiano",
    es: "Español · Inglés · Francés · Italiano",
  },
  "hector-pineyro": { en: "English · Español", es: "Español · Inglés" },
  "luis-gutierrez": { en: "English · Español", es: "Español · Inglés" },
};

const TONE_BY_INDEX: Tone[] = ["warm", "olive", "warm", "deep"];

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

function captionOf(name: string): string {
  return name.toUpperCase();
}

export function AttorneysPreview({ locale }: Props) {
  const t = COPY[locale];
  return (
    <section className="bg-fpaper py-24 lg:py-32 border-b border-rule">
      <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12">
        <ChapterNo number="05" title={t.chapterTitle} />

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2
            className="max-w-[22ch] text-coffee"
            style={{
              fontFamily: "var(--font-hanken)",
              fontSize: "clamp(2.25rem, 5vw, 4rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.024em",
              fontWeight: 500,
            }}
          >
            {t.headline}
          </h2>
          <p className="font-hanken text-xs uppercase tracking-[0.28em] text-coffee-mute italic font-medium">
            {t.note}
          </p>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={container}
          className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
        >
          {ATTORNEYS.map((a, idx) => {
            const role = TITLE[a.slug]?.[locale] ?? a.title;
            const bars = BARS[a.slug] ?? a.bars.join(" · ");
            const langs =
              LANGS[a.slug]?.[locale] ?? a.languages.join(" · ");
            return (
              <motion.li key={a.slug} variants={item}>
                <Link
                  href={localizedPath(locale, `/attorneys/${a.slug}`)}
                  className="group block"
                >
                  <PhotoFrame
                    aspect="3/4"
                    tone={TONE_BY_INDEX[idx % TONE_BY_INDEX.length]}
                    caption={captionOf(a.name)}
                    src={a.image}
                    alt={a.name}
                  />
                  <h3
                    className="mt-5 text-coffee"
                    style={{
                      fontFamily: "var(--font-hanken)",
                      fontSize: "clamp(1.0625rem, 1.4vw, 1.25rem)",
                      lineHeight: 1.15,
                      letterSpacing: "-0.014em",
                      fontWeight: 600,
                    }}
                  >
                    {a.name}
                  </h3>
                  <p className="mt-1 font-hanken text-[10px] uppercase tracking-[0.28em] font-semibold text-coffee-mute">
                    {role}
                  </p>
                  <p className="mt-4 font-hanken text-xs text-sky font-semibold">
                    {bars}
                  </p>
                  <p className="mt-1 font-hanken text-xs text-olive">
                    {langs}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 font-hanken text-sm font-semibold text-coffee transition-colors group-hover:text-sky">
                    {t.profile}
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </motion.ul>

        <div className="mt-14 flex justify-center">
          <QuietLink
            href={localizedPath(locale, "/attorneys")}
            className="text-sm text-coffee"
          >
            {t.meet}
          </QuietLink>
        </div>
      </div>
    </section>
  );
}

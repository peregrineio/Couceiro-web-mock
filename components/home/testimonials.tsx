"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { ChapterNo } from "./_sobremesa/chapter-no";

type Props = { locale: Locale };

const COPY = {
  en: {
    chapterTitle: "Client voices",
    placeholder: "[ Awaiting verified client quotes with written consent ]",
    disclaimer:
      "Results may vary. Each case is unique. Past results do not guarantee a similar outcome.",
    prev: "Previous quote",
    next: "Next quote",
  },
  es: {
    chapterTitle: "Voces de clientes",
    placeholder: "[ Esperando citas verificadas con consentimiento escrito ]",
    disclaimer:
      "Los resultados pueden variar. Cada caso es único. Los resultados pasados no garantizan resultados similares.",
    prev: "Cita anterior",
    next: "Siguiente cita",
  },
} as const;

type Quote = {
  en: string;
  es: string;
  name: string;
  roleEn: string;
  roleEs: string;
};

const QUOTES: Quote[] = [
  {
    en: "Marco and his team treated our family with patience and clarity throughout an extremely stressful season. They prepared us for every meeting and never overpromised.",
    es: "Marco y su equipo trataron a nuestra familia con paciencia y claridad durante una temporada muy estresante. Nos prepararon para cada cita y nunca prometieron de más.",
    name: "Maria R.",
    roleEn: "Family immigration client · Brownsville",
    roleEs: "Clienta de inmigración familiar · Brownsville",
  },
  {
    en: "The team explained the bond process step by step in Spanish for my husband. They were straightforward about risks and we appreciated the honesty.",
    es: "El equipo explicó el proceso de fianza paso a paso en español para mi esposo. Fueron francos con los riesgos y agradecemos la honestidad.",
    name: "Elena V.",
    roleEn: "Deportation defense client · Houston",
    roleEs: "Clienta de defensa migratoria · Houston",
  },
  {
    en: "We received a clear roadmap for my brother's asylum case. The firm answered our questions on WhatsApp on weekends and made us feel seen the whole way.",
    es: "Recibimos un plan claro para el caso de asilo de mi hermano. El despacho respondió nuestras preguntas por WhatsApp los fines de semana y nos hicieron sentir acompañados.",
    name: "Jorge S.",
    roleEn: "Asylum client · Los Angeles",
    roleEs: "Cliente de asilo · Los Ángeles",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Testimonials({ locale }: Props) {
  const t = COPY[locale];
  const [idx, setIdx] = useState(0);
  const q = QUOTES[idx];
  const total = QUOTES.length;
  const prev = () => setIdx((i) => (i - 1 + total) % total);
  const next = () => setIdx((i) => (i + 1) % total);

  return (
    <>
      {/* Full-bleed cinematic spread */}
      <section
        className="relative isolate min-h-[80vh] lg:min-h-[100vh] w-full flex items-end overflow-hidden bg-coffee"
        style={{
          backgroundImage:
            "linear-gradient(140deg, #1A2D8E 0%, #0F1F6B 35%, #0A1450 70%, #1F1714 100%)",
        }}
      >
        <span className="filmgrain" />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-coffee/80 via-coffee/40 to-coffee/10"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 90% at 80% 0%, rgba(255,255,255,0.18) 0, transparent 55%)",
          }}
        />

        <div className="relative mx-auto w-full max-w-[1320px] px-6 lg:px-12 pb-[12vh] lg:pb-[14vh] pt-[16vh]">
          <ChapterNo tone="cream" number="06" title={t.chapterTitle} />

          <div className="mt-10 max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.figure
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <blockquote
                  className="text-fcream italic max-w-[28ch]"
                  style={{
                    fontFamily: "var(--font-hanken)",
                    fontSize: "clamp(1.5rem, 4vw, 3.25rem)",
                    lineHeight: 1.15,
                    letterSpacing: "-0.020em",
                    fontWeight: 500,
                  }}
                >
                  {locale === "es" ? q.es : q.en}
                </blockquote>
                <figcaption className="mt-10">
                  <span
                    aria-hidden
                    className="block h-[2px] w-12 bg-sky"
                  />
                  <p className="mt-4 font-hanken text-base font-semibold text-fcream">
                    {q.name}
                  </p>
                  <p className="mt-1 font-hanken text-[10px] uppercase tracking-[0.28em] font-semibold text-fcream/65">
                    {locale === "es" ? q.roleEs : q.roleEn}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-12 right-6 lg:right-12 hidden md:flex items-center gap-4 text-fcream/85">
            <span className="font-hanken text-xs uppercase tracking-[0.28em] font-semibold">
              {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label={t.prev}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] ring-1 ring-fcream/40 text-fcream transition-colors hover:bg-fcream hover:text-coffee"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t.next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] ring-1 ring-fcream/40 text-fcream transition-colors hover:bg-fcream hover:text-coffee"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </section>

      {/* Post-spread compliance strip on cream */}
      <section className="bg-fcream py-6 border-b border-rule">
        <div className="mx-auto w-full max-w-[1320px] px-6 lg:px-12 flex flex-col items-center gap-2 text-center">
          <p className="font-hanken text-xs italic text-coffee-mute max-w-md">
            {t.placeholder}
          </p>
          <p className="font-hanken text-xs text-coffee-mute max-w-prose">
            {t.disclaimer}
          </p>
        </div>
      </section>
    </>
  );
}
